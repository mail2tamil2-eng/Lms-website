import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'motion/react'
import { CATEGORY_TILES, COURSES } from '../data/content.js'
import { Arrow, Check, Star, CatIcon, ease } from '../components/ui.jsx'
import { navigate } from '../router.js'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const nextFrom = (search) => {
  const n = new URLSearchParams(search).get('next') || ''
  return n.startsWith('/') && !n.startsWith('//') ? n : '' // same-site paths only
}

/* ======================================================================
   Login
   ====================================================================== */
export function Login({ search, audience, toast }) {
  const next = nextFrom(search)
  const [mode, setMode] = useState('login') // login | reset | sso
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | done
  const [shake, setShake] = useState(0)

  const finish = async (msg) => {
    setStatus('done')
    await wait(500)
    toast(msg)
    navigate(next || '/explore')
  }

  const submit = async (e) => {
    e.preventDefault()
    const err = {}
    if (!EMAIL.test(email.trim())) err.email = 'Enter a valid email address'
    if (mode === 'login' && password.length < 8) err.password = 'Your password has at least 8 characters'
    setErrors(err)
    if (Object.keys(err).length) { setShake((n) => n + 1); return }
    setStatus('loading')
    await wait(900)
    if (mode === 'reset') { setStatus('sent'); return }
    if (mode === 'sso') return finish('Signed in with your company account')
    finish('Welcome back')
  }

  const social = async (name) => {
    setStatus('loading')
    await wait(900)
    finish(`Signed in with ${name}`)
  }

  const titles = {
    login: ['Welcome back', 'Log in to pick up where you left off.'],
    reset: ['Reset your password', 'Enter your email and we will send you a link to choose a new password.'],
    sso: ['Log in with your company', 'Use your work email and we will send you to your company sign-in page.'],
  }

  return (
    <AuthShell variant="login">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={mode} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3, ease }}>
          {mode !== 'login' && (
            <button className="back" onClick={() => { setMode('login'); setStatus('idle'); setErrors({}) }}>← Back to log in</button>
          )}
          <h1 className="auth-title">{titles[mode][0]}</h1>
          <p className="auth-sub">{titles[mode][1]}</p>

          {status === 'sent' ? (
            <Sent email={email} onBack={() => { setMode('login'); setStatus('idle') }} />
          ) : (
            <>
              {mode === 'login' && (
                <>
                  <SocialButtons onPick={social} disabled={status !== 'idle'} />
                  <button className="sso-link" onClick={() => { setMode('sso'); setErrors({}) }}>
                    <span className="sso-icon" aria-hidden="true"><CatIcon name="bank" size={16} /></span>
                    {audience === 'teams' ? 'Log in with your company (SSO)' : 'Log in with your company'}
                    <Arrow size={14} />
                  </button>
                  <Divider />
                </>
              )}

              <motion.form onSubmit={submit} noValidate animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : {}} transition={{ duration: 0.4 }} key={shake}>
                <Field label={mode === 'sso' ? 'Work email' : 'Email'} type="email" value={email} onChange={setEmail} error={errors.email} autoComplete="email" autoFocus />
                {mode === 'login' && (
                  <>
                    <PasswordField value={password} onChange={setPassword} error={errors.password} autoComplete="current-password" />
                    <div className="auth-row">
                      <Checkbox checked={remember} onChange={setRemember}>Keep me logged in</Checkbox>
                      <button type="button" className="link" onClick={() => { setMode('reset'); setErrors({}) }}>Forgot password?</button>
                    </div>
                  </>
                )}
                <SubmitButton status={status}>
                  {mode === 'login' ? 'Log in' : mode === 'reset' ? 'Send reset link' : 'Continue to company sign-in'}
                </SubmitButton>
              </motion.form>
            </>
          )}

          <p className="auth-switch">
            New to Novac? <a href={`/signup${next ? `?next=${encodeURIComponent(next)}` : ''}`} className="link">Create a free account</a>
          </p>
        </motion.div>
      </AnimatePresence>
    </AuthShell>
  )
}

