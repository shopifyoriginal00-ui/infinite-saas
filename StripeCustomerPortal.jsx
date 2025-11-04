import React from 'react'
import axios from 'axios'

export default function StripeCustomerPortal({customerId}) {
  const openPortal = async () => {
    if (!customerId) return alert('Customer ID required')
    const res = await axios.post('/api/stripe_customer_portal', { customerId })
    if (res.data && res.data.url) window.location.href = res.data.url
  }
  return <button onClick={openPortal}>Manage Billing (Stripe Customer Portal)</button>
}
