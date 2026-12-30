import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { LANDMARKS } from '../data/udaipurData';
import PageHero from '../components/PageHero';
import ImageReveal from '../components/ImageReveal';
import './SubPages.css';

const GROUPS = ['All', 'Water & Lake', 'Palaces & Havelis', 'Sacred & Gardens'];

function matchGroup(lm, group) {
  if (group === 'All') return true;
  if (group === 'Water & Lake') {
    return ['lake-pichola', 'gangaur-ghat', 'ambrai-ghat', 'fateh-sagar'].includes(lm.slug);
  }
  if (group === 'Palaces & Havelis') {
    return ['city-palace', 'jag-mandir', 'monsoon-palace', 'bagore-ki-haveli'].includes(lm.slug);
  }
  return ['saheliyon-ki-bari', 'jagdish-temple'].includes(lm.slug);
}

export default function LandmarksPage() {
  const [active, setActive] = useState('All');
  const list = useMemo(() => LANDMARKS.filter((lm) => matchGroup(lm, active)), [active]);

  return (
    <main>
      <PageHero
        eyebrow="The Royal Side · 10 Landmarks"
        title={'Stone, water &\ncenturies of light.'}
        subtitle="Royalty didn’t leave. It just changed its address."
        image="/media/city-palace-night.jpg"
        alt="City Palace glowing gold at night"
      />

      <section className="sub-band section-ivory">
        <div className="container">
          <div className="sub-filters" role="tablist" aria-label="Filter landmarks">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={active === g}
                onClick={() => setActive(g)}
                className={`sub-filter ${active === g ? 'sub-filter--active' : ''}`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="mag-grid">
            {list.map((lm, i) => (
              <article
                key={lm.slug}
                className={`mag-card ${i % 2 === 1 ? 'mag-card--offset' : ''}`}
              >
                <ImageReveal
                  src={lm.image}
                  alt={lm.alt}
                  aspectRatio={lm.aspect === 'landscape' ? '5 / 4' : '3 / 4'}
                />
                <div className="mag-card__meta">
                  <span>{lm.index} / {lm.category}</span>
                  <span>{lm.mood}</span>
                </div>
                <h2 className="mag-card__title" style={{ color: 'var(--charcoal)' }}>
                  {lm.name}
                </h2>
                <p className="body-copy">{lm.excerpt}</p>
                {lm.isExteriorMissing && (
                  <p className="mag-card__flag">
                    Exterior temple photo requested — currently showing shrine interior artwork.
                  </p>
                )}
                <Link to={`/landmarks/${lm.slug}`} className="lm-link">
                  <span>Open Landmark Dossier</span>
                  <ArrowUpRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
