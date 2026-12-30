import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Editorial word-by-word masked reveal.
 * Uses IntersectionObserver so animations trigger crisply without heavy scroll listeners.
 */
export default function RevealText({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.055,
  style,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const lines = String(text).split('\n');
  let wordCounter = 0;

  return (
    <Tag ref={ref} className={className} style={style}>
      {lines.map((line, lineIdx) => (
        <span key={lineIdx} style={{ display: 'block' }}>
          {line.split(' ').map((word, wIdx) => {
            const idx = wordCounter++;
            return (
              <span
                key={`${lineIdx}-${wIdx}`}
                style={{
                  display: 'inline-block',
                  overflow: 'hidden',
                  verticalAlign: 'bottom',
                  paddingBottom: '0.08em',
                  marginRight: '0.26em',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 110%, 0)',
                    opacity: visible ? 1 : 0,
                    transition: reduced
                      ? 'none'
                      : `transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delay + idx * stagger}s, opacity 0.6s ease ${delay + idx * stagger}s`,
                  }}
                >
                  {word}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