function Sent({ email, onBack }) {
  return (
    <motion.div className="sent" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease }}>
      <motion.span className="sent-icon" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.1 }}><Check size={22} /></motion.span>
      <p>If an account exists for <strong>{email}</strong>, a reset link is on its way. It expires in 30 minutes.</p>
      <button className="btn btn-ghost" onClick={onBack}>Back to log in</button>
    </motion.div>
  )
}

/* ======================================================================
   Sign up (two steps: account, then interests)
   ====================================================================== */
export function Signup({ search, audience, setAudience, toast }) {
  const next = nextFrom(search)
  const course = useMemo(() => {
    const m = next.match(/^\/courses\/([^/?#]+)/)
    return m && COURSES.find((c) => c.slug === m[1])
  }, [next])

  const [step, setStep] = useState(1)
  const [kind, setKind] = useState(audience === 'teams' && !course ? 'team' : 'me')
  const [form, setForm] = useState({ name: '', email: '', company: '', size: '', password: '' })
  const [offers, setOffers] = useState(false)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [shake, setShake] = useState(0)
  const [picks, setPicks] = useState([])
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }))
  const isTeam = kind === 'team'

  const chooseKind = (k) => {
    setKind(k)
    setErrors({})
    setAudience?.(k === 'team' ? 'teams' : 'individuals', { quiet: true })
  }

  const submit = async (e) => {
    e.preventDefault()
    const err = {}
    if (form.name.trim().length < 2) err.name = 'Enter your full name'
    if (!EMAIL.test(form.email.trim())) err.email = isTeam ? 'Enter your work email' : 'Enter a valid email address'
    if (isTeam && !form.company.trim()) err.company = 'Enter your company name'
    if (isTeam && !form.size) err.size = 'Choose your team size'
    if (strength(form.password).score < 2) err.password = 'Use at least 8 characters with a number or symbol'
    setErrors(err)
    if (Object.keys(err).length) { setShake((n) => n + 1); return }
    setStatus('loading')
    await wait(900)
    setStatus('idle')
    setStep(2)
  }

  const social = async (name) => {
    setStatus('loading')
    await wait(900)
    setStatus('idle')
    toast(`Connected your ${name} account`)
    setStep(2)
  }

  const finish = async (skip) => {
    setStatus('done')
    await wait(450)
    toast(course ? `You are in! Starting “${course.title}”` : isTeam ? 'Your team workspace is ready' : 'Welcome to Novac')
    const first = !skip && picks[0]
    navigate(next || (first ? `/explore?cat=${encodeURIComponent(first)}` : '/explore'))
  }

  return (
    <AuthShell variant="signup">
      <Steps step={step} />
      <AnimatePresence mode="wait" initial={false}>
        {step === 1 ? (
          <motion.div key="s1" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3, ease }}>
            {course && (
              <motion.div className="enroll-ctx" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <img src={course.img} alt="" />
                <div><span>Create a free account to start</span><strong>{course.title}</strong></div>
              </motion.div>
            )}
            <h1 className="auth-title">{isTeam ? 'Set up Novac for your team' : 'Start learning for free'}</h1>
            <p className="auth-sub">
              {isTeam ? 'Free 14-day pilot for up to 10 people. No card needed.' : `${COURSES.length} courses, free previews and a certificate for every course you finish.`}
            </p>

            <LayoutGroup id="kind">
              <div className="segment kind" role="group" aria-label="Who is this account for">
                {[['me', 'For myself'], ['team', 'For my team']].map(([id, label]) => (
                  <button key={id} type="button" aria-pressed={kind === id} onClick={() => chooseKind(id)}>
                    {kind === id && <motion.span layoutId="kind-pill" className="pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                    {label}
                  </button>
                ))}
              </div>
            </LayoutGroup>

            {!isTeam && (
              <>
                <SocialButtons onPick={social} disabled={status !== 'idle'} compact />
                <Divider text="or sign up with email" />
              </>
            )}

            <motion.form onSubmit={submit} noValidate animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : {}} transition={{ duration: 0.4 }} key={shake} layout>
              <Field label="Full name" value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" />
              <Field label={isTeam ? 'Work email' : 'Email'} type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
              <AnimatePresence initial={false}>
                {isTeam && (
                  <motion.div className="team-fields" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
                    <div className="two">
                      <Field label="Company" value={form.company} onChange={set('company')} error={errors.company} autoComplete="organization" />
                      <SelectField label="Team size" value={form.size} onChange={set('size')} error={errors.size} options={['2–10', '11–50', '51–250', '251–1,000', '1,000+']} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <PasswordField value={form.password} onChange={set('password')} error={errors.password} autoComplete="new-password" meter />
              <Checkbox checked={offers} onChange={setOffers}>Send me course picks and offers by email</Checkbox>
              <SubmitButton status={status}>{isTeam ? 'Create team workspace' : 'Create free account'}</SubmitButton>
              <p className="legal">By signing up you agree to the <a href="#" className="link">Terms of use</a> and <a href="#" className="link">Privacy policy</a>.</p>
            </motion.form>

            <p className="auth-switch">
              Already have an account? <a href={`/login${next ? `?next=${encodeURIComponent(next)}` : ''}`} className="link">Log in</a>
            </p>
          </motion.div>
        ) : (
          <motion.div key="s2" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }}>
            <h1 className="auth-title">{isTeam ? 'What should your team learn first?' : 'What do you want to learn?'}</h1>
            <p className="auth-sub">Pick a few. We will tune your recommendations, and you can change them any time.</p>
            <div className="interests" role="group" aria-label="Interests">
              {CATEGORY_TILES.map((t, i) => {
                const on = picks.includes(t.name)
                return (
                  <motion.button
                    key={t.name}
                    type="button"
                    className={`interest tone-${t.tone}`}
                    aria-pressed={on}
                    onClick={() => setPicks((p) => (on ? p.filter((x) => x !== t.name) : [...p, t.name]))}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease, delay: i * 0.025 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="interest-icon"><CatIcon name={t.icon} size={18} /></span>
                    <span>{t.name}</span>
                    <AnimatePresence>
                      {on && (
                        <motion.span className="interest-check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }}>
                          <Check size={12} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                )
              })}
            </div>
            <div className="step2-actions">
              <button className="link" onClick={() => finish(true)}>Skip for now</button>
              <SubmitButton status={status} disabled={!picks.length} onClick={() => finish(false)} type="button" inline>
                {picks.length ? `Continue with ${picks.length} ${picks.length === 1 ? 'pick' : 'picks'}` : 'Pick at least one'}
              </SubmitButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthShell>
  )
}

function Steps({ step }) {
  return (
    <div className="steps-bar" aria-label={`Step ${step} of 2`}>
      {[1, 2].map((n) => (
        <span key={n} className="steps-track">
          <motion.span className="steps-fill" initial={false} animate={{ scaleX: step >= n ? 1 : 0 }} transition={{ duration: 0.5, ease }} />
        </span>
      ))}
      <span className="steps-label">Step {step} of 2</span>
    </div>
  )
}

/* ======================================================================
   Shell: form on the left, learner story on the right
   ====================================================================== */
function AuthShell({ variant, children }) {
  return (
    <div className="auth">
      <div className="auth-main">
        <header className="auth-top">
          <a href="/" className="logo" aria-label="Novac Learning home">
            <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0A0A0B" /><path d="M10 22V10l12 12V10" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span>Novac</span>
          </a>
          <a href="/explore" className="auth-browse">Browse courses</a>
        </header>
        <div className="auth-form">{children}</div>
        <footer className="auth-foot">© 2026 Novac Learning · <a href="#">Help</a> · <a href="#">Privacy</a></footer>
      </div>
      <AuthAside variant={variant} />
    </div>
  )
}

const STORIES = [
  { q: 'I finished the data course on my lunch breaks and moved into an analyst role six months later.', who: 'Sample learner', role: 'Data analyst', course: 6 },
  { q: 'Our designers and engineers finally share one design system. The labs made it stick.', who: 'Sample team lead', role: 'Product design', course: 9 },
  { q: 'Short lessons, real projects and a mentor review. It felt like a class, not a playlist.', who: 'Sample learner', role: 'Marketing manager', course: 3 },
]

function AuthAside({ variant }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % STORIES.length), 6000)
    return () => clearInterval(t)
  }, [])
  const s = STORIES[i]
  const c = COURSES.find((x) => x.id === s.course)

  return (
    <aside className="auth-aside" aria-hidden="true">
      <div className="aside-glow" />
      <div className="aside-inner">
        <div className="aside-kicker">{variant === 'login' ? 'Pick up where you left off' : 'Join learners and teams on Novac'}</div>

        <div className="aside-cards">
          <AnimatePresence mode="popLayout">
            <motion.div key={c.id} className="aside-card" initial={{ opacity: 0, y: 30, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: -2 }} exit={{ opacity: 0, y: -20, rotate: -6 }} transition={{ duration: 0.6, ease }}>
              <img src={c.img} alt="" />
              <div className="aside-card-body">
                <strong>{c.title}</strong>
                <div className="aside-progress"><motion.span key={c.id} initial={{ width: 0 }} animate={{ width: `${48 + i * 18}%` }} transition={{ duration: 1.2, ease, delay: 0.3 }} /></div>
                <span>{48 + i * 18}% complete · {c.instructor}</span>
              </div>
            </motion.div>
          </AnimatePresence>
          <motion.div className="aside-chip chip-cert" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
            <span className="dot"><Check size={14} /></span>
            <div><strong>Certificate earned</strong><span>UI/UX Foundations</span></div>
          </motion.div>
          <motion.div className="aside-chip chip-streak" animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}>
            <span className="dot">🔥</span>
            <div><strong>12-day streak</strong><span>Keep it going</span></div>
          </motion.div>
        </div>

        <div className="aside-quote">
          <AnimatePresence mode="wait">
            <motion.blockquote key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease }}>
              <div className="stars">{Array.from({ length: 5 }, (_, k) => <Star key={k} />)}</div>
              <p>“{s.q}”</p>
              <footer>{s.who} · {s.role}</footer>
            </motion.blockquote>
          </AnimatePresence>
          <div className="aside-dots">
            {STORIES.map((_, k) => <span key={k} className={k === i ? 'on' : ''} />)}
          </div>
        </div>
      </div>
    </aside>
  )
}

