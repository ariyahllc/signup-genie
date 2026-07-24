import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LockIcon,
  PaperPlaneIcon,
  SparkleIcon,
  XIcon,
} from '../icons'

// View 9 — AI Create (fullscreen takeover, /ai). The primary marketing feature:
// one sentence → a parsed event, then a scripted chip-question flow → Publish.
// This is a genuine front-end mock (regex extraction + scripted questions), per
// the handoff; the production build swaps in a server-side LLM call.

type Msg = { who: 'ai' | 'user'; text: string }
type Step = 'input' | 'roles' | 'count' | 'donations' | 'reminders' | 'ready'

type Event = {
  type: string
  date: string
  time: string
  location: string
  title: string
  roles: string
  count: string
  donations: string
  reminders: string
}

const ROLE_OPTIONS = [
  'Setup crew',
  'Registration',
  'Cleanup',
  'Food & drinks',
  'Photography',
  'First aid',
  'Teardown',
]
const COUNT_OPTIONS = ['1–5', '6–10', '11–20', '20+']
const DONATION_OPTIONS = [
  'No, volunteers only',
  'Yes — suggested amounts',
  'Yes — pick-your-own',
]
const REMINDER_OPTIONS = ['WhatsApp', 'Messenger', 'Text (SMS)', 'Email']

const EXAMPLES = [
  {
    label: '🏖️ Beach cleanup',
    prompt:
      'Create a volunteer event on July 22, 2026, 4pm–9pm, at location: Coco Beach',
  },
  {
    label: '🍲 Food drive fundraiser',
    prompt: 'Food drive fundraiser on Nov 8 2026, 10am-2pm at the Community Center',
  },
  {
    label: '🏃 Charity 5K',
    prompt:
      'Charity 5k run on Oct 12 2026, 7am-11am at Willow Park, need 30 volunteers',
  },
]

const PLACEHOLDER =
  'Create a volunteer event on July 22, 2026, 4pm–9pm, at location: Coco Beach'

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

