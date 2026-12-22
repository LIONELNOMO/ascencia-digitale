import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion, ScrollTrigger } from '../lib/motion'
import { Mark } from './Brand'

function webglOk() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

// Le A en 3D : chargé seulement quand la section approche, jamais si l'utilisateur réduit les animations.
export default function Ascension3D({ className, triggerRef }) {
  const holder = useRef(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion() || !webglOk()) return
    let dispose
    let cancelled = false
    const st = ScrollTrigger.create({ trigger: triggerRef.current, start: 'top bottom', end: 'bottom top' })
    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting || dispose) return
        io.disconnect()
        const { mountAscension } = await import('../three/ascension.js')
        if (cancelled) return
        dispose = mountAscension(holder.current, { getProgress: () => st.progress })
        setLive(true)
      },
      { rootMargin: '400px' },
    )
    io.observe(holder.current)
    return () => {
      cancelled = true
      io.disconnect()
      st.kill()
      dispose?.()
    }
  }, [triggerRef])

  return (
    <div className={className} aria-hidden="true">
      <div ref={holder} className="absolute inset-0" />
      {!live && (
        <div className="absolute inset-0 grid place-items-center">
          <Mark tone="light" className="w-[45%] max-w-[22rem]" />
        </div>
      )}
    </div>
  )
}
