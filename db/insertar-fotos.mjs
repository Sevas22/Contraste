/**
 * Coloca las fotos del archivo de Contraste dentro del contenido.
 *
 *   node db/insertar-fotos.mjs            → muestra qué cambiaría
 *   node db/insertar-fotos.mjs --escribir → lo aplica
 *
 * Cada foto va en el artículo donde ilustra algo que el texto ya dice, no de
 * adorno: el equipo de calle en el artículo de promotoría, el inflable en el
 * de material POP, el impulso en el de centros comerciales y la exhibición en
 * el de visual merchandising. Una foto que no añade información al párrafo que
 * la rodea es peso de descarga y nada más.
 *
 * Se insertan ANTES del subtítulo indicado en `antesDe`, que es donde el texto
 * cambia de tema y la imagen corta bien.
 *
 * Es idempotente: si la ruta ya está en el cuerpo, no la repite.
 *
 * Hay que volver a correrlo después de un `seed-posts-conexion.mjs` sobre la
 * tanda que toque, porque ese upsert reescribe el body con el del .mjs. Igual
 * que `enlaces-relacionados.mjs`.
 */
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { neon } from '@neondatabase/serverless'

const COLOCACIONES = [
  {
    tabla: 'posts',
    slug: 'promotoras-e-impulsadoras-equipo-de-calle',
    imagen: '/media/blog/promotoria-volanteo-punto-de-venta.jpg',
    pie: 'Equipo de promotoría en la entrada de un punto de venta, con volantes, bandera e inflable de marca. El uniforme blanco y la credencial son parte del protocolo.',
    antesDe: '## Selección: perfil antes que apariencia',
  },
  {
    tabla: 'posts',
    slug: 'material-pop-que-es-y-como-auditarlo',
    imagen: '/media/blog/inflable-de-marca-en-punto-de-venta.jpg',
    pie: 'Inflable y bandera tipo vela en la fachada de la tienda: material POP de exterior, que es el que capta a quien todavía no había decidido entrar.',
    antesDe: '## Por qué se pierde por el camino',
  },
  {
    tabla: 'posts',
    slug: 'activaciones-btl-centros-comerciales-y-ferias',
    imagen: '/media/blog/impulso-en-centro-comercial.jpg',
    pie: 'Impulso de producto en centro comercial: la promotora muestra la referencia que se activa, con la exhibición de la marca detrás.',
    antesDe: '## Ferias de vivienda: de la visita al prospecto calificado',
  },
  {
    tabla: 'posts',
    slug: 'visual-merchandising-en-punto-de-venta',
    imagen: '/media/blog/exhibicion-de-marca-en-isla.jpg',
    pie: 'Exhibición en isla: producto agrupado por línea, la pieza gráfica a la altura de los ojos y la referencia que se quiere mover al frente.',
    antesDe: '## En qué se diferencia del trade marketing',
  },
  {
    tabla: 'niches',
    slug: 'marketing-btl-consumo-masivo-mas-trafico-y-ventas',
    imagen: '/media/blog/promotoria-volanteo-punto-de-venta.jpg',
    pie: 'Equipo de Contraste en operación de punto de venta: promotoría, volanteo y visibilidad de marca en la entrada.',
    antesDe: null, // va tras el primer bloque del texto
  },
]

async function cargarEntorno() {
  try {
    const raw = await readFile(path.join(process.cwd(), '.env.local'), 'utf8')
    for (const linea of raw.split('\n')) {
      const m = linea.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
  } catch {
    /* sin .env.local */
  }
}

function colocar(body, { imagen, pie, antesDe }) {
  if (body.includes(imagen)) return null // ya está
  const marca = `![${pie}](${imagen})`

  if (antesDe) {
    const i = body.indexOf(antesDe)
    if (i < 0) return { error: `no encuentro el subtítulo "${antesDe}"` }
    return { body: body.slice(0, i) + marca + '\n\n' + body.slice(i) }
  }

  const bloques = body.split(/\n{2,}/)
  bloques.splice(1, 0, marca)
  return { body: bloques.join('\n\n') }
}

async function main() {
  await cargarEntorno()
  const escribir = process.argv.includes('--escribir')

  if (!process.env.DATABASE_URL) {
    console.error('\n✗ Falta DATABASE_URL.\n')
    process.exit(1)
  }

  // Que no se publique una referencia a un archivo que no existe.
  const faltan = COLOCACIONES.filter(
    (c) => !existsSync(path.join(process.cwd(), 'public', c.imagen)),
  )
  if (faltan.length) {
    console.error('\n✗ No existen estas imágenes:\n  ' + faltan.map((f) => f.imagen).join('\n  ') + '\n')
    process.exit(1)
  }

  const sql = neon(process.env.DATABASE_URL)
  const hoy = new Date().toISOString().slice(0, 10)
  let tocados = 0

  for (const c of COLOCACIONES) {
    const clave = c.tabla === 'posts' ? 'slug' : 'id'
    const filas =
      c.tabla === 'posts'
        ? await sql`select slug as id, body from posts where slug = ${c.slug}`
        : await sql`select id, body from niches where slug = ${c.slug}`

    if (!filas.length) {
      console.error(`✗ ${c.tabla} · ${c.slug}: no está en la base`)
      continue
    }

    const fila = filas[0]
    const resultado = colocar(fila.body ?? '', c)

    if (!resultado) {
      console.log(`• ${c.slug}: la foto ya estaba`)
      continue
    }
    if (resultado.error) {
      console.error(`✗ ${c.slug}: ${resultado.error}`)
      continue
    }

    tocados++
    console.log(`✓ ${c.slug}\n    ${c.imagen}${c.antesDe ? `\n    antes de "${c.antesDe}"` : '\n    tras la entrada'}`)

    if (!escribir) continue

    if (c.tabla === 'posts') {
      await sql`update posts set body = ${resultado.body}, updated_at = ${hoy} where slug = ${c.slug}`
    } else {
      await sql`update niches set body = ${resultado.body}, updated_at = ${hoy} where id = ${fila.id}`
    }
    void clave
  }

  console.log(
    escribir
      ? `\n✓ ${tocados} contenidos con foto. Sale en el sitio al redesplegar.\n`
      : `\n${tocados} contenidos cambiarían. No se escribió nada: usa --escribir.\n`,
  )
}

main().catch((error) => {
  console.error('\n✗', error.message, '\n')
  process.exit(1)
})
