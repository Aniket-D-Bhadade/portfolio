/* A chapter laid out as a manga page: header, panels that appear in reading order, page number. */
import type { ReactNode } from 'react'
import { motion, type Variants } from 'motion/react'
import { CHAPTERS } from '../lib/types'

const panel: Variants = {
  off: { opacity: 0, y: 28, clipPath: 'inset(0% 0% 100% 0%)' },
  on: { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] } },
}

// The parent stays still and visible, so it reliably triggers its children.
export function Panels({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={`panels ${className}`} initial="off" whileInView="on" viewport={{ once: true, amount: 0.05 }}
      variants={{ on: { transition: { staggerChildren: 0.13 } } }}>
      {children}
    </motion.div>
  )
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <motion.div className={`panel ${className}`} variants={panel}>{children}</motion.div>
}

export default function Page({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const n = CHAPTERS.findIndex(c => c.id === id) + 1
  return (
    <section id={id} tabIndex={-1} className="page" aria-label={title}>
      <header className="page-head"><h2>{title}</h2><span>Chapter {n - 1}</span></header>
      {children}
      <footer className="page-no">Page {n} of {CHAPTERS.length}</footer>
    </section>
  )
}
