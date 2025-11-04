import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({error:'Method not allowed'})
  try {
    const { priceId, mode='subscription' } = req.body || {}
    const session = await stripe.checkout.sessions.create({
      mode,
      payment_method_types: ['card', 'upi'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: process.env.STRIPE_SUCCESS_URL,
      cancel_url: process.env.STRIPE_CANCEL_URL
    })
    res.status(200).json({sessionId: session.id})
  } catch(err) {
    console.error('create checkout',err)
    res.status(500).json({error:err.message})
  }
}
