import React from 'react'
export default function PaymentLinks(){
  const upi = process.env.REACT_APP_PERSONAL_PAYMENT_LINK_UPI || process.env.PERSONAL_PAYMENT_LINK_UPI
  const paypal = process.env.REACT_APP_PERSONAL_PAYMENT_LINK_PAYPALME || process.env.PERSONAL_PAYMENT_LINK_PAYPALME
  return (
    <div style={{ marginTop:20, padding:12, border:'1px solid #ddd', borderRadius:8 }}>
      <h3>Direct Premium Payment</h3>
      {upi && <div><a href={upi}>Pay via UPI</a></div>}
      {paypal && <div><a href={paypal} target="_blank" rel="noreferrer">Pay via PayPal.me</a></div>}
    </div>
  )
}
