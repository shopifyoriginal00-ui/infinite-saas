import Database from 'better-sqlite3'
import { Client } from 'pg'
let sqliteDb = null
let pgClient = null

export function getDb() {
  const DATABASE_URL = process.env.DATABASE_URL
  if (DATABASE_URL) {
    if (!pgClient) {
      pgClient = new Client({ connectionString: DATABASE_URL })
      pgClient.connect().catch(err => console.error('pg connect error', err))
    }
    return {
      insertTransaction: async ({provider, provider_id, payer_email, amount, currency}) => {
        const q = 'INSERT INTO transactions(provider, provider_id, payer_email, amount, currency) VALUES($1,$2,$3,$4,$5)'
        await pgClient.query(q, [provider, provider_id, payer_email, amount, currency])
      },
      allTransactions: async () => {
        const res = await pgClient.query('SELECT * FROM transactions ORDER BY created_at DESC LIMIT 1000')
        return res.rows
      }
    }
  } else {
    if (!sqliteDb) {
      const path = process.env.DATABASE_PATH || '/tmp/saas.sqlite'
      sqliteDb = new Database(path)
      sqliteDb.exec(`
        CREATE TABLE IF NOT EXISTS transactions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          provider TEXT, provider_id TEXT, payer_email TEXT, amount TEXT, currency TEXT, created_at DATETIME DEFAULT (datetime('now'))
        );
      `)
    }
    return {
      insertTransaction: ({provider, provider_id, payer_email, amount, currency}) => {
        const stmt = sqliteDb.prepare('INSERT INTO transactions (provider, provider_id, payer_email, amount, currency) VALUES (?,?,?,?,?)')
        stmt.run(provider, provider_id, payer_email, amount, currency)
      },
      allTransactions: () => {
        return sqliteDb.prepare('SELECT * FROM transactions ORDER BY created_at DESC').all()
      }
    }
  }
}
