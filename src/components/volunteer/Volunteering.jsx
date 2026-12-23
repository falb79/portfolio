import "./Volunteering.css";

import { useCallback, useEffect, useRef, useState } from "react";
import gdgLogo from "../../assets/uj_logo.jpg";
import riotLogo from "../../assets/riot.webp";
import smailLogo from "../../assets/Smail_logo.png";
import fakhrLogo from "../../assets/fakhr.jpg";
import shatibiLogo from "../../assets/shatibi.jpg";
import { useLanguage } from "../../i18n/LanguageContext";

const volunteering = [
  { id: 1, logo: smailLogo, link: "https://smail.org.sa/" },
  { id: 2, logo: gdgLogo },
  { id: 3, logo: fakhrLogo },
  { id: 4, logo: riotLogo },
  { id: 5, logo: shatibiLogo },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Arrow icon: points to the "next" side, flipped in Arabic by CSS */
const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M9 5l7 7-7 7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function Volunteering() {
  const { t } = useLanguage();
  const v = t.volunteering;

  const trackRef = useRef(null);
  const [stops, setStops] = useState([0]);
  const [active, setActive] = useState(0);

  /* Each dot = one place the row can stop at.
     Cards near the end that can't line up with the start share the last stop. */
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const style = getComputedStyle(track);
    const rtl = style.direction === "rtl";
    /* cards snap in line with the heading, not with the screen edge */
    track.style.scrollPaddingInline = style.paddingLeft;
    const max = track.scrollWidth - track.clientWidth;
    const current = Math.abs(track.scrollLeft);
    const tRect = track.getBoundingClientRect();
    const cards = [...track.children];
    if (!cards.length) return;
    const edge = (card) => {
      const r = card.getBoundingClientRect();
      return rtl ? tRect.right - r.right : r.left - tRect.left;
    };
    /* distance of each card from the first one = where the row stops for it */
    const first = edge(cards[0]) + current;

    const positions = [];
    cards.forEach((card) => {
      const pos = Math.min(Math.max(edge(card) + current - first, 0), max);
      if (!positions.length || pos - positions[positions.length - 1] > 4) {
        positions.push(pos);
      }
    });

    setStops(positions.length ? positions : [0]);

    let best = 0;
    positions.forEach((p, i) => {
      if (Math.abs(p - current) < Math.abs(positions[best] - current)) best = i;
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [measure]);

  /* Language switch flips direction: start again from the first card */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0, behavior: "instant" });
    measure();
  }, [t, measure]);

  const goTo = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const i = Math.max(0, Math.min(index, stops.length - 1));
    const rtl = getComputedStyle(track).direction === "rtl";
    track.scrollTo({
      left: rtl ? -stops[i] : stops[i],
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  };

  const atStart = active === 0;
  const atEnd = active === stops.length - 1;

  return (
    <section className="volunteering-section" id="volunteering">
      <div className="volunteering-container">

        <div className="volunteering-heading">
          <div className="volunteering-heading-text">
            <span className="section-label">{v.label}</span>

            <h2>
              {v.titleStart} <span>{v.titleHighlight}</span>
            </h2>
            {/* intro line removed on purpose; text kept in content.js (volunteering.intro) */}
          </div>

          {stops.length > 1 && (
            <div className="volunteer-arrows">
              <button
                type="button"
                className="volunteer-arrow volunteer-arrow-prev"
                onClick={() => goTo(active - 1)}
                disabled={atStart}
                aria-label={v.prev}
              >
                <Arrow />
              </button>
              <button
                type="button"
                className="volunteer-arrow"
                onClick={() => goTo(active + 1)}
                disabled={atEnd}
                aria-label={v.next}
              >
                <Arrow />
              </button>
            </div>
          )}
        </div>

        <div className="volunteer-track" ref={trackRef} tabIndex={0}>
          {volunteering.map((base) => {
            const item = { ...base, ...v.items[base.id] };
            return (
            <article className="volunteer-card" key={item.id}>

              <div className="volunteer-card-top">
                <div className="volunteer-logo">
                  {item.logo ? (
                    <img src={item.logo} alt={`${item.organization} logo`} loading="lazy" decoding="async" />
                  ) : (
                    <span className="volunteer-initials">{item.initials}</span>
                  )}
                </div>

                <div className="volunteer-meta">
                  <span className="volunteer-period">
                    {item.period}
                  </span>
                </div>
              </div>

              <h3>{item.role}</h3>
              <h4>{item.organization}</h4>

              <ul className="volunteer-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="volunteer-skills">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              {item.link && (
                <a
                  className="volunteer-link"
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {v.visitWebsite}
                </a>
              )}

            </article>
            );
          })}
        </div>

        {stops.length > 1 && (
          <div className="volunteer-dots">
            {stops.map((_, i) => (
              <button
                type="button"
                key={i}
                className={i === active ? "is-active" : ""}
                onClick={() => goTo(i)}
                aria-label={`${v.goTo} ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default Volunteering;
