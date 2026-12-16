import { useSyncExternalStore } from 'react'
import { motion } from 'motion/react'
import { Heart, Play, Star, ease } from './ui.jsx'

/* ---------- Saved courses: shared across pages, kept in localStorage ---------- */
const KEY = 'novac-saved'
let saved = new Set()
try { saved = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')) } catch { /* private mode */ }
const subs = new Set()
const emit = () => subs.forEach((f) => f())

export function useSaved() {
  const snap = useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => saved)
  const toggle = (id) => {
    const next = new Set(saved)
    const was = next.has(id)
    was ? next.delete(id) : next.add(id)
    saved = next
    try { localStorage.setItem(KEY, JSON.stringify([...next])) } catch { /* ignore */ }
    emit()
    return !was
  }
  return [snap, toggle]
}

/* ---------- Highlight search terms inside text ---------- */
export function Highlight({ text, terms }) {
  if (!terms?.length) return text
  const esc = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const parts = text.split(new RegExp(`(${esc.join('|')})`, 'gi'))
  return parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p))
}

/* ---------- Save button with heart pop ---------- */
export function SaveButton({ course, toast, className = 'save', label = false }) {
  const [set, toggle] = useSaved()
  const on = set.has(course.id)
  return (
    <motion.button
      className={className}
      onClick={() => toast?.(toggle(course.id) ? 'Saved for later' : 'Removed from saved')}
      aria-pressed={on}
      aria-label={label ? undefined : on ? `Remove ${course.title} from saved` : `Save ${course.title}`}
      whileTap={{ scale: 0.85 }}
    >
      <motion.span key={String(on)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 14 }} style={{ display: 'grid' }}>
        <Heart filled={on} />
      </motion.span>
      {label && <span>{on ? 'Saved' : 'Save'}</span>}
    </motion.button>
  )
}

/* ---------- Course card (home catalog, explore, related) ---------- */
export function CourseCard({ course: c, toast, terms, index = 0, ...motionProps }) {
  const href = `/courses/${c.slug}`
  return (
    <motion.article
      layout
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: Math.min(index, 8) * 0.04 } }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      {...motionProps}
    >
      <div className="card-media">
        <a href={href} className="card-cover" tabIndex={-1} aria-hidden="true">
          <img src={c.img} alt="" loading="lazy" />
        </a>
        {c.tag && <span className="card-tag">{c.tag}</span>}
        <SaveButton course={c} toast={toast} />
        <button className="card-preview" onClick={() => toast?.(`Opening free preview of “${c.title}”`)}>
          <Play /> Preview free
        </button>
      </div>
      <div className="card-body">
        <h3 className="card-title"><a href={href}><Highlight text={c.title} terms={terms} /></a></h3>
        <div className="card-meta">
          <span><Highlight text={c.instructor} terms={terms} /> · {c.level} · {c.hours}h</span>
          <span className="rating"><Star />{c.rating}</span>
        </div>
      </div>
    </motion.article>
  )
}
