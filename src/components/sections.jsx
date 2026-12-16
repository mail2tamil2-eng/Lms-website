import { useEffect, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react'
import { CATEGORIES, CATEGORY_TILES, COURSES, FEATURED, LOGOS } from '../data/content.js'
import { CourseCard } from './course.jsx'
import { Arrow, Check, Plus, Reveal, Magnetic, Counter, CatIcon, ease } from './ui.jsx'

/* ---------- Nav ---------- */
export function Nav({ audience, setAudience, page }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const isTeams = audience === 'teams'
  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="/" className="logo" aria-label="Novac Learning home">
          <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0A0A0B" /><path d="M10 22V10l12 12V10" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="logo-text">Novac</span>
        </a>
        <AudienceSwitch audience={audience} setAudience={setAudience} />
        <nav className="nav-links" aria-label="Main">
          <a href="/explore" aria-current={page === 'explore' || page === 'course' ? 'page' : undefined}>Explore</a>
          <a href="/#how">How it works</a>
          <a href="/#pricing">Pricing</a>
        </nav>
        <div className="nav-actions">
          <a href="/login" className="btn btn-ghost" style={{ height: 40 }}>Log in</a>
          <Magnetic href={isTeams ? '/#join' : '/signup'} className="btn btn-primary" style={{ height: 40 }}>{isTeams ? 'Book a demo' : 'Join free'}</Magnetic>
        </div>
      </div>
    </header>
  )
}

function AudienceSwitch({ audience, setAudience }) {
  const opts = [['teams', 'For teams'], ['individuals', 'For individuals']]
  return (
    <div className="segment" role="group" aria-label="Who is learning">
      {opts.map(([id, label]) => (
        <button key={id} aria-pressed={audience === id} onClick={() => setAudience(id)}>
          {audience === id && <motion.span layoutId="aud-pill" className="pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          {label}
        </button>
      ))}
    </div>
  )
}

/* ---------- Hero ---------- */
export function Hero({ copy, audience, setAudience }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 20 })
  const sy = useSpring(my, { stiffness: 120, damping: 20 })
  const layer = (d) => ({ x: useTransform(sx, (v) => v * d), y: useTransform(sy, (v) => v * d) })
  const l1 = layer(18), l2 = layer(-12), l3 = layer(26), l4 = layer(-20)
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const other = audience === 'teams' ? 'individuals' : 'teams'

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <AnimatePresence mode="wait">
            <motion.div key={audience} initial="hidden" animate="show" exit="exit">
              <motion.div className="eyebrow" variants={fade(0)}>{copy.eyebrow}</motion.div>
              <h1>
                {copy.title.map((line, i) => (
                  <span className="line" key={line}>
                    <motion.span
                      style={{ display: 'block' }}
                      className={i === 1 ? 'muted' : undefined}
                      variants={{ hidden: { y: '105%' }, show: { y: 0, transition: { duration: 0.8, ease, delay: 0.08 + i * 0.1 } }, exit: { y: '-105%', transition: { duration: 0.35, ease } } }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p className="lead" variants={fade(0.3)}>{copy.sub}</motion.p>
              <motion.div className="hero-cta" variants={fade(0.4)}>
                <Magnetic href={audience === 'teams' ? '#join' : '/signup'} className="btn btn-primary">{copy.primary} <Arrow /></Magnetic>
                <Magnetic href="/explore" className="btn btn-ghost">{copy.secondary}</Magnetic>
              </motion.div>
              <motion.p className="hero-switch" variants={fade(0.5)}>
                {copy.switchHint}{' '}
                <button className="link" onClick={() => setAudience(other)}>{copy.switchCta} →</button>
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          className="collage"
          onPointerMove={onMove}
          onPointerLeave={() => { mx.set(0); my.set(0) }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease }}
        >
          <motion.div className="tile" style={{ left: '0%', top: '4%', width: '57%', height: '56%', ...l1 }}>
            <img src="/images/c1-uiux.jpg" alt="Wireframes and a tablet showing an app design" />
          </motion.div>
          <motion.div className="tile" style={{ right: '0%', top: '12%', width: '39%', height: '36%', ...l2 }}>
            <img src="/images/c5-motion.jpg" alt="Colourful 3D shapes" />
          </motion.div>
          <motion.div className="tile" style={{ right: '0%', top: '52%', width: '39%', height: '44%', ...l3 }}>
            <img src="/images/c3-growth.jpg" alt="Team planning with sticky notes" />
          </motion.div>
          <motion.div className="tile" style={{ left: '14%', top: '64%', width: '43%', height: '32%', ...l4 }}>
            <img src="/images/c2-genai.jpg" alt="Glowing data network" />
          </motion.div>
          <FloatChip style={{ left: '-4%', top: '50%' }} delay={0.7} title={audience === 'teams' ? 'Path assigned' : 'Lesson complete'} sub={audience === 'teams' ? 'Design team · 12 learners' : 'UI/UX Foundations · 3 of 12'} />
          <FloatChip style={{ right: '-3%', top: '40%' }} delay={0.95} title={audience === 'teams' ? 'Skills report ready' : 'Certificate earned'} sub={audience === 'teams' ? 'Up 18 points this quarter' : 'Share it with employers'} />
        </motion.div>
      </div>
    </section>
  )
}

const fade = (delay) => ({
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease, delay } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25 } },
})

