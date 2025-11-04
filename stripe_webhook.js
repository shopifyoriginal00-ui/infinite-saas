import Stripe from 'stripe'
import { getDb } from '../utils/db.js'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export default async function handler(req, res) {
  const sig = req.headers['stripe-signature']
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  let event
  try {
    const buf = await buffer(req)
    event = stripe.webhooks.constructEvent(buf, sig, webhookSecret)
  } catch(err) {
    console.error('stripe webhook construct error', err)
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }
  const db = getDb()
  if (event.type === 'invoice.payment_succeeded') {
    const invoice = event.data.object
    const providerId = invoice.id
    const amount = (invoice.total/100).toFixed(2)
    db.insertTransaction({provider:'stripe', provider_id:providerId, payer_email: invoice.customer_email || null, amount, currency: invoice.currency || 'USD'})
  }
  res.json({received:true})
}

async function buffer(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', c => chunks.push(c))
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}
