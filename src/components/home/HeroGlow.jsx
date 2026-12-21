import { useEffect, useRef } from 'react'

/* =========================
   HERO GLOW
   A soft purple light that drifts after the mouse on desktop.
   It follows slowly (eases toward the cursor) so it feels calm.
   Off on touch screens and for people who prefer less motion.
========================= */

function HeroGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const glow = ref.current
    const hero = glow?.parentElement
    if (!glow || !hero) return undefined

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduce) return undefined

    let x = hero.clientWidth * 0.7
    let y = hero.clientHeight * 0.35
    let tx = x
    let ty = y
    let frame = null

    const tick = () => {
      x += (tx - x) * 0.06
      y += (ty - y) * 0.06
      glow.style.transform = `translate(${x}px, ${y}px)`
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : null
    }

    const move = (e) => {
      const r = hero.getBoundingClientRect()
      tx = e.clientX - r.left
      ty = e.clientY - r.top
      glow.classList.add('on')
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const leave = () => glow.classList.remove('on')

    glow.style.transform = `translate(${x}px, ${y}px)`
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', leave)
    return () => {
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={ref} className="hero-glow" aria-hidden="true" />
}

export default HeroGlow
