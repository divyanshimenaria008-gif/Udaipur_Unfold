import { useEffect, useRef, useState } from 'react';
import './Stickers.css';

/**
 * Hand-drawn & pastel-filled Scrapbook Sticker System
 * Strictly warm palette (dusty rose #EBAFC0, butter yellow #F5D58B, muted blush #F3D5D9,
 * warm peach #E8C9A5, soft lavender #D9C8E8, cream #F8EBDD, cocoa #514047) — ZERO mint/green!
 */

function StickerWrap({ children, rotate = 0, delay = 0, className = '', style, interactive = true }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`scrap-sticker ${inView ? 'scrap-sticker--in' : ''} ${interactive ? 'scrap-sticker--hover' : ''} ${className}`.trim()}
      style={{
        '--stk-rot': `${rotate}deg`,
        '--stk-delay': `${delay}s`,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

export function SunSticker({ size = 56, rotate = -8, delay = 0, style, className }) {
  return (
    <StickerWrap rotate={rotate} delay={delay} style={style} className={className}>
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <g stroke="#514047" strokeWidth="2.2" strokeLinecap="round">
          <line x1="32" y1="6" x2="32" y2="12" />
          <line x1="32" y1="52" x2="32" y2="58" />
          <line x1="6" y1="32" x2="12" y2="32" />
          <line x1="52" y1="32" x2="58" y2="32" />
          <line x1="14" y1="14" x2="18.5" y2="18.5" />
          <line x1="45.5" y1="45.5" x2="50" y2="50" />
          <line x1="50" y1="14" x2="45.5" y2="18.5" />
          <line x1="18.5" y1="45.5" x2="14" y2="50" />
        </g>
        <circle cx="32" cy="32" r="15" fill="#F5D58B" stroke="#514047" strokeWidth="2.2" />
        <circle cx="27" cy="30" r="1.8" fill="#514047" />
        <circle cx="37" cy="30" r="1.8" fill="#514047" />
        <path d="M27 36 Q32 40.5 37 36" stroke="#514047" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="23.5" cy="34" r="2.2" fill="#EBAFC0" opacity="0.8" />
        <circle cx="40.5" cy="34" r="2.2" fill="#EBAFC0" opacity="0.8" />
      </svg>
    </StickerWrap>
  );
}

export function CoffeeSticker({ size = 56, rotate = 6, delay = 0, style, className }) {
  return (
    <StickerWrap rotate={rotate} delay={delay} style={style} className={className}>
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        {/* Gentle animated steam wisps */}
        <path className="stk-steam stk-steam--1" d="M25 22 C22 16 28 13 25 7" stroke="#B85F7C" strokeWidth="2" strokeLinecap="round" />
        <path className="stk-steam stk-steam--2" d="M35 21 C32 15 38 12 35 6" stroke="#B85F7C" strokeWidth="2" strokeLinecap="round" />
        {/* Cup */}
        <path d="M16 27 H44 V38 C44 47 38 52 30 52 C22 52 16 47 16 38 Z" fill="#F8EBDD" stroke="#514047" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M44 31 H48 C52 31 53 39 48 41 H43" stroke="#514047" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <ellipse cx="30" cy="27" rx="14" ry="3.5" fill="#E8C9A5" stroke="#514047" strokeWidth="2" />
        <path d="M14 53 H46" stroke="#514047" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M26 39 C26 36.5 30 36.5 30 39 C30 36.5 34 36.5 34 39 C34 42 30 44.5 30 44.5 C30 44.5 26 42 26 39 Z" fill="#EBAFC0" />
      </svg>
    </StickerWrap>
  );
}

export function CameraSticker({ size = 60, rotate = -6, delay = 0, style, className }) {
  return (
    <StickerWrap rotate={rotate} delay={delay} style={style} className={className}>
      <svg width={size} height={size * 0.8} viewBox="0 0 68 54" fill="none">
        <rect x="6" y="14" width="56" height="34" rx="9" fill="#F3D5D9" stroke="#514047" strokeWidth="2.2" />
        <path d="M22 14 L26 6 H42 L46 14" fill="#F8EBDD" stroke="#514047" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="34" cy="31" r="11" fill="#F8EBDD" stroke="#514047" strokeWidth="2.2" />
        <circle cx="34" cy="31" r="6.5" fill="#514047" />
        <circle cx="31.5" cy="28.5" r="2.2" fill="#F5D58B" />
        <circle cx="52" cy="22" r="2.5" fill="#F5D58B" stroke="#514047" strokeWidth="1.5" />
      </svg>
    </StickerWrap>
  );
}

export function PalaceSticker({ size = 64, rotate = 4, delay = 0, style, className }) {
  return (
    <StickerWrap rotate={rotate} delay={delay} style={style} className={className}>
      <svg width={size} height={size * 0.78} viewBox="0 0 72 56" fill="none">
        <circle cx="36" cy="24" r="16" fill="#F3D5D9" opacity="0.8" />
        <path d="M12 46 V28 H60 V46 Z" fill="#F8EBDD" stroke="#514047" strokeWidth="2" strokeLinejoin="round" />
        <path d="M20 28 C20 19 26 16 28 16 C30 16 36 19 36 28" fill="#F5D58B" stroke="#514047" strokeWidth="2" />
        <path d="M36 28 C36 21 41 18 44 18 C47 18 52 21 52 28" fill="#E8C9A5" stroke="#514047" strokeWidth="2" />
        <path d="M28 46 V37 C28 33 36 33 36 37 V46" fill="#EBAFC0" stroke="#514047" strokeWidth="1.8" />
        <path d="M6 48 Q20 44 36 48 T66 48" stroke="#B85F7C" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    </StickerWrap>
  );
}

export function BowSticker({ size = 48, rotate = -10, delay = 0, style, className }) {
  return (
    <StickerWrap rotate={rotate} delay={delay} style={style} className={className}>
      <svg width={size} height={size * 0.65} viewBox="0 0 60 40" fill="none">
        <path d="M28 20 C16 6 5 11 7 22 C9 31 20 28 28 20 Z" fill="#EBAFC0" stroke="#514047" strokeWidth="2" strokeLinejoin="round" />
        <path d="M32 20 C44 6 55 11 53 22 C51 31 40 28 32 20 Z" fill="#EBAFC0" stroke="#514047" strokeWidth="2" strokeLinejoin="round" />
        <path d="M27 23 L20 36 M33 23 L40 36" stroke="#B85F7C" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="30" cy="20" r="4.5" fill="#F5D58B" stroke="#514047" strokeWidth="2" />
      </svg>
    </StickerWrap>
  );
}

export function TicketSticker({ label = 'ADMIT ONE', sub = 'UDAIPUR', rotate = 7, delay = 0, style, className }) {
  return (
    <StickerWrap rotate={rotate} delay={delay} style={style} className={className}>
      <span className="stk-ticket">
        <strong>{label}</strong>
        <small>{sub}</small>
      </span>
    </StickerWrap>
  );
}

export function PinSticker({ size = 38, rotate = -6, delay = 0, color = '#D9829D', style, className }) {
  return (
    <StickerWrap rotate={rotate} delay={delay} style={style} className={className}>
      <svg width={size} height={size * 1.15} viewBox="0 0 40 46" fill="none">
        <path
          d="M20 4 C11 4 4 11 4 20 C4 32 20 43 20 43 C20 43 36 32 36 20 C36 11 29 4 20 4 Z"
          fill={color}
          stroke="#514047"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="19" r="6" fill="#F8EBDD" stroke="#514047" strokeWidth="1.8" />
      </svg>
    </StickerWrap>
  );
}

export function DottedRoute({ className = '', style }) {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 260 64"
      fill="none"
      aria-hidden="true"
      className={`stk-route ${drawn ? 'stk-route--drawn' : ''} ${className}`.trim()}
      style={style}
    >
      <path
        className="stk-route__path"
        d="M8 46 C58 8, 108 58, 152 24 C186 -2, 218 44, 248 16"
        stroke="#B85F7C"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 7"
      />
      <path
        className="stk-route__arrow"
        d="M240 13 L250 15 L246 25"
        stroke="#B85F7C"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