function FloatChip({ style, delay, title, sub }) {
  return (
    <motion.div
      className="float-chip"
      style={style}
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      animate={{ opacity: 1, y: [0, -6, 0], scale: 1 }}
      transition={{ opacity: { delay, duration: 0.5 }, scale: { delay, duration: 0.5, ease }, y: { delay: delay + 0.5, duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
    >
      <span className="dot"><Check size={14} /></span>
      <AnimatePresence mode="wait">
        <motion.span key={title} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25 }}>
          <strong>{title}</strong>
          <span>{sub}</span>
        </motion.span>
      </AnimatePresence>
    </motion.div>
  )
}

/* ---------- Logos ---------- */
export function Marquee() {
  const row = [...LOGOS, ...LOGOS]
  return (
    <section aria-label="Teams that learn with Novac (illustrative names)">
      <div className="marquee">
        <div className="marquee-track">
          {row.map((l, i) => <span key={i} aria-hidden={i >= LOGOS.length}>{l}</span>)}
        </div>
      </div>
    </section>
  )
}

/* ---------- Categories ---------- */
export function Categories() {
  return (
    <section id="categories" className="section cats-section">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <div className="eyebrow">Explore</div>
            <h2 className="h2">Twelve places to start</h2>
            <p className="lead" style={{ marginTop: 16 }}>Pick a field. Every category mixes short skills courses with longer career paths.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Magnetic href="/explore" className="btn btn-ghost">All categories <Arrow /></Magnetic>
          </Reveal>
        </div>
        <div className="cats">
          {CATEGORY_TILES.map((t, i) => (
            <motion.a
              key={t.name}
              href={`/explore?cat=${encodeURIComponent(t.name)}`}
              className={`cat tone-${t.tone}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease, delay: (i % 6) * 0.05 + Math.floor(i / 6) * 0.08 }}
              whileHover="hover"
              whileTap={{ scale: 0.97 }}
            >
              <motion.span className="cat-icon" variants={{ hover: { rotate: -8, scale: 1.08 } }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}>
                <CatIcon name={t.icon} />
              </motion.span>
              <span className="cat-text">
                <strong>{t.name}</strong>
                <span>{t.count.toLocaleString('en-US')} courses</span>
              </span>
              <span className="cat-go"><Arrow /></span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Catalog ---------- */
export function Catalog({ toast }) {
  const [cat, setCat] = useState('All')
  const list = FEATURED.filter((c) => cat === 'All' || c.cat === cat)
  return (
    <section id="courses" className="section">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <div className="eyebrow">Catalog</div>
            <h2 className="h2">Pick what you want to learn</h2>
          </Reveal>
          <Reveal delay={0.1}><a href={cat === 'All' ? '/explore' : `/explore?cat=${encodeURIComponent(cat)}`} className="link">View all {COURSES.length} courses →</a></Reveal>
        </div>

        <LayoutGroup id="home-cat">
          <div className="filters" role="group" aria-label="Filter by category">
            {CATEGORIES.filter((c) => c === 'All' || FEATURED.some((f) => f.cat === c)).map((c) => (
              <button key={c} className="filter" aria-pressed={cat === c} onClick={() => setCat(c)}>
                {cat === c && <motion.span layoutId="cat-pill" className="pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span>{c}</span>
              </button>
            ))}
          </div>

          <motion.div layout className="grid">
            <AnimatePresence mode="popLayout">
              {list.map((c, i) => <CourseCard key={c.id} course={c} toast={toast} index={i} />)}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
        {list.length === 0 && <p className="empty">No courses here yet.</p>}
      </div>
    </section>
  )
}

/* ---------- How it works ---------- */
export function Steps({ copy, audience }) {
  return (
    <section id="how" className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head">
          <Reveal>
            <div className="eyebrow">How it works</div>
            <AnimatePresence mode="wait">
              <motion.h2 key={audience} className="h2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease }}>
                {copy.stepsTitle}
              </motion.h2>
            </AnimatePresence>
          </Reveal>
        </div>
        <div className="steps">
          {copy.steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1} className="step" whileHover={{ y: -4 }}>
              <div className="n">{s.n}</div>
              <AnimatePresence mode="wait">
                <motion.div key={audience + s.n} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </motion.div>
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Proof ---------- */
export function Proof({ copy, audience }) {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="stats">
          {copy.stats.map((s, i) => (
            <Reveal key={audience + i} delay={i * 0.1} className="stat">
              <div className="num"><Counter value={s.value} decimals={s.decimals} suffix={s.suffix} /></div>
              <p>{s.label}</p>
            </Reveal>
          ))}
        </div>
        <p className="footnote">Sample figures and quotes for layout only.</p>
        <div className="quotes">
          {copy.quotes.map((q, i) => (
            <Reveal key={audience + i} as="figure" className="quote" delay={i * 0.1}>
              <blockquote>“{q.q}”</blockquote>
              <figcaption><strong>{q.who}</strong> · {q.role}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Pricing ---------- */
export function Pricing({ copy, audience, setAudience, toast }) {
  return (
    <section id="pricing" className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head">
          <Reveal>
            <div className="eyebrow">Pricing</div>
            <h2 className="h2">{copy.pricingTitle}</h2>
            <p className="lead">{copy.pricingSub}</p>
          </Reveal>
        </div>
        <div className="plans">
          {copy.plans.map((p, i) => (
            <Reveal key={audience + p.name} delay={i * 0.08} className={`plan${p.featured ? ' featured' : ''}`} whileHover={{ y: -6 }}>
              <div className="name">{p.name}<span className="note">{p.note}</span></div>
              <div className="price">{p.price}<small>{p.unit}</small></div>
              <ul>
                {p.feats.map((f) => <li key={f}><Check size={15} />{f}</li>)}
              </ul>
              <Magnetic
                as="button"
                strength={0.12}
                className={`btn ${p.featured ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => (p.toTeams ? (setAudience('teams'), window.scrollTo({ top: 0, behavior: 'smooth' })) : toast(`${p.name}: ${p.cta}`))}
              >
                {p.cta}
              </Magnetic>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */
export function FAQ({ copy, audience }) {
  const [open, setOpen] = useState(0)
  useEffect(() => setOpen(0), [audience])
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal style={{ textAlign: 'center', marginBottom: 48 }}>
          <div className="eyebrow">FAQ</div>
          <h2 className="h2">Questions, answered</h2>
        </Reveal>
        <div className="faq">
          {copy.faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={audience + i} className={`faq-item${isOpen ? ' open' : ''}`}>
                <button className="faq-q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  {f.q}
                  <motion.span className="plus" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3, ease }}><Plus /></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- CTA ---------- */
export function CTA({ copy, audience, setAudience }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle') // idle | error | done
  useEffect(() => { setState('idle') }, [audience])
  const submit = (e) => {
    e.preventDefault()
    setState(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? 'done' : 'error')
  }
  const other = audience === 'teams' ? 'individuals' : 'teams'
  return (
    <section id="join" className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal className="cta">
          <div>
            <h2 className="h2">{copy.ctaTitle}</h2>
            <p>{copy.ctaSub}</p>
          </div>
          <div>
            <AnimatePresence mode="wait">
              {state === 'done' ? (
                <motion.div key="done" className="cta-done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }}>
                  <motion.span className="tick" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.1 }}><Check size={18} /></motion.span>
                  {copy.ctaDone}
                </motion.div>
              ) : (
                <motion.div key="form" exit={{ opacity: 0, y: -10 }}>
                  <motion.form
                    className={`cta-form${state === 'error' ? ' error' : ''}`}
                    onSubmit={submit}
                    noValidate
                    animate={state === 'error' ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <label htmlFor="email" className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{copy.ctaPlaceholder}</label>
                    <input id="email" type="email" placeholder={copy.ctaPlaceholder} value={email} onChange={(e) => { setEmail(e.target.value); if (state === 'error') setState('idle') }} autoComplete="email" />
                    <button type="submit" className="btn">{copy.ctaButton} <Arrow /></button>
                  </motion.form>
                  {state === 'error' && <p className="cta-error" role="alert">Please enter a valid email address.</p>}
                  <p className="cta-alt">{copy.switchHint} <button onClick={() => setAudience(other)}>{copy.switchCta}</button></p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Footer ---------- */
export function Footer() {
  const cols = {
    Learn: ['All courses', 'Career programs', 'Certificates', 'Membership'],
    Business: ['Team plans', 'Skills reports', 'Become an instructor', 'About us'],
    Support: ['Help centre', 'Contact us', 'Accessibility', 'Privacy'],
  }
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="logo">
            <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0A0A0B" /><path d="M10 22V10l12 12V10" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Novac
          </div>
          <div className="footer-cols">
            {Object.entries(cols).map(([h, items]) => (
              <div key={h}>
                <h4>{h}</h4>
                <ul>{items.map((i) => <li key={i}><a href={i === 'All courses' ? '/explore' : '#'}>{i}</a></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Novac Learning. All data shown is sample content.</span>
          <a href="#" className="link" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0 }) }}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}

/* ---------- Scroll progress ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
}
