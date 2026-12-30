import { useEffect, useState } from 'react';
import { usePortal } from '../context/PortalContext';

/**
 * Full-viewport choreographed Portal Zoom overlay.
 * Expands from the exact screen rect of the clicked portal card,
 * zooms into the photograph, displays the portal headline mid-flight,
 * then cross-reveals the entered destination page beneath it.
 */
export default function PortalTransition() {
  const { transition } = usePortal();
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!transition) {
      setExpanded(false);
      return undefined;
    }
    const raf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setExpanded(true));
    });
    return () => window.cancelAnimationFrame(raf);
  }, [transition?.id, transition?.rect?.top]);

  if (!transition) return null;

  const isRevealing = transition.phase === 'revealing';
  const r = transition.rect;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        pointerEvents: 'none',
        opacity: isRevealing ? 0 : 1,
        transition: isRevealing ? 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
      }}
    >
      {/* Dimming backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#0d1816',
          opacity: expanded ? 1 : 0,
          transition: 'opacity 0.55s ease',
        }}
      />

      {/* Expanding portal aperture */}
      <div
        style={{
          position: 'fixed',
          top: expanded ? 0 : `${r.top}px`,
          left: expanded ? 0 : `${r.left}px`,
          width: expanded ? '100vw' : `${r.width}px`,
          height: expanded ? '100vh' : `${r.height}px`,
          overflow: 'hidden',
          transition:
            'top 0.76s cubic-bezier(0.16, 1, 0.3, 1), left 0.76s cubic-bezier(0.16, 1, 0.3, 1), width 0.76s cubic-bezier(0.16, 1, 0.3, 1), height 0.76s cubic-bezier(0.16, 1, 0.3, 1)',
          willChange: 'top, left, width, height',
        }}
      >
        <img
          src={transition.image}
          alt={transition.alt || ''}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: isRevealing ? 'scale(1.14)' : expanded ? 'scale(1.06)' : 'scale(1.02)',
            filter: expanded ? 'brightness(0.76) saturate(1.12)' : 'brightness(1)',
            transition: 'transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), filter 0.7s ease',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at center, rgba(15, 29, 27, 0.15) 0%, rgba(12, 23, 21, 0.78) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '2rem',
            opacity: expanded && !isRevealing ? 1 : 0,
            transform: expanded ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.4s ease 0.18s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.12s',
          }}
        >
          <span
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: '#C5A36A',
              marginBottom: '0.9rem',
            }}
          >
            Entering
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 7vw, 6.2rem)',
              lineHeight: 0.92,
              color: '#F5F0E7',
              letterSpacing: '-0.02em',
            }}
          >
            {transition.title}
          </h2>
        </div>
      </div>
    </div>
  );
}
