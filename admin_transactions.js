import { getDb } from '../utils/db.js'
import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET || 'dev_secret'

export default async function handler(req, res) {
  const auth = req.headers.authorization || ''
  if (!auth.startsWith('Bearer ')) return res.status(401).json({error:'Unauthorized'})
  const token = auth.split(' ')[1]
  try {
    const payload = jwt.verify(token, SECRET)
    if (!payload || payload.role !== 'admin') return res.status(403).json({error:'Forbidden'})
    const db = getDb()
    const rows = await db.allTransactions()
    if (req.query.export === 'csv') {
      const header = 'id,provider,provider_id,payer_email,amount,currency,created_at\n'
      const lines = rows.map(r => `${r.id},${r.provider},${r.provider_id},${r.payer_email || ''},${r.amount},${r.currency},${r.created_at || ''}`).join('\n')
      res.setHeader('Content-Type','text/csv')
      res.setHeader('Content-Disposition','attachment; filename=transactions.csv')
      return res.status(200).send(header + lines)
    }
    return res.status(200).json({rows})
  } catch(err) {
    return res.status(401).json({error:'Invalid token', detail: err.message})
  }
}
