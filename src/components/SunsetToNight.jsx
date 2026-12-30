import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SUNSET_CHAPTERS } from '../data/udaipurData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import RevealText from './RevealText';
import './SunsetToNight.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven Golden Afternoon -> Amber Sunset -> Blue Hour -> Deep Night sequence.
 * Uses a sticky visual theater driven by ScrollTrigger progress so background tone,
 * lighting, photography, and chapter typography morph fluidly on scroll.
 */
export default function SunsetToNight() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            SUNSET_CHAPTERS.length - 1,
            Math.floor(self.progress * SUNSET_CHAPTERS.length)
          );
          setActiveIdx(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  const active = SUNSET_CHAPTERS[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="sunset-to-night"
      className="stn"
      style={{ '--stn-bg': active.bg, '--stn-tone': active.tone }}
      aria-label="Sunset to Night in Udaipur"
    >
      <div className="stn__sticky">
        <div className="container stn__layout">
          <div className="stn__text-col">
            <span className="eyebrow" style={{ color: active.tone }}>
              Dusk Sequence · {active.time}
            </span>
            <RevealText
              text={'When the sun leaves,\nthe city changes character.'}
              as="h2"
              className="display-lg stn__heading"
            />

            <div className="stn__timeline" role="tablist" aria-label="Time of day chapters">
              {SUNSET_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  onClick={() => setActiveIdx(idx)}
                  className={`stn__step ${idx === activeIdx ? 'stn__step--active' : ''}`}
                >
                  <div className="stn__step-meta">
                    <span>{ch.phase}</span>
                    <span>{ch.time}</span>
                  </div>
                  <h3 className="stn__step-title">{ch.title}</h3>
                  <p className="stn__step-caption">{ch.caption}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="stn__stage">
            <div className="stn__frame">
              {SUNSET_CHAPTERS.map((ch, idx) => (
                <img
                  key={ch.id}
                  src={ch.image}
                  alt={ch.alt}
                  loading="lazy"
                  className={`stn__photo ${idx === activeIdx ? 'stn__photo--active' : ''}`}
                />
              ))}
              <div className="stn__frame-scrim" />
              <div className="stn__frame-label">
                <span style={{ color: active.tone }}>{active.time}</span>
                <span>{active.title}</span>
              </div>
            </div>
            {/* Atmospheric halo responding to time of day */}
            <div className="stn__halo" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Scroll track for natural progression */}
      {!reduced && <div className="stn__scroll-spacer" aria-hidden="true" />}
    </section>
  );
}
