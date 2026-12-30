import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from './MagneticButton';
import './HeroScene.css';

const HeroCanvas3D = lazy(() => import('./HeroCanvas3D'));

class WebGLBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function HeroScene({ onExplore }) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const [mount3D, setMount3D] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Only enable 3D overlay on non-reduced-motion capable devices
  useEffect(() => {
    if (reduced) return undefined;
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (gl) {
        const timer = window.setTimeout(() => setMount3D(true), 220);
        return () => window.clearTimeout(timer);
      }
    } catch {
      return undefined;
    }
    return undefined;
  }, [reduced]);

  // Pause 3D scene rendering when hero scrolls off-screen
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => setHeroVisible(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    if (reduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerRef.current = { x: nx, y: ny };
    if (bgRef.current) {
      bgRef.current.style.transform = `scale(1.06) translate3d(${(-nx * 16).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0)`;
    }
  };

  return (
    <section
      ref={heroRef}
      className={`hero ${ready ? 'hero--ready' : ''}`}
      onMouseMove={handleMouseMove}
      aria-label="Udaipur Unfolded Hero"
    >
      {/* Atmospheric layered backdrop built around the real Lake Pichola sunset photograph */}
      <div className="hero__media" aria-hidden="true">
        {/* Soft ambient bleed fill so portrait/4:3 ratios never distort on ultra-wide monitors */}
        <img src="/media/pichola-sunset.jpg" alt="" className="hero__media-ambient" />
        <img
          ref={bgRef}
          src="/media/pichola-sunset.jpg"
          alt="Lake Pichola, City Palace and the Aravalli hills at sunset"
          className="hero__media-primary"
          loading="eager"
          decoding="sync"
        />
        {/* Layered night/lake atmosphere scrim for cinematic depth & crisp legibility */}
        <div className="hero__gradient" />
        <div className="hero__arch-frame" />
      </div>

      {/* Lazy-loaded 3D water shimmer, floating lantern boats & atmospheric motes */}
      {mount3D && heroVisible && !reduced && (
        <div className="hero__canvas" aria-hidden="true">
          <WebGLBoundary>
            <Suspense fallback={null}>
              <HeroCanvas3D pointerRef={pointerRef} />
            </Suspense>
          </WebGLBoundary>
        </div>
      )}

      {/* Editorial Foreground */}
      <div className="hero__inner container">
        <div className="hero__top-meta">
          <span className="eyebrow">Issue 01 · Rajasthan, India</span>
          <span className="hero__coords">24.5764° N · 73.6835° E</span>
        </div>

        <div className="hero__title-wrap">
          <h1 className="hero__title">
            <span className="hero__title-line">
              <span>UDAIPUR</span>
            </span>
            <span className="hero__title-line hero__title-line--offset">
              <span className="hero__title-accent">UNFOLDED</span>
            </span>
          </h1>
        </div>

        <div className="hero__bottom-grid">
          <div className="hero__quote-col">
            <p className="hero__quote">“Some cities are visited. Udaipur is experienced.”</p>
            <p className="hero__subcopy">
              Beyond the palaces. Beyond the postcards. Into the heart of the city.
            </p>
          </div>

          <div className="hero__cta-col">
            <MagneticButton variant="terracotta" onClick={onExplore}>
              <span>Explore the City</span>
              <ArrowUpRight size={15} strokeWidth={1.8} />
            </MagneticButton>
            <a href="#portals" className="hero__scroll-cue">
              <span>Scroll to discover</span>
              <ArrowDown size={14} strokeWidth={1.5} className="hero__scroll-arrow" />
            </a>
          </div>
        </div>
      </div>

      {/* Subtle architectural vignette bars along lower rim */}
      <div className="hero__bottom-fade" aria-hidden="true" />
    </section>
  );
}
