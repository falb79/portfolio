import { useEffect, useRef } from 'react'

/* =========================
   LOGO MORPH
   The big F + L logo turns a little counter-clockwise,
   then each letter reshapes into a code bracket  < >
   and the whole thing goes back again, forever.
   Pure SVG + JavaScript (no video, no images).
========================= */

const N = 160 // points per shape

const F = [[0, 0], [78.7, 0], [62.9, 19], [20.2, 19], [20.2, 40], [60.2, 40], [60.2, 62.4], [32.6, 62.4], [0, 93.3]]
const L = [[100, 1.7], [100, 100], [16.9, 100], [38.9, 79.8], [79.8, 79.8], [79.8, 21.9]]

// Bracket "<" (or ">" when mirrored) with the same stroke weight as the logo
function chevron(x0, w, h, t, mirror) {
  const len = Math.hypot(w, h)
  const nx = (h / len) * t
  const ny = (w / len) * t
  let p = [
    [x0 + w, 50 - h], [x0 + w + nx, 50 - h + ny], [x0 + (t * len) / h, 50],
    [x0 + w + nx, 50 + h - ny], [x0 + w, 50 + h], [x0, 50],
  ]
  if (mirror) p = p.map(([x, y]) => [100 - x, y])
  return p
}

const area = (p) => p.reduce((s, [x, y], i) => {
  const [a, b] = p[(i + 1) % p.length]
  return s + x * b - a * y
}, 0)

// Spread N points along the outline, keeping every corner so both ends stay sharp
function resample(poly) {
  if (area(poly) < 0) poly = poly.slice().reverse()
  const edges = poly.map((a, i) => [a, poly[(i + 1) % poly.length]])
  const lens = edges.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]))
  const per = lens.reduce((s, x) => s + x, 0)
  const counts = lens.map((l) => Math.max(1, Math.round((N * l) / per)))
  let diff = N - counts.reduce((s, x) => s + x, 0)
  while (diff !== 0) {
    const i = counts.indexOf(Math.max(...counts))
    counts[i] += Math.sign(diff)
    diff -= Math.sign(diff)
  }
  const out = []
  edges.forEach(([a, b], i) => {
    for (let k = 0; k < counts[i]; k++) {
      const u = k / counts[i]
      out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u])
    }
  })
  return out
}

// Pick the starting point of B so every point travels the shortest way
function align(A, B) {
  let best = 0
  let bestD = Infinity
  for (let k = 0; k < N; k++) {
    let d = 0
    for (let i = 0; i < N; i++) {
      const b = B[(i + k) % N]
      d += (A[i][0] - b[0]) ** 2 + (A[i][1] - b[1]) ** 2
    }
    if (d < bestD) { bestD = d; best = k }
  }
  return A.map((_, i) => B[(i + best) % N])
}

const ROT = -Math.PI / 4 // counter-clockwise turn
const SC = 0.86 // logo shrinks a little while turning

function turn(P, ang, sc) {
  const c = Math.cos(ang)
  const s = Math.sin(ang)
  return P.map(([x, y]) => {
    const dx = (x - 50) * sc
    const dy = (y - 50) * sc
    return [50 + dx * c - dy * s, 50 + dx * s + dy * c]
  })
}

const fA = resample(F)
const lA = resample(L)
const fB = align(turn(fA, ROT, SC), resample(chevron(-2, 31, 41, 18, false)))
const lB = align(turn(lA, ROT, SC), resample(chevron(-2, 31, 41, 18, true)))

const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const soft = (x) => 0.5 - 0.5 * Math.cos(Math.PI * x)
const clamp = (x) => Math.min(1, Math.max(0, x))

// Timeline in seconds: hold logo, turn, reshape, hold brackets, then all the way back
const HOLD_A = 2.2
const TURN = 1.0
const MORPH = 1.5
const HOLD_B = 1.8
const LAP = 0.35
const GO = TURN + MORPH - LAP
const CYCLE = HOLD_A + GO + HOLD_B + GO

