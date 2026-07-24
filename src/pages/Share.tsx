import { useEffect, useRef, useState } from 'react'
import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import qrcode from 'qrcode-generator'
import { CheckIcon } from '../icons'
import { SHARE_EVENT } from '../data'

// View 10 — Share (event created) (/share). Success block + copyable link +
// social share intents + a real scannable QR code (qrcode-generator).

const ev = SHARE_EVENT
const shareUrl = `https://signupgenie.app/e/${ev.slug}`
const msg = `Join me at ${ev.title}! Sign up here: `

// Brand-colored circular social share buttons; each opens an intent in a new tab.
const SOCIALS: { name: string; href: string; bg: string; svg: ReactElement }[] = [
  {
    name: 'WhatsApp',
    bg: '#25D366',
    href: `https://wa.me/?text=${encodeURIComponent(msg + shareUrl)}`,
    svg: (
      <path d="M12 3a9 9 0 0 0-7.7 13.7L3 21l4.5-1.2A9 9 0 1 0 12 3Zm5.2 12.7c-.2.6-1.2 1.1-1.7 1.2-.4 0-1 .1-3.2-.9-2.7-1.2-4.4-4-4.5-4.2-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.7c.1.1.1.3 0 .5l-.3.4-.3.3c-.1.1-.3.3-.1.5.1.3.7 1.1 1.4 1.7.9.8 1.6 1 2 1.2.2.1.4.1.5-.1l.6-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.6-.1 1.1Z" />
    ),
  },
  {
    name: 'Messenger',
    bg: '#0866FF',
    href: `https://www.facebook.com/dialog/send?link=${encodeURIComponent(
      shareUrl,
    )}&app_id=140586622674265&redirect_uri=${encodeURIComponent(shareUrl)}`,
    svg: (
      <path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.4 5.4 3.6 7.1V22l3.3-1.8c.9.3 1.9.4 3.1.4 5.5 0 10-4.1 10-9.2S17.5 2 12 2Zm1 12.2-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7L13 14.2Z" />
    ),
  },
  {
    name: 'Facebook',
    bg: '#1877F2',
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      shareUrl,
    )}`,
    svg: (
      <path d="M13.5 21v-7h2.3l.4-3h-2.7V9.1c0-.9.3-1.5 1.6-1.5H16V5c-.3 0-1.3-.1-2.3-.1-2.2 0-3.7 1.3-3.7 3.8V11H8v3h2v7h3.5Z" />
    ),
  },
  {
    name: 'X',
    bg: '#1F2A24',
    href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      msg,
    )}&url=${encodeURIComponent(shareUrl)}`,
    svg: (
      <path d="M18 2h3l-7.5 8.6L22.5 22H16l-5-6.6L5.2 22H2l8-9.2L1.8 2H8.4l4.6 6.1L18 2Zm-1.1 18h1.7L7.2 3.7H5.4L16.9 20Z" />
    ),
  },
]

export default function Share() {
  const [copied, setCopied] = useState(false)
  const qrRef = useRef<HTMLDivElement>(null)

  // Generate the QR once, encoding the sign-up URL (matches the prototype).
  useEffect(() => {
    const el = qrRef.current
    if (!el) return
    const qr = qrcode(0, 'M')
    qr.addData(shareUrl)
    qr.make()
    el.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 0, scalable: true })
    const svg = el.querySelector('svg')
    if (svg) {
      svg.style.width = '100%'
      svg.style.height = '100%'
    }
  }, [])

  const copy = () => {
    navigator.clipboard?.writeText(shareUrl).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const chips = [
    { label: 'Roles', value: ev.roles },
    { label: 'Volunteers', value: ev.count },
    { label: 'Donations', value: ev.donations },
    { label: 'Reminders', value: ev.reminders },
  ]

  return (
    <div className="sg-view sg-share">
      {/* success block */}
      <div className="sg-share-hero">
        <span className="sg-share-check">
          <CheckIcon size={30} stroke={2.6} />
        </span>
        <div className="sg-share-eyebrow">YOUR EVENT IS LIVE</div>
        <h1 className="sg-share-title">{ev.title}</h1>
        <div className="sg-share-meta">{ev.meta}</div>
      </div>

      <div className="sg-share-grid">
        {/* left — link + socials */}
        <div className="sg-share-card">
          <div className="sg-share-label">SHAREABLE SIGN-UP LINK</div>
          <div className="sg-share-linkrow">
            <input readOnly value={shareUrl} className="sg-share-input" />
            <button type="button" className="sg-share-copy" onClick={copy}>
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>

          <div className="sg-share-label" style={{ marginTop: 22 }}>
            SHARE VIA
          </div>
          <div className="sg-socials">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Share on ${s.name}`}
                className="sg-social"
                style={{ background: s.bg }}
              >
                <svg width={23} height={23} viewBox="0 0 24 24" fill="#fff">
                  {s.svg}
                </svg>
              </a>
            ))}
            <a
              href={`mailto:?subject=${encodeURIComponent(
                'Join me at ' + ev.title,
              )}&body=${encodeURIComponent(msg + shareUrl)}`}
              aria-label="Share via Email"
              className="sg-social"
              style={{ background: 'var(--deep)' }}
            >
              <svg
                width={22}
                height={22}
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
          </div>
        </div>

        {/* right — QR */}
        <div className="sg-share-card sg-qr-card">
          <div className="sg-share-label">SCAN TO SIGN UP</div>
          <div className="sg-qr-box">
            <div ref={qrRef} className="sg-qr" />
          </div>
          <div className="sg-qr-caption">
            Print it or drop it on a flyer — volunteers scan to sign up.
          </div>
        </div>
      </div>

      {/* summary chips */}
      <div className="sg-share-chips">
        {chips.map((c) => (
          <div key={c.label} className="sg-share-chip">
            <span>{c.label}</span> · <b>{c.value}</b>
          </div>
        ))}
      </div>

      {/* footer links */}
      <div className="sg-share-foot">
        <Link to={`/e/${ev.slug}`} className="sg-seeall">
          Preview event page →
        </Link>
        <Link to="/" className="sg-seeall">
          Back to dashboard
        </Link>
      </div>
    </div>
  )
}