/* ======================================================================
   Form parts
   ====================================================================== */
function Field({ label, error, value, onChange, type = 'text', autoFocus, ...rest }) {
  const id = useMemo(() => 'f-' + label.toLowerCase().replace(/\W+/g, '-'), [label])
  const ref = useRef(null)
  useEffect(() => { if (autoFocus && window.matchMedia('(min-width: 961px)').matches) ref.current?.focus() }, [autoFocus])
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <input ref={ref} id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder=" " aria-invalid={!!error} aria-describedby={error ? id + '-err' : undefined} {...rest} />
      <label htmlFor={id}>{label}</label>
      <FieldError id={id + '-err'} error={error} />
    </div>
  )
}

function SelectField({ label, error, value, onChange, options }) {
  const id = 'f-' + label.toLowerCase().replace(/\W+/g, '-')
  return (
    <div className={`field select-field${error ? ' has-error' : ''}${value ? ' filled' : ''}`}>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error}>
        <option value="" disabled hidden />
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <label htmlFor={id}>{label}</label>
      <FieldError id={id + '-err'} error={error} />
    </div>
  )
}

function FieldError({ id, error }) {
  return (
    <AnimatePresence initial={false}>
      {error && (
        <motion.p id={id} className="field-error" role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }}>
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

function strength(pw) {
  const rules = [
    ['8+ characters', pw.length >= 8],
    ['A number', /\d/.test(pw)],
    ['A symbol', /[^A-Za-z0-9]/.test(pw)],
    ['Upper and lower case', /[a-z]/.test(pw) && /[A-Z]/.test(pw)],
  ]
  const passed = rules.filter((r) => r[1]).length
  const score = pw.length < 8 ? Math.min(passed, 1) : passed
  return { rules, score }
}
const STRENGTH = [['', '#e7e7e4'], ['Weak', '#e11d48'], ['Fair', '#d97706'], ['Good', '#2446e8'], ['Strong', '#059669']]

function PasswordField({ value, onChange, error, meter, autoComplete }) {
  const [show, setShow] = useState(false)
  const [caps, setCaps] = useState(false)
  const { rules, score } = strength(value)
  const [word, color] = STRENGTH[score]
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <input
        id={'f-password' + (meter ? '-new' : '')}
        type={show ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyUp={(e) => setCaps(e.getModifierState?.('CapsLock'))}
        placeholder=" "
        autoComplete={autoComplete}
        aria-invalid={!!error}
        style={{ paddingRight: 52 }}
      />
      <label htmlFor={'f-password' + (meter ? '-new' : '')}>Password</label>
      <button type="button" className="eye" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
          <motion.path d="M4 4l16 16" initial={false} animate={{ pathLength: show ? 0 : 1 }} transition={{ duration: 0.25 }} />
        </svg>
      </button>
      <AnimatePresence>
        {caps && <motion.p className="caps" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>Caps Lock is on</motion.p>}
      </AnimatePresence>
      <FieldError id="pw-err" error={error} />
      {meter && (
        <AnimatePresence initial={false}>
          {value && (
            <motion.div className="meter" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }}>
              <div className="meter-bars">
                {[1, 2, 3, 4].map((n) => (
                  <span key={n}><motion.i initial={false} animate={{ scaleX: score >= n ? 1 : 0, backgroundColor: color }} transition={{ duration: 0.3, ease }} /></span>
                ))}
                <motion.b key={word} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} style={{ color }}>{word}</motion.b>
              </div>
              <ul className="rules">
                {rules.map(([r, ok]) => (
                  <li key={r} className={ok ? 'ok' : ''}>
                    <motion.span initial={false} animate={{ scale: ok ? 1 : 0.7 }} className="rule-dot">{ok && <Check size={10} />}</motion.span>{r}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  )
}

function Checkbox({ checked, onChange, children }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="box" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
          <motion.path d="M5 12l5 5L20 7" initial={false} animate={{ pathLength: checked ? 1 : 0 }} transition={{ duration: 0.25 }} />
        </svg>
      </span>
      <span>{children}</span>
    </label>
  )
}

function SubmitButton({ status, children, disabled, inline, type = 'submit', onClick }) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`btn btn-primary submit${inline ? ' inline' : ''}`}
      disabled={disabled || status === 'loading' || status === 'done'}
      whileTap={{ scale: 0.98 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {status === 'loading' ? (
          <motion.span key="l" className="spinner" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} aria-label="Loading" />
        ) : status === 'done' ? (
          <motion.span key="d" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }} style={{ display: 'grid' }}><Check size={18} /></motion.span>
        ) : (
          <motion.span key="t" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }} className="submit-text">
            {children} {!disabled && <Arrow />}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

function Divider({ text = 'or' }) {
  return <div className="divider"><span>{text}</span></div>
}

const BRANDS = {
  Google: (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  ),
  Microsoft: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#F25022" d="M1 1h10v10H1z" /><path fill="#7FBA00" d="M13 1h10v10H13z" /><path fill="#00A4EF" d="M1 13h10v10H1z" /><path fill="#FFB900" d="M13 13h10v10H13z" />
    </svg>
  ),
  Apple: (
    <svg width="16" height="18" viewBox="0 0 17 20" fill="currentColor" aria-hidden="true">
      <path d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.3-.9C3.7 4.8 2.1 5.8 1.2 7.3-.6 10.5.7 15.2 2.5 17.8c.9 1.3 1.9 2.7 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.8-1.1-2.8-4.2zM11.6 3c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.6.7-1.2 1.9-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z" />
    </svg>
  ),
}

function SocialButtons({ onPick, disabled, compact }) {
  return (
    <div className={`socials${compact ? ' compact' : ''}`}>
      {Object.entries(BRANDS).map(([name, icon], i) => (
        <motion.button
          key={name}
          type="button"
          className="social"
          onClick={() => onPick(name)}
          disabled={disabled}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease, delay: 0.05 + i * 0.05 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          aria-label={`Continue with ${name}`}
        >
          {icon}
          <span>{compact ? name : `Continue with ${name}`}</span>
        </motion.button>
      ))}
    </div>
  )
}
