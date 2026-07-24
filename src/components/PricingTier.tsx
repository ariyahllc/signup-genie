import type { Tier } from '../data'
import { CheckIcon } from '../icons'

export default function PricingTier({
  tier,
  billing,
}: {
  tier: Tier
  billing: 'monthly' | 'annual'
}) {
  const price = billing === 'monthly' ? tier.monthly : tier.annual
  return (
    <div className={tier.featured ? 'sg-tier featured' : 'sg-tier'}>
      {tier.featured && <span className="sg-tier-badge">MOST POPULAR</span>}
      <div className="sg-tier-name">{tier.name}</div>
      <div className="sg-tier-tagline">{tier.tagline}</div>
      <div className="sg-tier-price">
        {price}
        {tier.sub && <span className="sub">{tier.sub}</span>}
      </div>
      <ul className="sg-tier-features">
        {tier.features.map((f) => (
          <li key={f}>
            <span className="chk">
              <CheckIcon size={16} stroke={2.2} />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <button className={tier.featured ? 'sg-tier-cta solid' : 'sg-tier-cta'}>
        {tier.cta}
      </button>
    </div>
  )
}
