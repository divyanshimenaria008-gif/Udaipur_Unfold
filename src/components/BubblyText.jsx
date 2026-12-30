import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './BubblyText.css';

/**
 * Accessible Letter-by-Letter Bubbly Pop-In Heading
 * Uses sr-only original string so screen readers hear natural words,
 * while visual spans spring in with subtle squash-and-stretch and hover wobble.
 */
export function BubblyHeading({
  text,
  as: Tag = 'h1',
  className = '',
  highlightWord = '',
  delay = 0,
  stagger = 0.032,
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
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  let charIndex = 0;
  const lines = String(text).split('\n');

  return (
    <Tag ref={ref} className={`bubbly ${visible ? 'bubbly--in' : ''} ${className}`.trim()} style={style}>
      <span className="sr-only">{text.replace(/\n/g, ' ')}</span>
      <span aria-hidden="true">
        {lines.map((line, lIdx) => (
          <span key={lIdx} className="bubbly__line">
            {line.split(' ').map((word, wIdx) => {
              const isHL = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
              return (
                <span key={`${lIdx}-${wIdx}`} className={`bubbly__word ${isHL ? 'bubbly__word--hl' : ''}`}>
                  {Array.from(word).map((ch, cIdx) => {
                    const idx = charIndex++;
                    return (
                      <span
                        key={cIdx}
                        className="bubbly__char"
                        style={{ '--ch-delay': `${(delay + idx * stagger).toFixed(3)}s` }}
                      >
                        {ch}
                      </span>
                    );
                  })}
                  {isHL && (
                    <svg className="bubbly__wave" viewBox="0 0 120 14" preserveAspectRatio="none">
                      <path
                        d="M2 8 Q18 2 32 8 T62 8 T92 8 T118 8"
                        fill="none"
                        stroke="#D9829D"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </Tag>
  );
}

/**
 * Word-by-word soft rise reveal for short captions & intros
 */
export function WordReveal({ text, as: Tag = 'p', className = '', delay = 0, style }) {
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
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const words = String(text).split(' ');

  return (
    <Tag ref={ref} className={`wrev ${visible ? 'wrev--in' : ''} ${className}`.trim()} style={style}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="wrev__word" style={{ '--w-delay': `${(delay + i * 0.045).toFixed(3)}s` }}>
            {w}
          </span>
        ))}
      </span>
    </Tag>
  );
}

/**
 * Handwritten annotation with self-drawing curved underline
 */
export function HandUnderline({ children, color = '#D9829D', className = '', style }) {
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
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <span ref={ref} className={`hand-ul ${visible ? 'hand-ul--in' : ''} ${className}`.trim()} style={style}>
      <span>{children}</span>
      <svg viewBox="0 0 140 12" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M2 7 C40 2, 95 11, 138 5"
          fill="none"
          stroke={color}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
