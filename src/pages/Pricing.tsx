import { useState } from 'react'
import { TIERS } from '../data'
import PricingTier from '../components/PricingTier'

export default function Pricing() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly')

  return (
    <div className="sg-view">
      <div className="sg-pricing-head">
        <div className="sg-eyebrow">PLANS</div>
        <h1>Pricing that grows with you</h1>
        <p>
          Start free, upgrade when your community does. Signing up volunteers is
          always free — you only pay to organize at scale.
        </p>
      </div>

      <div className="sg-billing-toggle" role="tablist" aria-label="Billing period">
        <button
          className={billing === 'monthly' ? 'on' : ''}
          onClick={() => setBilling('monthly')}
        >
          Monthly
        </button>
        <button
          className={billing === 'annual' ? 'on' : ''}
          onClick={() => setBilling('annual')}
        >
          Annual
          <span className="sg-save-pill">SAVE 20%</span>
        </button>
      </div>

      <div className="sg-tier-grid">
        {TIERS.map((t) => (
          <PricingTier key={t.name} tier={t} billing={billing} />
        ))}
      </div>

      <p className="sg-pricing-foot">
        Card, Apple &amp; Google Pay, bank (ACH) or Zelle · billed securely via
        Stripe · cancel anytime.
      </p>

      <section className="sg-payways">
        <h2>Two ways to get paid</h2>
        <div className="sg-pay-grid">
          <div className="sg-pay-card">
            <span className="sg-pay-badge" style={{ background: '#635BFF' }}>
              stripe
            </span>
            <b>Card, Apple &amp; Google Pay</b>
            <p>
              Instant checkout on your sign-up page. Funds settle to your bank in
              ~2 days. 2.9% + 30¢ per gift (drops to 1.5% on Large &amp;
              Enterprise).
            </p>
            <div className="sg-pay-best">Best for online giving</div>
          </div>
          <div className="sg-pay-card">
            <span
              className="sg-pay-badge"
              style={{ background: '#6D1ED4', fontStyle: 'italic' }}
            >
              Zelle
            </span>
            <b>Bank-to-bank, no fees</b>
            <p>
              Show your Zelle handle or a QR code and supporters send directly,
              bank-to-bank, with zero processing fees. Perfect for local, trusted
              communities.
            </p>
            <div className="sg-pay-best">No processing fee</div>
          </div>
        </div>
      </section>
    </div>
  )
}
