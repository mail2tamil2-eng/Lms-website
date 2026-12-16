import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, useMotionValue, useSpring, animate } from 'motion/react'

export const ease = [0.2, 0.8, 0.2, 1]

/* Icons — simple stroke icons, decorative unless labelled by their button */
export const Arrow = ({ size = 16 }) => (
  <svg className="arrow" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)
export const Check = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l5 5L20 7" />
  </svg>
)
export const Star = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#d97706" aria-hidden="true">
    <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
  </svg>
)
export const Play = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
)
export const Plus = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
)
export const Heart = ({ filled }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? '#e11d48' : 'none'} stroke={filled ? '#e11d48' : 'currentColor'} strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
)

/* Fades and lifts children into view once, when scrolled to */
export function Reveal({ children, delay = 0, y = 24, as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* A button or link that leans toward the pointer */
export function Magnetic({ as = 'a', strength = 0.25, className, children, ...rest }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 300, damping: 20 })
  const sy = useSpring(y, { stiffness: 300, damping: 20 })
  const Tag = motion[as]
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  const reset = () => { x.set(0); y.set(0) }
  return (
    <Tag
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      whileTap={{ scale: 0.96 }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* Counts up from 0 when it scrolls into view */
export function Counter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, { duration: 1.6, ease, onUpdate: (v) => setShown(v) })
    return () => controls.stop()
  }, [inView, value])
  return <span ref={ref}>{shown.toFixed(decimals)}{suffix}</span>
}

/* A short confirmation message at the bottom of the screen */
export function useToast() {
  const [msg, setMsg] = useState(null)
  const timer = useRef()
  const show = (text) => {
    clearTimeout(timer.current)
    setMsg({ text, id: Date.now() })
    timer.current = setTimeout(() => setMsg(null), 2400)
  }
  const node = (
    <AnimatePresence>
      {msg && (
        <motion.div
          key={msg.id}
          className="toast"
          role="status"
          initial={{ opacity: 0, y: 16, x: '-50%', scale: 0.96 }}
          animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
          exit={{ opacity: 0, y: 8, x: '-50%', scale: 0.98 }}
          transition={{ duration: 0.3, ease }}
        >
          <Check size={14} />
          {msg.text}
        </motion.div>
      )}
    </AnimatePresence>
  )
  return [show, node]
}

/* Category icons (24px stroke) */
const CAT_PATHS = {
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M9 7v13M15 7v13" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9.5" y="9.5" width="5" height="5" rx="1" /><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" /></>,
  sparkle: <><path d="M10 3.5l1.6 4.4a2 2 0 0 0 1.2 1.2l4.4 1.6-4.4 1.6a2 2 0 0 0-1.2 1.2L10 17.9l-1.6-4.4a2 2 0 0 0-1.2-1.2L2.8 10.7l4.4-1.6a2 2 0 0 0 1.2-1.2z" /><path d="M18 3v4M16 5h4M18.5 16v3M17 17.5h3" /></>,
  pen: <><path d="M12 19l7-7 2 2-7 7z" /><path d="M18 13l-1.5-7.5L4 3l2.5 12.5L13 17z" /><path d="M4 3l7.6 7.6" /><circle cx="11" cy="11" r="1.6" /></>,
  megaphone: <><path d="M3 10v4a1 1 0 0 0 1 1h3l5 4V5L7 9H4a1 1 0 0 0-1 1z" /><path d="M16 8.5a5 5 0 0 1 0 7M7 15l1.5 5" /></>,
  bank: <><path d="M3 9.5L12 4l9 5.5M4 20h16M5 10v8M9.5 10v8M14.5 10v8M19 10v8" /></>,
  camera: <><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="13" r="3.5" /></>,
  sprout: <><path d="M12 21v-9M12 12c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2.5-5-6-5 0 3 2.5 5 6 5z" /></>,
  chart: <><path d="M4 4v16h16M8 16v-4M12 16V8M16 16v-6" /></>,
  cube: <><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5" /></>,
  code: <><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></>,
}
export const CatIcon = ({ name, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {CAT_PATHS[name]}
  </svg>
)
