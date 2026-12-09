/**
 * Versiones monocromas de los logos del muro de clientes.
 *
 * El muro (`components/site/clients-wall.tsx`) pinta los archivos de
 * `/public/clients/blanco/` sueltos sobre fondo oscuro. Todos comparten un
 * mismo formato, y salirse de él se nota de inmediato:
 *
 *  - lienzo de 800×320 con la marca centrada;
 *  - blanco puro (255,255,255): la forma vive SOLO en el canal alfa, porque el
 *    muro ya aplica su propia opacidad y cualquier color propio se pelea con
 *    ella;
 *  - área de tinta normalizada a ~14.400 px. Normalizar por altura —lo
 *    evidente— deja las firmas anchas como barras enormes y los emblemas
 *    cuadrados como sellos diminutos. Lo que el ojo compara es cuánta tinta
 *    hay, no cuánto mide el alto.
 *
 * Ara y Bioderma entraron después y traían su propio formato: Ara a todo
 * color y con 3,5 veces el área del resto, Bioderma con el doble. Este script
 * los reconstruye desde los originales de `/public/clients/`.
 *
 * Ara no admite silueta plana: su logotipo es un adhesivo blanco con la
 * palabra en rojo encima, así que aplanarlo todo a blanco devuelve una mancha
 * sin letras. La versión monocroma se arma al revés, pintando de blanco lo que
 * en el original es tinta —la palabra, el claim y la guacamaya— y dejando
 * fuera el adhesivo. El ojo se cala para que la cabeza no quede ciega.
 *
 * Uso:  node db/logos-monocromos.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(path.join(RAIZ, 'package.json'))

/**
 * sharp llega como dependencia opcional de Next, no como dependencia nuestra,
 * y pnpm no la deja a la vista en `node_modules/`. Se busca en el almacén en
 * vez de declararla: es la única pieza del proyecto que sabe rasterizar SVG y
 * añadirla al package.json solo para un script que se corre a mano sería
 * cargar al build con un binario de 30 MB.
 */
function cargarSharp() {
  const almacen = path.join(RAIZ, 'node_modules', '.pnpm')
  const carpeta = fs
    .readdirSync(almacen)
    .find((nombre) => nombre.startsWith('sharp@'))
  if (!carpeta) {
    throw new Error('No encuentro sharp en node_modules/.pnpm; corre pnpm install')
  }
  return require(path.join(almacen, carpeta, 'node_modules', 'sharp'))
}

const sharp = cargarSharp()

const LIENZO = { ancho: 800, alto: 320 }
const TINTA_OBJETIVO = 14_400 // mediana de los doce logos originales
const CAJA_MAXIMA = { ancho: 680, alto: 250 } // margen mínimo dentro del lienzo

const blanco = (ruta) => path.join(RAIZ, 'public', 'clients', 'blanco', ruta)
const original = (ruta) => path.join(RAIZ, 'public', 'clients', ruta)

/** Píxeles de tinta: la suma del alfa, no el conteo de píxeles opacos. */
function medirTinta(datos, canales) {
  let tinta = 0
  for (let p = canales - 1; p < datos.length; p += canales) tinta += datos[p] / 255
  return tinta
}

/** Recorte ajustado a lo que de verdad se ve, ignorando el antialias más tenue. */
function cajaVisible({ data, info }) {
  let x0 = info.width, y0 = info.height, x1 = -1, y1 = -1
  for (let p = 0; p < info.width * info.height; p++) {
    if (data[p * info.channels + info.channels - 1] <= 8) continue
    const x = p % info.width
    const y = (p / info.width) | 0
    if (x < x0) x0 = x
    if (x > x1) x1 = x
    if (y < y0) y0 = y
    if (y > y1) y1 = y
  }
  return { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 }
}

/** Deja el RGB en blanco puro y conserva el alfa tal cual. */
function aBlancoPuro({ data, info }) {
  for (let p = 0; p < info.width * info.height; p++) {
    const o = p * info.channels
    data[o] = 255
    data[o + 1] = 255
    data[o + 2] = 255
  }
  return sharp(data, {
    raw: { width: info.width, height: info.height, channels: info.channels },
  })
}

const aCrudo = (img) => img.ensureAlpha().raw().toBuffer({ resolveWithObject: true })

/**
 * Recorta, escala hasta el área de tinta objetivo y centra en el lienzo común.
 * Dos pasadas: el remuestreo mueve un poco el área, así que la segunda corrige
 * sobre lo que de verdad salió.
 */
