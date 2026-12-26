/* Header, contents menu, reading progress and arrow-key page turning. */
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, useScroll } from 'motion/react'
import { CHAPTERS, type Content } from '../lib/types'
import { scrollToId, useFX } from '../lib/fx'

export function useGo() {
  const { turn } = useFX()
  const nav = useNavigate()
  const { pathname } = useLocation()
  return (id: string) => {
    const c = CHAPTERS.find(x => x.id === id)!
    turn(c.title, () => {
      if (pathname !== '/') nav('/', { state: { to: id } })
      else scrollToId(id)
    })
  }
}

export default function Chrome({ data }: { data: Content }) {
  const go = useGo()
  const { calm, toggleCalm } = useFX()
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()
  const [active, setActive] = useState('cover')

  useEffect(() => {
    const io = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    CHAPTERS.forEach(c => { const el = document.getElementById(c.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [pathname])

  useEffect(() => {
    if (pathname !== '/') return
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if ((e.target as HTMLElement).closest('input, textarea, select')) return
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      const next = CHAPTERS[CHAPTERS.findIndex(c => c.id === active) + step]
      if (step && next) go(next.id)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  return (
    <header className="top">
      <button className="mark" onClick={() => go('cover')}>{data.profile.name}</button>
      <nav aria-label="Chapters">
        {CHAPTERS.slice(1).map(c => (
          <button key={c.id} onClick={() => go(c.id)} aria-current={pathname === '/' && active === c.id ? 'true' : undefined}>{c.title}</button>
        ))}
      </nav>
      <div className="tools">
        {data.profile.resume && <a href={data.profile.resume} target="_blank" rel="noreferrer">Resume</a>}
        <button className="calm-btn" onClick={toggleCalm} aria-pressed={calm}>Reduce motion</button>
      </div>
      <motion.div className="meter" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