function progress(t) {
  t = ((t % CYCLE) + CYCLE) % CYCLE
  let u
  if (t < HOLD_A) return [0, 0]
  t -= HOLD_A
  if (t < GO) u = t
  else {
    t -= GO
    if (t < HOLD_B) return [1, 1]
    t -= HOLD_B
    u = GO - t
  }
  return [soft(clamp(u / TURN)), ease(clamp((u - TURN + LAP) / MORPH))]
}

function shape(A, B, [r, m], off) {
  const R = turn(A, ROT * r, 1 - (1 - SC) * r)
  const c = Math.cos(ROT * r)
  const s = Math.sin(ROT * r)
  const ox = off[0] * c - off[1] * s
  const oy = off[0] * s + off[1] * c
  const k = 1 - m * 0.3
  return 'M' + R.map((p, i) => {
    const x = p[0] + (B[i][0] - p[0]) * m
    const y = p[1] + (B[i][1] - p[1]) * m
    return (x + ox * k).toFixed(2) + ',' + (y + oy * k).toFixed(2)
  }).join('L') + 'Z'
}

function LogoMorph() {
  const boxRef = useRef(null)
  const fRef = useRef(null)
  const lRef = useRef(null)
  const g1Ref = useRef(null)
  const g2Ref = useRef(null)

  useEffect(() => {
    const render = (t) => {
      // the two letters move a beat apart; the faint outline trails behind like an echo
      fRef.current?.setAttribute('d', shape(fA, fB, progress(t), [-4, -4]))
      lRef.current?.setAttribute('d', shape(lA, lB, progress(t - 0.1), [4, 4]))
      g1Ref.current?.setAttribute('d', shape(fA, fB, progress(t - 0.3), [0, 0]))
      g2Ref.current?.setAttribute('d', shape(lA, lB, progress(t - 0.4), [0, 0]))
    }

    render(0)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return undefined

    let frame
    let start = null
    const tick = (now) => {
      if (start === null) start = now
      render((now - start) / 1000)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  // Mouse: the logo tilts a little toward the cursor (3D feel),
  // and its outlines light up as the cursor gets close. Desktop only.
  useEffect(() => {
    const box = boxRef.current
    if (!box) return undefined
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduce) return undefined

    const MAX_TILT = 14 // degrees
    let rx = 0, ry = 0, near = 0
    let trx = 0, tTry = 0, tNear = 0
    let frame = null

    const tick = () => {
      rx += (trx - rx) * 0.08
      ry += (tTry - ry) * 0.08
      near += (tNear - near) * 0.1
      box.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
      box.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
      box.style.setProperty('--near', near.toFixed(3))
      const busy = Math.abs(trx - rx) + Math.abs(tTry - ry) + Math.abs(tNear - near) > 0.01
      frame = busy ? requestAnimationFrame(tick) : null
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick) }

    const move = (e) => {
      const r = box.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = (e.clientX - cx) / (window.innerWidth / 2)
      const dy = (e.clientY - cy) / (window.innerHeight / 2)
      tTry = Math.max(-1, Math.min(1, dx)) * MAX_TILT
      trx = -Math.max(-1, Math.min(1, dy)) * MAX_TILT
      // 1 when the cursor is on the logo, fading to 0 about half a logo away
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy)
      tNear = Math.max(0, Math.min(1, 1 - (dist - r.width * 0.35) / (r.width * 0.6)))
      wake()
    }
    const leave = () => { trx = 0; tTry = 0; tNear = 0; wake() }

    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="hero-mark" ref={boxRef} aria-hidden="true">
      <svg viewBox="-10 -10 120 120">
        <g className="hero-mark-ghost">
          <path ref={g1Ref} />
          <path ref={g2Ref} />
        </g>
        <path ref={fRef} className="hero-mark-f" pathLength="1" />
        <path ref={lRef} className="hero-mark-l" pathLength="1" />
      </svg>
    </div>
  )
}

export default LogoMorph