async function normalizar(entrada, destino) {
  let crudo = await aCrudo(sharp(entrada))
  const caja = cajaVisible(crudo)
  let recorte = sharp(crudo.data, {
    raw: { width: crudo.info.width, height: crudo.info.height, channels: crudo.info.channels },
  }).extract(caja)

  let alto = caja.height
  let ancho = caja.width

  for (let pasada = 0; pasada < 2; pasada++) {
    const actual = await aCrudo(
      sharp(await recorte.png().toBuffer()).resize({ width: ancho, height: alto, fit: 'fill' }),
    )
    const factor = Math.sqrt(TINTA_OBJETIVO / medirTinta(actual.data, actual.info.channels))
    ancho = Math.round(ancho * factor)
    alto = Math.round(alto * factor)
    const tope = Math.min(CAJA_MAXIMA.ancho / ancho, CAJA_MAXIMA.alto / alto, 1)
    ancho = Math.round(ancho * tope)
    alto = Math.round(alto * tope)
  }

  const escalado = await sharp(await recorte.png().toBuffer())
    .resize({ width: ancho, height: alto, fit: 'fill' })
    .png()
    .toBuffer()

  const centrado = await aBlancoPuro(await aCrudo(sharp(escalado)))
    .extend({
      top: Math.floor((LIENZO.alto - alto) / 2),
      bottom: Math.ceil((LIENZO.alto - alto) / 2),
      left: Math.floor((LIENZO.ancho - ancho) / 2),
      right: Math.ceil((LIENZO.ancho - ancho) / 2),
      background: { r: 255, g: 255, b: 255, alpha: 0 },
    })
    .png({ compressionLevel: 9 })
    .toBuffer()

  fs.writeFileSync(destino, centrado)
  const final = await aCrudo(sharp(centrado))
  return {
    caja: `${ancho}×${alto}`,
    tinta: Math.round(medirTinta(final.data, final.info.channels)),
    peso: `${(centrado.length / 1024).toFixed(1)} KB`,
  }
}

/** Reescribe los `fill` del SVG según un mapa de color; lo que no esté, se apaga. */
function repintar(svg, mapa) {
  return Buffer.from(
    svg.replace(/fill="(#[0-9a-fA-F]{3,6})"/g, (_, color) => {
      return `fill="${mapa[color.toLowerCase()] ?? 'none'}"`
    }),
  )
}

const DENSIDAD = 900
const ROJOS = ['#d31314', '#db2105'] // palabra «ara», el claim y las plumas rojas
const AVE = ['#fa8c0b', '#ffbc00', '#a3c800', '#82c9e9', '#5ea300'] // guacamaya
const OJO = '#181515'

async function construirAra() {
  const svg = fs.readFileSync(original('ara.svg'), 'utf8')
  const enBlanco = (lista) => Object.fromEntries(lista.map((c) => [c, '#ffffff']))

  const rasterizar = (mapa) =>
    sharp(repintar(svg, mapa), { density: DENSIDAD }).png().toBuffer()

  const silueta = await aCrudo(sharp(await rasterizar(enBlanco([...ROJOS, ...AVE]))))
  const ojo = await aCrudo(sharp(await rasterizar({ [OJO]: '#ffffff' })))

  if (silueta.data.length !== ojo.data.length) {
    throw new Error('Las dos capas del SVG salieron con tamaños distintos')
  }

  // El ojo se cala restando su alfa: pintarlo de negro encima no sirve, el muro
  // necesita que el fondo del sitio se vea por el hueco.
  const canales = silueta.info.channels
  for (let p = canales - 1; p < silueta.data.length; p += canales) {
    silueta.data[p] = Math.max(0, silueta.data[p] - ojo.data[p])
  }

  const png = await sharp(silueta.data, {
    raw: { width: silueta.info.width, height: silueta.info.height, channels: canales },
  })
    .png()
    .toBuffer()

  return normalizar(png, blanco('ara.png'))
}

async function construirBioderma() {
  // El original ya trae la silueta en el alfa; solo hay que blanquear el RGB.
  const png = await aBlancoPuro(await aCrudo(sharp(original('bioderma.png'))))
    .png()
    .toBuffer()
  return normalizar(png, blanco('bioderma.png'))
}

const resultados = {
  'ara.png': await construirAra(),
  'bioderma.png': await construirBioderma(),
}

for (const [archivo, datos] of Object.entries(resultados)) {
  console.log(
    `${archivo.padEnd(14)} caja ${datos.caja.padEnd(9)} tinta ${String(datos.tinta).padStart(6)} (objetivo ${TINTA_OBJETIVO})  ${datos.peso}`,
  )
}
