import { ArrowUpRight, MapPin } from 'lucide-react';
import { HIDDEN_GEMS } from '../data/scrapbookData';
import { BubblyHeading, HandUnderline } from '../components/BubblyText';
import { DottedRoute, PinSticker } from '../components/Stickers';
import ScrollPortal from '../components/ScrollPortal';
import './SubPages.css';

export default function HiddenGemsPage() {
  return (
    <main className="page-peach">
      <header className="sp-hero">
        <div className="container sp-hero__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <PinSticker size={34} rotate={-10} color="#EBAFC0" />
            <span className="sticker sticker--peach">02 · Hidden Gems</span>
            <PinSticker size={32} rotate={8} color="#F5D58B" delay={0.14} />
          </div>
          <BubblyHeading text="Quiet Corners & Views" as="h1" className="display-xl" highlightWord="Views" />
          <p className="hand-note">
            <HandUnderline color="#B85F7C">real spots worth the detour</HandUnderline>
          </p>
          <DottedRoute style={{ marginTop: '0.5rem' }} />
        </div>
      </header>

      <section className="sp-band">
        <div className="container gem-stack">
          {HIDDEN_GEMS.map((gem, idx) => (
            <article
              key={gem.id}
              className={`gem-row ${idx % 2 === 1 ? 'gem-row--rev' : ''}`}
            >
              <div className="gem-row__media">
                <div
                  className={`polaroid tape tape--${gem.tape}`}
                  style={{ transform: `rotate(${gem.tilt})` }}
                >
                  <div
                    className={`sp-card__img ${
                      gem.id === 'bahubali-hills'
                        ? 'sp-card__img--pano'
                        : gem.id === 'gulab-bagh' || gem.id === 'lakeside-mural-walk' || gem.id === 'old-city-art-lanes'
                          ? 'sp-card__img--tall'
                          : ''
                    }`}
                  >
                    <img src={gem.image} alt={gem.alt} loading="lazy" />
                  </div>
                  <div className="sp-card__top" style={{ paddingTop: '0.55rem' }}>
                    <span className="hand-note" style={{ fontSize: '1.2rem' }}>{gem.name}</span>
                    <span className="sp-credit">{gem.distance}</span>
                  </div>
                </div>
              </div>

              <div className="gem-row__body">
                <span className={`sticker sticker--${gem.color}`}>{gem.badge}</span>
                <h2 className="display-lg">{gem.name}</h2>
                <p className="hand-note" style={{ fontSize: '1.5rem' }}>{gem.hook}</p>
                <p className="body-text">{gem.fact}</p>
                <p className="gem-note-pill">{gem.practical}</p>
                <a
                  href={gem.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sp-link"
                >
                  <MapPin size={15} />
                  <span>Directions</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ScrollPortal
        image="/images/cafes/sangria-rooftop-lounge.jpg"
        alt="Sangria rooftop colonnade lit warmly at night"
        nextTo="/cafes"
        nextLabel="Cafés & Food"
        handNote="page 3 — coffee & sunset tables"
        variant="polaroid"
        fromBg="#F2DFC8"
        toBg="#F4DDE2"
        pillBg="#F5D58B"
      />
    </main>
  );
}
