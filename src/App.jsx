import { useState } from 'react'
import { COPY } from './data/content.js'
import { useToast } from './components/ui.jsx'
import { Nav, Hero, Marquee, Catalog, Steps, Proof, Pricing, FAQ, CTA, Footer, ScrollProgress } from './components/sections.jsx'

export default function App() {
  // The site opens for companies (B2B); visitors can switch to the individual (B2C) view.
  const [audience, setAudienceState] = useState('teams')
  const [toast, toastNode] = useToast()
  const copy = COPY[audience]

  const setAudience = (next) => {
    if (next === audience) return
    setAudienceState(next)
    toast(next === 'teams' ? 'Showing Novac for teams' : 'Showing plans for individuals')
  }

  return (
    <>
      <ScrollProgress />
      <Nav audience={audience} setAudience={setAudience} />
      <main>
        <Hero copy={copy} audience={audience} setAudience={setAudience} />
        <Marquee />
        <Catalog toast={toast} />
        <Steps copy={copy} audience={audience} />
        <Proof copy={copy} audience={audience} />
        <Pricing copy={copy} audience={audience} setAudience={setAudience} toast={toast} />
        <FAQ copy={copy} audience={audience} />
        <CTA copy={copy} audience={audience} setAudience={setAudience} />
      </main>
      <Footer />
      {toastNode}
    </>
  )
}
