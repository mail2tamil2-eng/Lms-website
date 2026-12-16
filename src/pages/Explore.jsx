import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'motion/react'
import { CATEGORIES, COURSES } from '../data/content.js'
import { CourseCard } from '../components/course.jsx'
import { ease } from '../components/ui.jsx'
import { navigate } from '../router.js'

const LEVELS = ['Any level', 'Beginner', 'Intermediate', 'All levels']
const SORTS = [
  ['relevance', 'Best match'],
  ['popular', 'Most popular'],
  ['rating', 'Highest rated'],
  ['short', 'Shortest first'],
]
const SUGGESTIONS = ['AI', 'Figma', 'Python', 'React', 'Leadership', 'Investing']

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

function score(c, terms) {
  if (!terms.length) return 1
  const title = norm(c.title)
  const rest = norm([c.instructor, c.cat, c.level, c.summary, ...c.skills].join(' '))
  let total = 0
  for (const t of terms) {
    if (title.includes(t)) total += title.startsWith(t) || title.includes(' ' + t) ? 3 : 2
    else if (rest.includes(t)) total += 1
    else return 0 // every word must match somewhere
  }
  return total
}

export default function Explore({ search, toast }) {
  const params = new URLSearchParams(search)
  const [q, setQ] = useState(params.get('q') || '')
  const [cat, setCat] = useState(CATEGORIES.includes(params.get('cat')) ? params.get('cat') : 'All')
  const [level, setLevel] = useState(LEVELS.includes(params.get('level')) ? params.get('level') : 'Any level')
  const [sort, setSort] = useState(params.get('sort') || 'relevance')
  const inputRef = useRef(null)

  const terms = useMemo(() => norm(q).split(/\s+/).filter(Boolean), [q])

  // Keep filters in the URL so results can be shared or bookmarked.
  useEffect(() => {
    const p = new URLSearchParams()
    if (q.trim()) p.set('q', q.trim())
    if (cat !== 'All') p.set('cat', cat)
    if (level !== 'Any level') p.set('level', level)
    if (sort !== 'relevance') p.set('sort', sort)
    const next = '/explore' + (p.toString() ? `?${p}` : '')
    if (next !== window.location.pathname + window.location.search) navigate(next, { replace: true })
  }, [q, cat, level, sort])

  // Press "/" anywhere to jump to search.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const matches = useMemo(
    () => COURSES.map((c) => ({ c, s: score(c, terms) })).filter((x) => x.s > 0 && (level === 'Any level' || x.c.level === level)),
    [terms, level]
  )
  const counts = useMemo(() => {
    const m = { All: matches.length }
    matches.forEach(({ c }) => { m[c.cat] = (m[c.cat] || 0) + 1 })
    return m
  }, [matches])

  const list = matches
    .filter(({ c }) => cat === 'All' || c.cat === cat)
    .sort((a, b) => {
      if (sort === 'rating') return b.c.rating - a.c.rating || b.c.reviews - a.c.reviews
      if (sort === 'short') return a.c.hours - b.c.hours
      if (sort === 'relevance' && terms.length) return b.s - a.s || b.c.reviews - a.c.reviews
      return b.c.reviews - a.c.reviews
    })
    .map((x) => x.c)

  const filtered = q || cat !== 'All' || level !== 'Any level'
  const reset = () => { setQ(''); setCat('All'); setLevel('Any level'); inputRef.current?.focus() }

  return (
    <section className="page">
      <div className="container">
        <motion.header className="page-head" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          <div className="eyebrow">Explore</div>
          <h1 className="page-title">Find your next course</h1>
          <p className="lead">{COURSES.length} courses across {CATEGORIES.length - 1} categories, from design and AI to finance and software.</p>
        </motion.header>

        <motion.div className="search" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.08 }}>
          <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <label htmlFor="course-search" className="sr-only">Search courses</label>
          <input
            id="course-search"
            ref={inputRef}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Escape') setQ('') }}
            placeholder="Search courses, skills or instructors"
            autoComplete="off"
            spellCheck="false"
          />
          <AnimatePresence initial={false} mode="wait">
            {q ? (
              <motion.button key="clear" className="search-clear" onClick={() => { setQ(''); inputRef.current?.focus() }} aria-label="Clear search"
                initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.15 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </motion.button>
            ) : (
              <motion.kbd key="kbd" className="search-kbd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} aria-hidden="true">/</motion.kbd>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="suggest" aria-label="Popular searches">
          <span>Popular:</span>
          {SUGGESTIONS.map((s, i) => (
            <motion.button key={s} className="chip" onClick={() => setQ(s)} aria-pressed={norm(q) === norm(s)}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease, delay: 0.15 + i * 0.03 }} whileTap={{ scale: 0.94 }}>
              {s}
            </motion.button>
          ))}
        </div>

        <div className="toolbar">
          <LayoutGroup id="explore-cat">
            <div className="filters" role="group" aria-label="Filter by category">
              {CATEGORIES.map((c) => (
                <button key={c} className="filter" aria-pressed={cat === c} onClick={() => setCat(c)} disabled={!counts[c] && cat !== c}>
                  {cat === c && <motion.span layoutId="explore-pill" className="pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <span>{c}</span>
                  <span className="count">{counts[c] || 0}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
          <div className="selects">
            <label className="select">
              <span className="sr-only">Level</span>
              <select value={level} onChange={(e) => setLevel(e.target.value)}>
                {LEVELS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </label>
            <label className="select">
              <span className="sr-only">Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
          </div>
        </div>

        <div className="result-bar">
          <p aria-live="polite">
            <strong>{list.length}</strong> {list.length === 1 ? 'course' : 'courses'}
            {q.trim() && <> for “{q.trim()}”</>}
          </p>
          <AnimatePresence>
            {filtered && (
              <motion.button className="link" onClick={reset} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }}>
                Clear all
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <motion.div layout className="grid">
          <AnimatePresence mode="popLayout">
            {list.map((c, i) => <CourseCard key={c.id} course={c} toast={toast} terms={terms} index={i} />)}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {list.length === 0 && (
            <motion.div className="empty-state" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
              <div className="empty-icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5M8.5 11h5" /></svg>
              </div>
              <h2>No courses match{q.trim() ? ` “${q.trim()}”` : ' these filters'}</h2>
              <p>Try a shorter word, another category or any level.</p>
              <button className="btn btn-ghost" onClick={reset}>Clear search and filters</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
