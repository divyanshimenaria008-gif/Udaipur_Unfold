import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ROYAL_LANDMARKS } from '../data/udaipurRedesignData';
import ScrollPortal from '../components/ScrollPortal';
import './SubPages.css';

export default function RoyalWorldPage() {
  return (
    <main className="world-royal world-royal--midnight">
      <header className="royal-sub-hero">
        <div className="royal-sub-hero__bg" aria-hidden="true">
          <img src="/media/city-palace-night.jpg" alt="" />
          <div className="royal-sub-hero__scrim" />
        </div>
        <div className="container royal-sub-hero__inner">
          <span className="royal-eyebrow">The Royal World · Ten Heritage Icons</span>
          <h1 className="royal-display-xl">Palaces, Ghats<br />& Sacred Stone</h1>
          <p className="royal-lead">
            “Mewar built to outlast centuries — and still holds court every evening in the lake.”
          </p>
        </div>
      </header>

      <section className="sub-band">
        <div className="container">
          <div className="royal-grid">
            {ROYAL_LANDMARKS.map((lm, i) => (
              <article
                key={lm.slug}
                className={`royal-entry ${i % 2 === 1 ? 'royal-entry--offset' : ''}`}
              >
                <Link to={`/landmarks/${lm.slug}`}>
                  <div
                    className="jharokha-frame"
                    style={{ aspectRatio: lm.slug === 'lake-pichola' ? '5 / 4' : '3 / 4' }}
                  >
                    <img
                      src={lm.image}
                      alt={lm.alt}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                </Link>
                <div className="royal-entry__body">
                  <span className="rcard__num">{lm.index} · {lm.era}</span>
                  <h2 className="royal-display-md">{lm.name}</h2>
                  <p className="royal-body">{lm.excerpt}</p>
                  {lm.sourceCredit && (
                    <span className="royal-credit">{lm.sourceCredit}</span>
                  )}
                  <Link to={`/landmarks/${lm.slug}`} className="rcard__link">
                    <span>Read Story</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ScrollPortal
        image="/media/saheliyon-ki-bari.jpg"
        alt="Saheliyon Ki Bari marble pavilion and arcing fountains at dusk"
        nextTo="/hidden-gems"
        nextEyebrow="Royal World → Travel Scrapbook"
        nextLabel="Hidden Gems"
        handNote="turn the page to the cute side~"
        variant="arch-to-scrap"
        fromBg="#072628"
        toBg="#FFF8ED"
        toTextColor="#463A3D"
      />
    </main>
  );
}
