import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Editorial ImageReveal with clip-path unmasking, subtle hover zoom, and optional
 * cursor-following warm gold light sheen.
 */
export default function ImageReveal({
  src,
  alt,
  aspectRatio = '3 / 4',
  className = '',
  imgStyle = {},
  overlay = null,
  delay = 0,
  priority = false,
  withLight = true,
}) {
  const ref = useRef(null);
  const glowRef = useRef(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(reduced || priority);

  useEffect(() => {
    if (reduced || priority) {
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
      { threshold: 0.14 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, priority]);

  const handleMove = (e) => {
    if (!withLight || reduced || !ref.current || !glowRef.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    glowRef.current.style.background = `radial-gradient(360px circle at ${x}% ${y}%, rgba(197, 163, 106, 0.2), transparent 62%)`;
    glowRef.current.style.opacity = '1';
  };

  const handleLeave = () => {
    if (glowRef.current) glowRef.current.style.opacity = '0';
  };

  return (
    <div
      ref={ref}
      className={`img-frame ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        aspectRatio,
        clipPath: visible ? 'inset(0% 0% 0% 0%)' : 'inset(10% 0% 0% 0%)',
        opacity: visible ? 1 : 0.2,
        transition: reduced
          ? 'none'
          : `clip-path 1.15s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, opacity 0.8s ease ${delay}s`,
      }}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{
          transform: visible ? 'scale(1)' : 'scale(1.08)',
          transition: reduced
            ? 'none'
            : `transform 1.3s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
          ...imgStyle,
        }}
      />
      {withLight && (
        <div
          ref={glowRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: 0,
            transition: 'opacity 0.45s ease',
            mixBlendMode: 'screen',
          }}
        />
      )}
      {overlay}
    </div>
  );
}
