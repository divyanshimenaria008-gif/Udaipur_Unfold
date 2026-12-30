import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import { UDAIPUR_LANDMARKS } from '../data/scrapbookData';
import ScrollPortal from '../components/ScrollPortal';
import './SubPages.css';

export default function LandmarkDetailPage() {
  const { slug } = useParams();
  const idx = UDAIPUR_LANDMARKS.findIndex((l) => l.slug === slug);
  const lm = idx >= 0 ? UDAIPUR_LANDMARKS[idx] : UDAIPUR_LANDMARKS[0];
  const prev = UDAIPUR_LANDMARKS[(idx - 1 + UDAIPUR_LANDMARKS.length) % UDAIPUR_LANDMARKS.length];
  const next = UDAIPUR_LANDMARKS[(idx + 1) % UDAIPUR_LANDMARKS.length];

  return (
    <main className="page-cream">
      <header className="sp-hero">
        <div className="container sp-hero__inner">
          <Link to="/udaipur" className="sticker sticker--cream">
            <ArrowLeft size={13} /> Landmarks
          </Link>
          <span className={`sticker sticker--${lm.color}`}>{lm.era}</span>
          <h1 className="display-xl">{lm.name}</h1>
          <p className="hand-note" style={{ fontSize: '1.6rem' }}>{lm.hook}</p>
        </div>
      </header>

      <section className="sp-band" style={{ paddingTop: '0.5rem' }}>
        <div className="container">
          <div className="detail-layout">
            <div>
              <p className="body-text" style={{ marginBottom: '0.9rem' }}>{lm.excerpt}</p>
              <p className="body-text">{lm.narrative}</p>

              <div className="detail-pills">
                <div className="detail-pill-box">
                  <span>Hours</span>
                  <strong>{lm.visitorInfo.hours}</strong>
                </div>
                <div className="detail-pill-box">
                  <span>Entry</span>
                  <strong>{lm.visitorInfo.entry}</strong>
                </div>
                <div className="detail-pill-box">
                  <span>Best Light</span>
                  <strong>{lm.visitorInfo.bestLight}</strong>
                </div>
                <div className="detail-pill-box">
                  <span>Area</span>
                  <strong>{lm.visitorInfo.area}</strong>
                </div>
              </div>

              <div style={{ marginTop: '1.8rem' }}>
                <Link to="/map" className="btn-cute">
                  <MapPin size={15} />
                  <span>Open on Map</span>
                </Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div
                className={`polaroid tape tape--${lm.tape}`}
                style={{ transform: `rotate(${lm.tilt})` }}
              >
                <div className="sp-card__img">
                  <img src={lm.image} alt={lm.alt} />
                </div>
                <p className="hand-note" style={{ textAlign: 'center', marginTop: '0.5rem' }}>
                  {lm.name}
                </p>
              </div>

              {lm.secondaryImage && (
                <div
                  className="polaroid tape tape--rose"
                  style={{ width: '80%', alignSelf: 'flex-end', transform: 'rotate(2.2deg)' }}
                >
                  <div className="sp-card__img">
                    <img src={lm.secondaryImage} alt={lm.secondaryAlt || lm.name} loading="lazy" />
                  </div>
                </div>
              )}
            </div>
          </div>

          <nav className="detail-nav" aria-label="Adjacent landmarks">
            <Link to={`/landmarks/${prev.slug}`}>
              <span className="hand-note" style={{ fontSize: '1.1rem' }}>← previous</span>
              <strong style={{ fontFamily: 'var(--font-display)', display: 'block' }}>{prev.name}</strong>
            </Link>
            <Link to={`/landmarks/${next.slug}`} style={{ textAlign: 'right' }}>
              <span className="hand-note" style={{ fontSize: '1.1rem' }}>next →</span>
              <strong style={{ fontFamily: 'var(--font-display)', display: 'block' }}>{next.name}</strong>
            </Link>
          </nav>
        </div>
      </section>

      <ScrollPortal
        image="/images/hidden-gems/bahubali-hills.jpg"
        alt="Panoramic view from Bahubali Hills"
        nextTo="/hidden-gems"
        nextLabel="Hidden Gems"
        handNote="page 2 — quiet viewpoints"
        variant="polaroid"
        fromBg="#F8EBDD"
        toBg="#F2DFC8"
        pillBg="#E8C9A5"
      />
    </main>
  );
}
