import { useMemo } from 'react'

/* =========================
   HERO STARS
   Tiny dots in the dark top of the hero, like a night sky
   fading into dawn. A few twinkle slowly; once in a while
   a small shooting star crosses the top.
========================= */

const COUNT = 70

// small fixed random generator, so the stars sit in the same place every visit
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function HeroStars() {
  const stars = useMemo(() => {
    const rand = seeded(7)
    return Array.from({ length: COUNT }, (_, i) => {
      const y = Math.pow(rand(), 1.6) * 70 // more stars near the top
      return {
        left: rand() * 100,
        top: y,
        size: rand() < 0.85 ? 1.5 : 2.5,
        opacity: 0.35 + rand() * 0.5,
        twinkle: i % 4 === 0,
        delay: rand() * 6,
        duration: 3 + rand() * 4,
      }
    })
  }, [])

  return (
    <div className="hero-stars" aria-hidden="true">
      {stars.map((s, i) => (
        <span
          key={i}
          className={s.twinkle ? 'star twinkle' : 'star'}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
      <span className="shooting-star" />
    </div>
  )
}

export default HeroStars
