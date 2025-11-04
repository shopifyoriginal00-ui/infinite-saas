import React from 'react'
import StripeCustomerPortal from '../components/StripeCustomerPortal'
import PaymentLinks from '../components/PaymentLinks'

export default function Account(){ 
  // In real app fetch user and customerId from server
  const customerId = null // placeholder
  return (
    <div style={{ maxWidth:800, margin:'40px auto' }}>
      <h1>Your Account</h1>
      <StripeCustomerPortal customerId={customerId} />
      <PaymentLinks />
    </div>
  )
}