function titleCase(s: string): string {
  return s
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

// Prototype heuristic — replace with an LLM in production (see handoff Parsing).
function parsePrompt(text: string): Event {
  const type = /fundrais|donat|sponsor|raise|gala|drive/i.test(text)
    ? 'Fundraiser'
    : 'Volunteer'

  // date: month-name + day [+ year]
  let date = 'TBD'
  const dm = text.match(
    /(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s*(\d{4}))?/i,
  )
  if (dm) {
    const idx = [
      'jan',
      'feb',
      'mar',
      'apr',
      'may',
      'jun',
      'jul',
      'aug',
      'sep',
      'oct',
      'nov',
      'dec',
    ].indexOf(dm[1].slice(0, 3).toLowerCase())
    date = `${MONTHS[idx]} ${dm[2]}${dm[3] ? ', ' + dm[3] : ''}`
  }

  // time: "N[:MM][am/pm] – N[:MM]am/pm" range, normalized
  let time = 'TBD'
  const tm = text.match(
    /(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*(?:[-–—]|to)\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i,
  )
  if (tm) {
    const ap2 = tm[6].toUpperCase()
    const ap1 = (tm[3] || tm[6]).toUpperCase()
    const t1 = `${tm[1]}:${tm[2] || '00'}`
    const t2 = `${tm[4]}:${tm[5] || '00'}`
    time = ap1 === ap2 ? `${t1}–${t2} ${ap2}` : `${t1} ${ap1}–${t2} ${ap2}`
  }

  // location: after "location:" or "at [the] …", title-cased
  let location = 'TBD'
  let lm = text.match(/location:\s*([^,.;]+)/i)
  if (!lm) lm = text.match(/\bat\s+(?:the\s+)?([^,.;]+?)(?:\s*,|\s+need\b|\s*$)/i)
  if (lm) location = titleCase(lm[1])

  const title =
    location !== 'TBD'
      ? `${location} ${type === 'Fundraiser' ? 'Fundraiser' : 'Volunteer Day'}`
      : `${type} Event`

  return {
    type,
    date,
    time,
    location,
    title,
    roles: '',
    count: '',
    donations: '',
    reminders: '',
  }
}

const QUESTIONS: Record<Exclude<Step, 'input'>, string> = {
  roles: 'Which roles do you need volunteers for? Pick all that apply.',
  count: 'Roughly how many volunteers are you hoping for?',
  donations: 'Do you want to collect donations for this event?',
  reminders: 'How should Genie remind volunteers before the event?',
  ready: "Perfect — here's your event. Ready to publish?",
}

export default function AICreate() {
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('input')
  const [prompt, setPrompt] = useState('')
  const [chat, setChat] = useState<Msg[]>([])
  const [event, setEvent] = useState<Event>(() => parsePrompt(''))
  const [aiRoles, setAiRoles] = useState<string[]>([])
  const [aiReminders, setAiReminders] = useState<string[]>([])

  const chatRef = useRef<HTMLDivElement>(null)
  const taRef = useRef<HTMLTextAreaElement>(null)

  // Auto-scroll the transcript to the bottom on each turn.
  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight })
  }, [chat, step])

  const say = (msgs: Msg[]) => setChat((c) => [...c, ...msgs])

  const submit = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const parsed = parsePrompt(trimmed)
    setEvent(parsed)
    const summary =
      `Got it — a ${parsed.type.toLowerCase()}` +
      (parsed.date !== 'TBD' ? ` on ${parsed.date}` : '') +
      (parsed.time !== 'TBD' ? `, ${parsed.time}` : '') +
      (parsed.location !== 'TBD' ? `, at ${parsed.location}` : '') +
      '.'
    say([
      { who: 'user', text: trimmed },
      { who: 'ai', text: `${summary} ${QUESTIONS.roles}` },
    ])
    setStep('roles')
  }

  const toggle = (list: string[], v: string) =>
    list.includes(v) ? list.filter((x) => x !== v) : [...list, v]

  // Advance the scripted flow: record the answer, push bubbles, set next step.
  const advance = (answer: string, patch: Partial<Event>, next: Step) => {
    setEvent((e) => ({ ...e, ...patch }))
    const msgs: Msg[] = [{ who: 'user', text: answer }]
    if (next !== 'ready' && next !== 'input') msgs.push({ who: 'ai', text: QUESTIONS[next] })
    else if (next === 'ready') msgs.push({ who: 'ai', text: QUESTIONS.ready })
    say(msgs)
    setStep(next)
  }

  const onCompose = () => {
    const el = taRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 180) + 'px'
  }

  return (
    <div className="sg-ai">
      {/* header */}
      <header className="sg-ai-header">
        <span className="sg-ai-logo">
          <SparkleIcon size={20} />
        </span>
        <div className="sg-ai-brand">
          <b>Signup Genie</b>
          <span>AI event builder</span>
        </div>
        <div className="sg-spacer" />
        <button
          type="button"
          className="sg-ai-close"
          aria-label="Close"
          onClick={() => navigate('/')}
        >
          <XIcon size={20} />
        </button>
      </header>

      {/* body */}
      <div className="sg-ai-body" ref={chatRef}>
        {step === 'input' ? (
          <div className="sg-ai-empty">
            <span className="sg-ai-orb">
              <SparkleIcon size={38} />
            </span>
            <h1>What are we organizing?</h1>
            <p>
              Describe your event in a sentence — date, time, place. Genie fills
              in the rest and asks only what it needs.
            </p>

            <div className="sg-composer">
              <textarea
                ref={taRef}
                rows={1}
                value={prompt}
                placeholder={PLACEHOLDER}
                onChange={(e) => setPrompt(e.target.value)}
                onInput={onCompose}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    submit(prompt)
                  }
                }}
              />
              <button
                type="button"
                className="sg-send"
                aria-label="Send"
                onClick={() => submit(prompt)}
              >
                <PaperPlaneIcon size={20} />
              </button>
            </div>

            <div className="sg-ex-chips">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex.label}
                  type="button"
                  className="sg-ex-chip"
                  onClick={() => submit(ex.prompt)}
                >
                  {ex.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="sg-ai-conv">
            <div className="sg-ai-chat">
              {chat.map((m, i) => (
                <div key={i} className={`sg-msg ${m.who}`}>
                  {m.who === 'ai' && (
                    <span className="sg-msg-avatar">
                      <SparkleIcon size={16} />
                    </span>
                  )}
                  <div className={`sg-bubble ${m.who}`}>{m.text}</div>
                </div>
              ))}
            </div>

            {/* current question — chips offset to align under AI bubbles */}
            <div className="sg-ai-q">
              {step === 'roles' && (
                <>
                  <div className="sg-ai-chips">
                    {ROLE_OPTIONS.map((r) => (
                      <button
                        key={r}
                        type="button"
                        className={`sg-chip${aiRoles.includes(r) ? ' on' : ''}`}
                        onClick={() => setAiRoles((l) => toggle(l, r))}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="sg-ai-continue"
                    disabled={aiRoles.length === 0}
                    onClick={() =>
                      advance(aiRoles.join(', '), { roles: aiRoles.join(', ') }, 'count')
                    }
                  >
                    Continue
                  </button>
                </>
              )}

              {step === 'count' && (
                <div className="sg-ai-chips">
                  {COUNT_OPTIONS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className="sg-chip"
                      onClick={() => advance(c, { count: c }, 'donations')}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}

              {step === 'donations' && (
                <div className="sg-ai-chips">
                  {DONATION_OPTIONS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      className="sg-chip"
                      onClick={() => advance(d, { donations: d }, 'reminders')}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              )}

              {step === 'reminders' && (
                <>
                  <div className="sg-ai-chips">
                    {REMINDER_OPTIONS.map((r) => (
                      <button
                        key={r}
                        type="button"
                        className={`sg-chip${aiReminders.includes(r) ? ' on' : ''}`}
                        onClick={() => setAiReminders((l) => toggle(l, r))}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                  <div className="sg-lock-note">
                    <LockIcon size={14} />
                    Each volunteer confirms their own opt-in before we message
                    them.
                  </div>
                  <button
                    type="button"
                    className="sg-ai-continue"
                    disabled={aiReminders.length === 0}
                    onClick={() =>
                      advance(
                        aiReminders.join(', '),
                        { reminders: aiReminders.join(', ') },
                        'ready',
                      )
                    }
                  >
                    Continue
                  </button>
                </>
              )}

              {step === 'ready' && (
                <div className="sg-ready-card">
                  <div className="sg-ready-type">{event.type.toUpperCase()}</div>
                  <div className="sg-ready-title">{event.title}</div>
                  <div className="sg-ready-meta">
                    {[event.date, event.time, event.location]
                      .filter((v) => v && v !== 'TBD')
                      .join('  ·  ')}
                  </div>
                  <dl className="sg-ready-rows">
                    <div>
                      <dt>Roles</dt>
                      <dd>{event.roles || '—'}</dd>
                    </div>
                    <div>
                      <dt>Volunteers</dt>
                      <dd>{event.count || '—'}</dd>
                    </div>
                    <div>
                      <dt>Donations</dt>
                      <dd>{event.donations || '—'}</dd>
                    </div>
                    <div>
                      <dt>Reminders</dt>
                      <dd>{event.reminders || '—'}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    className="sg-btn-primary"
                    onClick={() => navigate('/share')}
                  >
                    Publish &amp; get shareable link
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
