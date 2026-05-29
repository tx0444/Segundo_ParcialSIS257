import pg from 'pg'
import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const env = Object.fromEntries(
  readFileSync(resolve(__dirname, '..', '.env'), 'utf8')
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
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
})

await client.connect()
const cols = await client.query(
  `SELECT column_name, data_type, udt_name, is_nullable
   FROM information_schema.columns
   WHERE table_name = 'programas'
     AND column_name IN ('estado', 'area_conocimiento')
   ORDER BY column_name`,
)
console.log('columns:', cols.rows)
const sample = await client.query(
  'SELECT id, estado, area_conocimiento FROM programas LIMIT 5',
)
console.log('sample:', sample.rows)
await client.end()
