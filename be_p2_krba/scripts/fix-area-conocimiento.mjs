import pg from 'pg'
import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const envPath = resolve(__dirname, '..', '.env')
const env = Object.fromEntries(
  readFileSync(envPath, 'utf8')
    .split('\n')
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const i = line.indexOf('=')
      return [line.slice(0, i), line.slice(i + 1)]
    }),
)

const client = new pg.Client({
  host: env.DB_HOST,
  port: Number(env.DB_PORT || 5432),
  user: env.DB_USER ?? env.DB_USERNAME,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
})

const DEFAULT_AREA = 'Derecho'

try {
  await client.connect()

  const { rows } = await client.query(
    `SELECT column_name, is_nullable
     FROM information_schema.columns
     WHERE table_schema = 'public'
       AND table_name = 'programas'
       AND column_name = 'area_conocimiento'`,
  )

  if (rows.length === 0) {
    await client.query(
      `ALTER TABLE programas
       ADD COLUMN area_conocimiento varchar(15) NOT NULL DEFAULT '${DEFAULT_AREA}'`,
    )
    console.log('Columna area_conocimiento creada con valor por defecto:', DEFAULT_AREA)
  } else {
    const updated = await client.query(
      `UPDATE programas
       SET area_conocimiento = $1
       WHERE area_conocimiento IS NULL`,
      [DEFAULT_AREA],
    )
    console.log('Filas actualizadas sin area:', updated.rowCount)

    await client.query(
      `ALTER TABLE programas
       ALTER COLUMN area_conocimiento SET DEFAULT '${DEFAULT_AREA}'`,
    )
    await client.query(
      `ALTER TABLE programas
       ALTER COLUMN area_conocimiento SET NOT NULL`,
    )
    console.log('Columna area_conocimiento configurada como NOT NULL')
  }

  const check = await client.query(
    `SELECT COUNT(*)::int AS nulos
     FROM programas
     WHERE area_conocimiento IS NULL`,
  )
  console.log('Programas con area null:', check.rows[0].nulos)
  process.exit(0)
} catch (err) {
  console.error('Error:', err.message)
  process.exit(1)
} finally {
  await client.end().catch(() => {})
}
