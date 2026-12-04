/**
 * Reparte las portadas de los artículos para que dejen de repetirse.
 *
 * Antes de esto, 52 artículos compartían 9 portadas: `activacion-01` y
 * `activacion-02` salían 10 veces cada una, y en el listado del blog se veía
 * la misma foto una y otra vez.
 *
 * Con los fotogramas sacados de los vídeos del cliente hay 10 portadas más,
 * y aquí se asignan por afinidad: la botarga en calle va a street marketing,
 * la demostración a degustaciones, la góndola a retail, y así. No es un
 * reparto al azar: una portada que no tiene que ver con el artículo es tan
 * mala como una repetida.
 *
 *   node db/repartir-portadas.mjs            → muestra el reparto y el antes/después
 *   node db/repartir-portadas.mjs --escribir → lo aplica en Neon
 *
 * Escribe además el nuevo `coverUrl` en los .mjs de origen, para que volver a
 * correr el seed de una tanda no devuelva la portada vieja.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { neon } from '@neondatabase/serverless'

/** Una foto, los artículos que la van a llevar. */
const REPARTO = {
  'fachada-con-inflables': ['donde-activar-una-marca-en-medellin', 'activaciones-btl-de-fin-de-ano'],
  'promotor-volanteo-entrada': [
    'cuantas-promotoras-necesita-una-activacion',
    'campanas-btl-del-brief-a-la-calle',
  ],
  'botarga-de-marca-en-tienda': [
    'street-marketing-y-marketing-de-guerrilla',
    'activaciones-de-marca-ejemplos-btl-antioquia',
  ],
  'botarga-y-bandera-en-calle': [
    'sampling-puerta-a-puerta',
    'activaciones-btl-en-municipios-de-antioquia',
  ],
  'demostracion-de-producto-en-stand': [
    'degustaciones-y-sampling-en-punto-de-venta',
    'activaciones-btl-en-universidades',
  ],
  'aplicacion-de-producto-a-cliente': [
    'marketing-experiencial-que-es-y-como-se-disena',
    'que-es-btl-significado-y-ejemplos',
  ],
  'mesa-de-producto-en-activacion': [
    'activaciones-btl-para-marcas-de-alimentos',
    'mecanicas-promocionales-btl',
  ],
  'asesoria-de-marca-en-punto': [
    'btl-para-marcas-de-servicios',
    'embajadores-de-marca-brand-ambassador',
  ],
  'stand-de-marca-en-centro-comercial': ['stands-para-ferias-que-funcionan', 'activacion-de-patrocinio'],
  'exhibicion-en-gondola': [
    'activaciones-btl-en-supermercados-y-retail',
    'trade-marketing-en-canal-tradicional-tat',
  ],
}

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

/** Cambia el coverUrl de un slug en los db/posts-*.mjs, para que el seed no lo revierta. */
async function actualizarOrigen(slug, portada) {
  const dir = path.join(process.cwd(), 'db')
  const archivos = (await readdir(dir)).filter((f) => /^posts-.*\.mjs$/.test(f))

  for (const nombre of archivos) {
    const ruta = path.join(dir, nombre)
    let texto = readFileSync(ruta, 'utf8')
    const i = texto.indexOf(`slug: '${slug}'`)
    if (i < 0) continue

    // El coverUrl de ESTE post: el primero que aparece después de su slug.
    const re = /coverUrl: '[^']*'/g
    re.lastIndex = i
    const m = re.exec(texto)
    if (!m) continue

    texto = texto.slice(0, m.index) + `coverUrl: '${portada}'` + texto.slice(m.index + m[0].length)
    writeFileSync(ruta, texto)
    return nombre
  }
  return null
}

async function main() {
  await cargarEntorno()
  const escribir = process.argv.includes('--escribir')

  if (!process.env.DATABASE_URL) {
    console.error('\n✗ Falta DATABASE_URL.\n')
    process.exit(1)
  }

  const faltan = Object.keys(REPARTO).filter(
    (f) => !existsSync(path.join(process.cwd(), 'public', 'media', 'blog', `${f}.jpg`)),
  )
  if (faltan.length) {
    console.error('\n✗ Faltan estas fotos:\n  ' + faltan.join('\n  ') + '\n')
    process.exit(1)
  }

  const sql = neon(process.env.DATABASE_URL)
  const hoy = new Date().toISOString().slice(0, 10)

  const antes = await sql`
    select cover_url, count(*)::int as n from posts where status = 'published'
    group by cover_url order by n desc
  `
  console.log('ANTES:')
  for (const x of antes) console.log(`  ${String(x.n).padStart(2)} × ${x.cover_url}`)

  let tocados = 0
  for (const [foto, slugs] of Object.entries(REPARTO)) {
    const portada = `/media/blog/${foto}.jpg`
    for (const slug of slugs) {
      const filas = await sql`select slug from posts where slug = ${slug}`
      if (!filas.length) {
        console.error(`\n✗ no existe el artículo ${slug}`)
        continue
      }
      tocados++
      if (!escribir) continue
      await sql`update posts set cover_url = ${portada}, updated_at = ${hoy} where slug = ${slug}`
      const origen = await actualizarOrigen(slug, portada)
      if (!origen) console.error(`  · ${slug}: no encontré su coverUrl en los .mjs`)
    }
  }

  if (escribir) {
    const despues = await sql`
      select cover_url, count(*)::int as n from posts where status = 'published'
      group by cover_url order by n desc
    `
    console.log('\nDESPUÉS:')
    for (const x of despues) console.log(`  ${String(x.n).padStart(2)} × ${x.cover_url}`)
    console.log(`\n✓ ${tocados} artículos con portada nueva · ${despues.length} portadas distintas.\n`)
  } else {
    console.log(`\n${tocados} artículos cambiarían. No se escribió nada: usa --escribir.\n`)
  }
}

main().catch((error) => {
  console.error('\n✗', error.message, '\n')
  process.exit(1)
})
