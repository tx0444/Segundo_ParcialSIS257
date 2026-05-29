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

const fixes = [
  { column: 'area_conocimiento', type: 'varchar(15)', defaultValue: 'Derecho' },
  { column: 'estado', type: 'varchar(20)', defaultValue: 'En Planificación' },
]

function sqlLiteral(value) {
  return `'${String(value).replace(/'/g, "''")}'`
}

async function columnExists(name) {
  const { rows } = await client.query(
    `SELECT column_name
     FROM information_schema.columns
     WHERE table_schema = 'public'
       AND table_name = 'programas'
       AND column_name = $1`,
    [name],
  )
  return rows.length > 0
}

try {
  await client.connect()

  for (const { column, type, defaultValue } of fixes) {
    const lit = sqlLiteral(defaultValue)
    const exists = await columnExists(column)

    if (!exists) {
      await client.query(
        `ALTER TABLE programas ADD COLUMN ${column} ${type} NOT NULL DEFAULT ${lit}`,
      )
      console.log(`Columna ${column} creada (default: ${defaultValue})`)
    } else {
      const updated = await client.query(
        `UPDATE programas SET ${column} = ${lit} WHERE ${column} IS NULL`,
      )
      console.log(`Columna ${column}: ${updated.rowCount} fila(s) actualizadas`)

      await client.query(`ALTER TABLE programas ALTER COLUMN ${column} SET DEFAULT ${lit}`)
      await client.query(`ALTER TABLE programas ALTER COLUMN ${column} SET NOT NULL`)
      console.log(`Columna ${column}: NOT NULL aplicado`)
    }

    const { rows } = await client.query(
      `SELECT COUNT(*)::int AS nulos FROM programas WHERE ${column} IS NULL`,
    )
    console.log(`  -> nulls en ${column}:`, rows[0].nulos)
  }

  const estadoCol = await client.query(
    `SELECT udt_name FROM information_schema.columns
     WHERE table_name = 'programas' AND column_name = 'estado'`,
  )
  if (estadoCol.rows[0]?.udt_name?.endsWith('_enum')) {
    const lit = sqlLiteral('En Planificación')
    await client.query(
      `ALTER TABLE programas
       ALTER COLUMN estado TYPE varchar(20)
       USING estado::text`,
    )
    await client.query(`UPDATE programas SET estado = ${lit} WHERE estado IS NULL`)
    await client.query(`ALTER TABLE programas ALTER COLUMN estado SET DEFAULT ${lit}`)
    await client.query(`ALTER TABLE programas ALTER COLUMN estado SET NOT NULL`)
    await client.query(`DROP TYPE IF EXISTS programas_estado_enum`)
    console.log('Columna estado convertida de enum a varchar(20)')
  }

  const areaCol = await client.query(
    `SELECT udt_name FROM information_schema.columns
     WHERE table_name = 'programas' AND column_name = 'area_conocimiento'`,
  )
  if (areaCol.rows[0]?.udt_name?.endsWith('_enum')) {
    const lit = sqlLiteral('Derecho')
    await client.query(
      `ALTER TABLE programas
       ALTER COLUMN area_conocimiento TYPE varchar(15)
       USING area_conocimiento::text`,
    )
    await client.query(
      `UPDATE programas SET area_conocimiento = ${lit} WHERE area_conocimiento IS NULL`,
    )
    await client.query(
      `ALTER TABLE programas ALTER COLUMN area_conocimiento SET DEFAULT ${lit}`,
    )
    await client.query(`ALTER TABLE programas ALTER COLUMN area_conocimiento SET NOT NULL`)
    await client.query(`DROP TYPE IF EXISTS programas_area_conocimiento_enum`)
    console.log('Columna area_conocimiento convertida de enum a varchar(15)')
  }

  process.exit(0)
} catch (err) {
  console.error('Error:', err.message)
  process.exit(1)
} finally {
  await client.end().catch(() => {})
}
