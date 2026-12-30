import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Portal.css';

/**
 * Reusable Signature Portal Component
 * - Scroll reveals & elevates prominence cleanly via IntersectionObserver.
 * - Hover triggers subtle 3D perspective tilt + inner image zoom + arch clip-path preview.
 * - Click / Tap / Enter / Space commits the cinematic Portal Zoom transition into the target route.
 * - Pointer hover NEVER navigates unexpectedly.
 */
export default function Portal({ portal, layout = 'tall' }) {
  const cardRef = useRef(null);
  const frameRef = useRef(null);
  const glowRef = useRef(null);
  const { triggerPortal } = usePortal();
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(reduced);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (reduced) {
      setInView(true);
      return undefined;
    }
    const el = cardRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setInView(true);
      },
      { threshold: 0.18, rootMargin: '0px 0px -30px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const handlePointerMove = (e) => {
    if (reduced || !frameRef.current) return;
    if (e.pointerType === 'touch') return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 9;
    const rotX = (0.5 - py) * 7;
    frameRef.current.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.015, 1.015, 1)`;
    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(420px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(197, 163, 106, 0.28), transparent 60%)`;
    }
  };

  const handlePointerLeave = () => {
    setHovered(false);
    if (frameRef.current) {
      frameRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
  };

  const commit = () => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    triggerPortal(
      {
        id: portal.id,
        title: portal.title,
        subtitle: portal.subtitle,
        image: portal.image,
        alt: portal.alt,
        accent: portal.accent,
        to: portal.to,
      },
      rect
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      commit();
    }
  };

  return (
    <article
      ref={cardRef}
      className={`portal portal--${layout} ${inView ? 'portal--visible' : ''} ${hovered ? 'portal--hovered' : ''}`}
    >
      <div
        ref={frameRef}
        role="button"
        tabIndex={0}
        aria-label={`Enter portal: ${portal.title}. ${portal.subtitle}`}
        className="portal__frame"
        onClick={commit}
        onKeyDown={handleKeyDown}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'touch') setHovered(true);
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="portal__media">
          <img
            src={portal.image}
            alt={portal.alt}
            loading="lazy"
            decoding="async"
            className="portal__img"
          />
          <div className="portal__vignette" />
          <div ref={glowRef} className="portal__glow" aria-hidden="true" />
        </div>

        {/* Ornamental brass corner frame that draws in on hover */}
        <div className="portal__inner-border" aria-hidden="true" />

        <div className="portal__meta-top">
          <span className="portal__index">PORTAL {portal.index}</span>
          <span className="portal__mood">{portal.mood}</span>
        </div>

        <div className="portal__content">
          <p className="portal__chapters">{portal.chapters}</p>
          <h3 className="portal__title">{portal.title}</h3>
          <p className="portal__subtitle">{portal.subtitle}</p>
          <div className="portal__action">
            <span className="portal__action-label">Enter Portal</span>
            <span className="portal__action-line" />
            <ArrowUpRight size={16} strokeWidth={1.6} />
          </div>
        </div>
      </div>

      <div className="portal__caption-row">
        <span className="portal__coords">{portal.coordinates}</span>
        <span className="portal__tagline">{portal.tagline}</span>
      </div>
    </article>
  );
}
