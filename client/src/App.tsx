import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import type { Content } from './lib/types'
import { FXProvider, scrollToId } from './lib/fx'
import Chrome from './components/Chrome'
import { About, Contact, Cover, Journey, Profile, Projects, Skills } from './sections/Chapters'
import CaseFile from './pages/CaseFile'

function Home({ data }: { data: Content }) {
  const { state } = useLocation()
  useEffect(() => {
    const to = (state as { to?: string } | null)?.to
    if (to) requestAnimationFrame(() => scrollToId(to))
  }, [state])
  return (
    <main>
      <Cover data={data} />
      <About data={data} />
      <Profile data={data} />
      <Skills data={data} />
      <Projects data={data} />
      <Journey data={data} />
      <Contact data={data} />
    </main>
  )
}

function Site() {
  const [data, setData] = useState<Content | null>(null)
  const [failed, setFailed] = useState(false)
  const load = useCallback(() => {
    setFailed(false)
    fetch('/api/content').then(r => { if (!r.ok) throw new Error(); return r.json() }).then(setData).catch(() => setFailed(true))
  }, [])
  useEffect(load, [load])

  if (failed) return <div className="state"><p>The portfolio content did not load. Check that the server is running.</p><button className="cta" onClick={load}>Try again</button></div>
  if (!data) return <div className="state" role="status">Loading</div>
  return (
    <>
      <Chrome data={data} />
      <Routes>
        <Route path="/projects/:slug" element={<CaseFile data={data} />} />
        <Route path="*" element={<Home data={data} />} />
      </Routes>
    </>
  )
}

export default function App() {
  return <FXProvider><Site /></FXProvider>
}
