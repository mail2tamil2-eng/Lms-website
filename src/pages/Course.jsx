import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { COURSES, INSTRUCTORS, curriculum } from '../data/content.js'
import { CourseCard, SaveButton } from '../components/course.jsx'
import { Arrow, Check, Play, Plus, Star, Reveal, Magnetic, ease } from '../components/ui.jsx'
import { navigate } from '../router.js'

const fmt = (n) => n.toLocaleString('en-US')

export default function Course({ slug, audience, toast }) {
  const course = COURSES.find((c) => c.slug === slug)
  if (!course) return <NotFound />

  const modules = curriculum(course)
  const lessons = modules.reduce((n, m) => n + m.lessons.length, 0)
  const related = [
    ...COURSES.filter((c) => c.cat === course.cat && c.id !== course.id),
    ...COURSES.filter((c) => c.cat !== course.cat),
  ].slice(0, 4)
  const enroll = () => navigate(`/signup?next=${encodeURIComponent(`/courses/${course.slug}`)}`)
  const preview = () => toast(`Opening free preview of “${course.title}”`)

  return (
    <article className="page course-page" key={course.id}>
      <div className="container">
        <motion.nav className="crumbs" aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <a href="/explore">Explore</a>
          <span aria-hidden="true">/</span>
          <a href={`/explore?cat=${encodeURIComponent(course.cat)}`}>{course.cat}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{course.title}</span>
        </motion.nav>

        <div className="course-grid">
          <div className="course-main">
            <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
              {course.tag && <span className="badge">{course.tag}</span>}
              <h1 className="course-title">{course.title}</h1>
              <p className="lead">{course.summary}</p>
              <ul className="course-facts">
                <li className="rating"><Star /> <strong>{course.rating}</strong> <span>({fmt(course.reviews)} reviews)</span></li>
                <li>{course.level}</li>
                <li>{course.hours} hours</li>
                <li>{lessons} lessons</li>
              </ul>
              <p className="by">Taught by <a href={`/explore?q=${encodeURIComponent(course.instructor)}`} className="link">{course.instructor}</a></p>
            </motion.header>

            <motion.div className="course-media" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease, delay: 0.1 }}>
              <motion.img src={course.img} alt={course.alt} initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease }} />
              <motion.button className="play" onClick={preview} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} aria-label={`Play free preview of ${course.title}`}>
                <span className="play-ring" aria-hidden="true" />
                <Play />
              </motion.button>
              <span className="media-note">Free preview · 4 min</span>
            </motion.div>

            <Reveal as="section" className="block">
              <h2 className="h3">What you will learn</h2>
              <ul className="learn">
                {course.skills.map((s, i) => (
                  <motion.li key={s} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, ease, delay: i * 0.06 }}>
                    <span className="tick"><Check size={14} /></span>{s}
                  </motion.li>
                ))}
                <motion.li initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, ease, delay: course.skills.length * 0.06 }}>
                  <span className="tick"><Check size={14} /></span>A finished project for your portfolio
                </motion.li>
              </ul>
            </Reveal>

            <Reveal as="section" className="block">
              <Curriculum modules={modules} lessons={lessons} hours={course.hours} onPreview={preview} />
            </Reveal>

            <Reveal as="section" className="block">
              <h2 className="h3">Your instructor</h2>
              <div className="instructor">
                <div className="avatar" aria-hidden="true">{course.instructor.split(' ').map((w) => w[0]).join('')}</div>
                <div>
                  <strong>{course.instructor}</strong>
                  <p>{INSTRUCTORS[course.instructor]}</p>
                  <a className="link" href={`/explore?q=${encodeURIComponent(course.instructor)}`}>
                    See all {COURSES.filter((c) => c.instructor === course.instructor).length} courses by {course.instructor.split(' ')[0]} →
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <motion.aside className="buy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.15 }}>
            <div className="buy-card">
              <div className="price">
                <strong>[PRICE]</strong>
                <span>or included in Plus and team plans</span>
              </div>
              <Magnetic as="button" className="btn btn-primary btn-block" onClick={enroll} strength={0.12}>Enroll now <Arrow /></Magnetic>
              <div className="buy-row">
                <button className="btn btn-ghost" onClick={preview}><Play /> Preview free</button>
                <SaveButton course={course} toast={toast} className="btn btn-ghost save-wide" label />
              </div>
              <ul className="includes">
                <li><Check size={14} /> {course.hours} hours of video and labs</li>
                <li><Check size={14} /> {lessons} lessons, learn at your own pace</li>
                <li><Check size={14} /> Mentor review of your final project</li>
                <li><Check size={14} /> Certificate when you finish</li>
              </ul>
              {audience === 'teams' && (
                <p className="buy-team">Buying for a team? <a href="/#join" className="link">Book a demo</a></p>
              )}
            </div>
          </motion.aside>
        </div>

        <section className="block related">
          <div className="section-head">
            <Reveal><h2 className="h3">You might also like</h2></Reveal>
            <Reveal delay={0.05}><a className="link" href={`/explore?cat=${encodeURIComponent(course.cat)}`}>More in {course.cat} →</a></Reveal>
          </div>
          <div className="grid">
            {related.map((c, i) => <CourseCard key={c.id} course={c} toast={toast} index={i} layout={false} />)}
          </div>
        </section>
      </div>

      {/* Small screens: price and enroll stay in reach */}
      <motion.div className="mobile-buy" initial={{ y: 100 }} animate={{ y: 0 }} transition={{ duration: 0.5, ease, delay: 0.4 }}>
        <div><strong>[PRICE]</strong><span>{course.hours}h · {course.level}</span></div>
        <button className="btn btn-primary" onClick={enroll}>Enroll now</button>
      </motion.div>
    </article>
  )
}

function Curriculum({ modules, lessons, hours, onPreview }) {
  const [open, setOpen] = useState(() => new Set([0]))
  const all = open.size === modules.length
  const toggle = (i) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n })
  return (
    <>
      <div className="curr-head">
        <div>
          <h2 className="h3">Curriculum</h2>
          <p className="muted">{modules.length} modules · {lessons} lessons · {hours} hours</p>
        </div>
        <button className="link" onClick={() => setOpen(all ? new Set() : new Set(modules.map((_, i) => i)))}>
          {all ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <div className="modules">
        {modules.map((m, i) => {
          const isOpen = open.has(i)
          return (
            <div className={`module${isOpen ? ' open' : ''}`} key={m.title}>
              <button className="module-btn" aria-expanded={isOpen} onClick={() => toggle(i)}>
                <span className="module-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="module-title">{m.title}</span>
                <span className="module-count">{m.lessons.length} lessons</span>
                <motion.span className="module-icon" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ type: 'spring', stiffness: 400, damping: 26 }}><Plus /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.ul className="lessons" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
                    {m.lessons.map((l, j) => (
                      <li key={l}>
                        <span className="lesson-dot" aria-hidden="true"><Play /></span>
                        <span className="lesson-title">{l}</span>
                        {i === 0 && j === 0 ? (
                          <button className="lesson-free" onClick={onPreview}>Preview</button>
                        ) : (
                          <span className="lesson-time">{6 + ((i * 7 + j * 5) % 14)} min</span>
                        )}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </>
  )
}

function NotFound() {
  return (
    <section className="page">
      <div className="container empty-state">
        <h1 className="page-title">We could not find that course</h1>
        <p>It may have moved or been renamed.</p>
        <a href="/explore" className="btn btn-primary">Explore all courses <Arrow /></a>
      </div>
    </section>
  )
}
