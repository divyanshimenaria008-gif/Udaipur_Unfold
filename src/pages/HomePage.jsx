import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { UDAIPUR_LANDMARKS } from '../data/scrapbookData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  PaperPlaneDoodle,
  SparkleDoodle,
  TornEdge,
  TravelStamp,
} from '../components/ScrapDoodles';
import ScrollPortal from '../components/ScrollPortal';
import BrandLogo from '../components/BrandLogo';
import { BubblyHeading, HandUnderline } from '../components/BubblyText';
import { SunSticker, TicketSticker } from '../components/Stickers';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const wrapRef = useRef(null);
  const frameRef = useRef(null);
  const imgRef = useRef(null);
  const leftPolRef = useRef(null);
  const rightPolRef = useRef(null);
  const copyRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !wrapRef.current || !frameRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.7,
        },
      });

      tl.to(frameRef.current, { inset: '0px', borderWidth: '0px', borderRadius: '0px', ease: 'power2.inOut' }, 0);
      tl.to(imgRef.current, { scale: 1.4, ease: 'power2.inOut' }, 0);
      tl.to(leftPolRef.current, { xPercent: -120, rotate: -18, opacity: 0, ease: 'power1.in' }, 0);
      tl.to(rightPolRef.current, { xPercent: 120, rotate: 18, opacity: 0, ease: 'power1.in' }, 0);
      tl.to(copyRef.current, { y: -60, opacity: 0, ease: 'power1.out' }, 0);
    }, wrapRef);

    return () => ctx.revert();
  }, [reduced]);

  const previewLandmarks = UDAIPUR_LANDMARKS.slice(0, 4);

  return (
    <main className="home-scrap">
      {/* 1. SCRAPBOOK COVER HERO */}
      <section
        ref={wrapRef}
        className={`shero ${reduced ? 'shero--reduced' : ''}`}
        aria-label="Udaipur Unfolded Cover"
      >
        <div className="shero__sticky">
          <div ref={frameRef} className="shero__frame">
            <img
              ref={imgRef}
              src="/images/homepage/lake-pichola-sunset-hero.jpg"
              alt="Sunset over Lake Pichola and City Palace"
              className="shero__photo"
              loading="eager"
              decoding="sync"
            />
            <div className="shero__scrim" />
          </div>

          <div ref={leftPolRef} className="polaroid tape tape--rose shero__pol shero__pol--left" aria-hidden="true">
            <img src="/images/udaipur/city-palace-day.jpg" alt="" />
            <span className="hand-note">city palace</span>
          </div>

          <div ref={rightPolRef} className="polaroid tape tape--yellow shero__pol shero__pol--right" aria-hidden="true">
            <img src="/images/food/dal-baati-churma-thali.jpg" alt="" />
            <span className="hand-note">dal baati day</span>
          </div>

          <div ref={copyRef} className="shero__copy container">
            <div className="shero__badge-row">
              <TravelStamp label="UDAIPUR" sub="24.5° N · 73.7° E" color="#B85F7C" />
              <SunSticker size={52} rotate={8} delay={0.18} />
              <PaperPlaneDoodle size={44} style={{ transform: 'rotate(-8deg)' }} />
            </div>

            <BubblyHeading
              text={'Udaipur\nUnfolded'}
              as="h1"
              className="shero__title"
              highlightWord="Unfolded"
              delay={0.08}
            />

            <p className="shero__sub">
              <HandUnderline color="#F5D58B">palaces, hills, cafés &amp; slow lakeside days</HandUnderline>
            </p>

            <span className="sticker sticker--yellow shero__cue">
              <ArrowDown size={13} /> scroll to enter
            </span>
          </div>
        </div>
      </section>

      <TornEdge fill="#F2DFC8" />

      {/* 2. INTRO (Warm Peach + Cream) */}
      <section className="intro-sec page-peach">
        <div className="container">
          <div className="intro-sec__grid">
            <div className="intro-sec__copy">
              <BrandLogo variant="hero" />
              <BubblyHeading
                text="Postcards worth keeping."
                as="h2"
                className="display-lg"
                highlightWord="keeping."
                style={{ marginTop: '1.35rem' }}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '0.6rem', flexWrap: 'wrap' }}>
                <TicketSticker label="ISSUE 01" sub="MEWAR" rotate={-5} delay={0.15} />
                <p className="hand-note" style={{ fontSize: '1.5rem' }}>
                  sunlit stone, calm lakes &amp; winding lanes
                </p>
              </div>
              <div style={{ marginTop: '1.5rem' }}>
                <Link to="/udaipur" className="btn-cute">
                  <span>Landmarks</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="intro-sec__collage">
              <div className="polaroid tape tape--rose intro-sec__p1">
                <img src="/images/udaipur/lake-pichola-day.jpg" alt="Lake Pichola and Lake Palace" loading="lazy" />
                <span className="hand-note">lake pichola</span>
              </div>
              <div className="polaroid tape tape--lavender intro-sec__p2">
                <img src="/images/hidden-gems/bahubali-hills.jpg" alt="Bahubali Hills over Badi Lake" loading="lazy" />
                <span className="hand-note">bahubali hills</span>
              </div>
              <SparkleDoodle size={26} color="#F5D58B" style={{ position: 'absolute', top: '-10px', right: '18%' }} />
            </div>
          </div>
        </div>
      </section>

      <TornEdge fill="#F4DDE2" />

      {/* 3. PREVIEW STRIP (Muted Blush) */}
      <section className="preview-sec page-blush">
        <div className="container">
          <header className="preview-sec__head">
            <h2 className="display-lg">Four First Stops</h2>
          </header>

          <div className="preview-sec__grid">
            {previewLandmarks.map((lm, i) => (
              <Link
                to={`/landmarks/${lm.slug}`}
                key={lm.slug}
                className={`polaroid tape tape--${lm.tape} preview-card`}
                style={{ transform: `rotate(${i % 2 === 0 ? '-1.6deg' : '1.8deg'})` }}
              >
                <div className="preview-card__img">
                  <img src={lm.image} alt={lm.alt} loading="lazy" />
                </div>
                <div className="preview-card__meta">
                  <h3>{lm.name}</h3>
                  <p className="hand-note">{lm.hook}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CORRECT SEQUENCE: Homepage -> 1. Landmarks (/udaipur) */}
      <ScrollPortal
        image="/images/udaipur/city-palace-day.jpg"
        alt="Daytime City Palace framed by trees"
        nextTo="/udaipur"
        nextLabel="Landmarks"
        handNote="page 1 — the icons"
        variant="arch"
        fromBg="#F4DDE2"
        toBg="#F8EBDD"
        pillBg="#F5D58B"
      />
    </main>
  );
}
