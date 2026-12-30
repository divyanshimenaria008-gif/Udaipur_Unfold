import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './ScrollPortal.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Ironclad Scroll-Driven Portal Transition
 * - Only fires auto-navigation after the visitor intentionally scrolls INTO
 *   the portal (< 0.8) and completes it (>= 0.985) moving downward.
 * - Never auto-fires on mount, refresh, resize, or browser Back/Forward.
 */
export default function ScrollPortal({
  image,
  alt,
  nextTo,
  nextLabel,
  handNote,
  variant = 'polaroid',
  fromBg = '#F8EBDD',
  toBg = '#F4DDE2',
  pillBg = '#F5D58B',
}) {
  const wrapRef = useRef(null);
  const frameRef = useRef(null);
  const imgRef = useRef(null);
  const veilRef = useRef(null);
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const armedRef = useRef(false);
  const navigatedRef = useRef(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    armedRef.current = false;
    navigatedRef.current = false;

    if (reduced || !wrapRef.current || !frameRef.current) return undefined;

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top 65%',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            setPct(Math.round(self.progress * 100));
            // Must first pass through the portal before reaching the end
            if (self.progress > 0.05 && self.progress < 0.8) {
              armedRef.current = true;
            }
            if (
              armedRef.current &&
              self.direction === 1 &&
              self.progress >= 0.985 &&
              !navigatedRef.current
            ) {
              navigatedRef.current = true;
              navigate(nextTo);
            }
          },
        },
      });

      const startRot = variant === 'polaroid' ? -3.5 : variant === 'postcard' ? 3 : 0;
      const startRadius =
        variant === 'circle'
          ? '50%'
          : variant === 'arch'
            ? '50% 50% 18px 18px / 28% 28% 18px 18px'
            : '18px';

      tl.fromTo(
        frameRef.current,
        { scale: 0.72, rotate: startRot, borderRadius: startRadius },
        { scale: 1.48, rotate: 0, borderRadius: '0px', ease: 'power2.inOut' },
        0
      );
      tl.fromTo(imgRef.current, { scale: 1 }, { scale: 1.18, ease: 'power1.inOut' }, 0);
      tl.fromTo(veilRef.current, { opacity: 0 }, { opacity: 0.86, ease: 'power2.in' }, 0.5);
    }, wrapRef);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [navigate, nextTo, reduced, variant]);

  return (
    <section
      ref={wrapRef}
      className={`pportal ${reduced ? 'pportal--reduced' : ''}`}
      style={{ '--from-bg': fromBg, '--to-bg': toBg }}
      aria-label={`Next page: ${nextLabel}`}
    >
      <div className="pportal__sticky">
        <div ref={frameRef} className="pportal__frame">
          <img ref={imgRef} src={image} alt={alt} loading="lazy" />
          <div className="pportal__soft-scrim" />
          <div ref={veilRef} className="pportal__next-veil" aria-hidden="true" />
        </div>

        <div className="pportal__content">
          {handNote && <span className="pportal__hand">{handNote}</span>}
          <span className="sticker" style={{ background: pillBg }}>
            Next Page
          </span>
          <h2 className="pportal__title">{nextLabel}</h2>
          <button
            type="button"
            className="btn-cute"
            onClick={() => navigate(nextTo)}
          >
            <span>Open {nextLabel}</span>
            <ArrowRight size={15} />
          </button>
          {!reduced && (
            <span className="pportal__hint">
              <ArrowDown size={13} /> scroll · {pct}%
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
