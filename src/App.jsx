import { useEffect, useLayoutEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { COPY, COURSES } from './data/content.js'
import { useToast, ease } from './components/ui.jsx'
import { Nav, Hero, Marquee, Categories, Catalog, Steps, Proof, Pricing, FAQ, CTA, Footer, ScrollProgress } from './components/sections.jsx'
import Explore from './pages/Explore.jsx'
import Course from './pages/Course.jsx'
import { Login, Signup } from './pages/Auth.jsx'
import { useLocation, match } from './router.js'

export default function App() {
  // The site opens for companies (B2B); visitors can switch to the individual (B2C) view.
  const [audience, setAudienceState] = useState('teams')
  const [toast, toastNode] = useToast()
  const { path, search, hash } = useLocation()
  const route = match(path)
  const copy = COPY[audience]

  const setAudience = (next, { quiet = false } = {}) => {
    if (next === audience) return
    setAudienceState(next)
    if (!quiet) toast(next === 'teams' ? 'Showing Novac for teams' : 'Showing plans for individuals')
  }

  // New page: jump to the top, or to the #section the link points at.
  useLayoutEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 260)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const course = route.page === 'course' && COURSES.find((c) => c.slug === route.slug)
    document.title =
      route.page === 'login' ? 'Log in · Novac Learning'
        : route.page === 'signup' ? 'Sign up · Novac Learning'
        : route.page === 'explore' ? 'Explore courses · Novac Learning'
        : course ? `${course.title} · Novac Learning`
          : 'Novac Learning'
  }, [path]) // eslint-disable-line react-hooks/exhaustive-deps

  let page
  if (route.page === 'explore') page = <Explore search={search} toast={toast} />
  else if (route.page === 'course') page = <Course slug={route.slug} audience={audience} toast={toast} />
  else page = (
    <>
      <Hero copy={copy} audience={audience} setAudience={setAudience} />
      <Marquee />
      <Categories />
      <Catalog toast={toast} />
      <Steps copy={copy} audience={audience} />
      <Proof copy={copy} audience={audience} />
      <Pricing copy={copy} audience={audience} setAudience={setAudience} toast={toast} />
      <FAQ copy={copy} audience={audience} />
      <CTA copy={copy} audience={audience} setAudience={setAudience} />
    </>
  )

  // Log in and sign up use their own focused layout, without the site nav and footer.
  if (route.page === 'login' || route.page === 'signup') {
    const Page = route.page === 'login' ? Login : Signup
    return (
      <>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={route.page} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.3 } }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
            <Page search={search} audience={audience} setAudience={setAudience} toast={toast} />
          </motion.div>
        </AnimatePresence>
        {toastNode}
      </>
    )
  }

  return (
    <>
      <ScrollProgress />
      <Nav audience={audience} setAudience={setAudience} page={route.page} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={route.page === 'course' ? path : route.page}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          {page}
        </motion.main>
      </AnimatePresence>
      <Footer />
      {toastNode}
    </>
  )
}
