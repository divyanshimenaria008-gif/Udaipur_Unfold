import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { UDAIPUR_LANDMARKS } from '../data/scrapbookData';
import { BubblyHeading, HandUnderline } from '../components/BubblyText';
import { BowSticker, CameraSticker, PalaceSticker } from '../components/Stickers';
import ScrollPortal from '../components/ScrollPortal';
import './SubPages.css';

export default function UdaipurPage() {
  return (
    <main className="page-cream">
      <header className="sp-hero">
        <div className="container sp-hero__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <PalaceSticker size={58} rotate={-5} delay={0.05} />
            <span className="sticker sticker--rose">01 · Landmarks</span>
            <CameraSticker size={52} rotate={7} delay={0.14} />
          </div>
          <BubblyHeading text="Palaces & Lakes" as="h1" className="display-xl" highlightWord="Lakes" />
          <p className="hand-note">
            <HandUnderline color="#EBAFC0">ten Udaipur icons, one postcard each</HandUnderline>
          </p>
        </div>
      </header>

      <section className="sp-band">
        <div className="container">
          <div className="sp-masonry">
            {UDAIPUR_LANDMARKS.map((lm, i) => (
              <article key={lm.slug} className={i % 2 === 1 ? 'sp-offset' : ''}>
                <div
                  className={`polaroid tape tape--${lm.tape}`}
                  style={{ transform: `rotate(${lm.tilt})` }}
                >
                  <Link to={`/landmarks/${lm.slug}`}>
                    <div
                      className={`sp-card__img ${
                        lm.slug === 'jagdish-temple' || lm.slug === 'saheliyon-ki-bari'
                          ? 'sp-card__img--tall'
                          : ''
                      }`}
                    >
                      <img src={lm.image} alt={lm.alt} loading="lazy" />
                    </div>
                  </Link>
                  <div className="sp-card__body">
                    <div className="sp-card__top">
                      <span className={`sticker sticker--${lm.color}`}>{lm.sticker}</span>
                      <span className="sp-credit">{lm.era}</span>
                    </div>
                    <h2 className="display-md">{lm.name}</h2>
                    <p className="hand-note">{lm.hook}</p>
                    <Link to={`/landmarks/${lm.slug}`} className="sp-link">
                      <span>Details</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                  {i === 0 && (
                    <BowSticker size={44} rotate={12} delay={0.25} style={{ position: 'absolute', top: '-18px', right: '-14px', zIndex: 5 }} />
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ScrollPortal
        image="/images/hidden-gems/bahubali-hills.jpg"
        alt="Panoramic view from Bahubali Hills overlooking Badi Lake"
        nextTo="/hidden-gems"
        nextLabel="Hidden Gems"
        handNote="page 2 — off the main road"
        variant="arch"
        fromBg="#F8EBDD"
        toBg="#F2DFC8"
        pillBg="#E8C9A5"
      />
    </main>
  );
}
