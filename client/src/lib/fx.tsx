/* Shared effects: the reduce-motion preference and the page-turn transition. */
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { MotionConfig, motion } from 'motion/react'

type Turn = { label: string; phase: 'cover' | 'turn' }
type FX = { calm: boolean; toggleCalm: () => void; turn: (label: string, swap: () => void) => void }
const Ctx = createContext<FX>(null!)
export const useFX = () => useContext(Ctx)

export function FXProvider({ children }: { children: ReactNode }) {
  const [calm, setCalm] = useState(() => {
    try {
      const saved = localStorage.getItem('calm')
      if (saved !== null) return saved === '1'
    } catch { /* storage blocked */ }
    return matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [sheet, setSheet] = useState<Turn | null>(null)
  const swapRef = useRef<() => void>(() => {})

  useEffect(() => { document.documentElement.classList.toggle('calm', calm) }, [calm])

  const toggleCalm = useCallback(() => setCalm(c => {
    try { localStorage.setItem('calm', c ? '0' : '1') } catch { /* ignore */ }
    return !c
  }), [])

  const busy = useRef(false)
  const turn = useCallback((label: string, swap: () => void) => {
    if (calm) return swap()
    if (busy.current) return
    busy.current = true
    swapRef.current = swap
    setSheet({ label, phase: 'cover' })
  }, [calm])

  // The sheet slides over the page, the content changes underneath, then the sheet turns away.
  const step = () => {
    if (sheet?.phase === 'cover') {
      swapRef.current()
      setSheet({ ...sheet, phase: 'turn' })
    } else {
      busy.current = false
      setSheet(null)
    }
  }

  return (
    <Ctx.Provider value={{ calm, toggleCalm, turn }}>
      <MotionConfig reducedMotion={calm ? 'always' : 'never'}>
        {children}
        {sheet && (
          <div className="turner" aria-hidden>
            <motion.div className="sheet" initial={{ x: '105%', rotateY: 0 }}
              animate={sheet.phase === 'cover' ? { x: '0%', rotateY: 0 } : { x: '0%', rotateY: -105 }}
              transition={{ duration: sheet.phase === 'cover' ? 0.38 : 0.6, ease: [0.6, 0, 0.3, 1] }}
              onAnimationComplete={step}>
              <span>{sheet.label}</span>
            </motion.div>
          </div>
        )}
      </MotionConfig>
    </Ctx.Provider>
  )
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (document.querySelector<HTMLElement>(".top")?.offsetHeight ?? 60) - 8, behavior: 'instant' })
  el.focus({ preventScroll: true })
}
