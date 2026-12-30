import { Link } from 'react-router-dom';
import { ArrowUp, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/scrapbookData';
import BrandLogo from '../components/BrandLogo';
import { BubblyHeading, HandUnderline } from '../components/BubblyText';
import { BowSticker, TicketSticker } from '../components/Stickers';
import './SubPages.css';

export default function ExperiencesPage() {
  return (
    <main className="page-lavender">
      <header className="sp-hero">
        <div className="container sp-hero__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <BowSticker size={46} rotate={-10} />
            <span className="sticker sticker--lavender">05 · Experiences</span>
            <TicketSticker label="FINAL PAGE" sub="CHAPTER 5" rotate={6} delay={0.14} />
          </div>
          <BubblyHeading text="Evenings & Craft" as="h1" className="display-xl" highlightWord="Craft" />
          <p className="hand-note">
            <HandUnderline color="#B85F7C">firelight, spring processions &amp; old bazaars</HandUnderline>
          </p>
        </div>
      </header>

      <section className="sp-band">
        <div className="container">
          <div className="sp-collage">
            {EXPERIENCES.map((exp, idx) => (
              <article key={exp.id} className={`sp-slot--${idx + 1}`}>
                <div
                  className={`polaroid tape tape--${exp.tape}`}
                  style={{ transform: `rotate(${exp.tilt})` }}
                >
                  <div className="sp-card__img sp-card__img--tall">
                    <img
                      src={exp.image}
                      alt={exp.alt}
                      loading="lazy"
                      style={{ transform: exp.cropInner ? 'scale(1.22)' : undefined }}
                    />
                  </div>
                  <div className="sp-card__body">
                    <div className="sp-card__top">
                      <span className={`sticker sticker--${exp.color}`}>{exp.sticker}</span>
                      <span className="hand-note" style={{ fontSize: '1.12rem' }}>{exp.subtitle}</span>
                    </div>
                    <h2 className="display-md">{exp.title}</h2>
                    <p className="body-text">{exp.description}</p>
                    {exp.note && <span className="sp-credit">{exp.note}</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Memorable closing spread — NO automatic redirect! */}
      <section className="sp-band" style={{ paddingBottom: '5.5rem', textAlign: 'center' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.1rem' }}>
          <BrandLogo variant="sticker" animate />
          <p className="hand-note" style={{ fontSize: '1.8rem' }}>
            end of the scrapbook — see you by the lake!
          </p>
          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '0.3rem' }}>
            <button
              type="button"
              className="btn-cute btn-cute--yellow"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ArrowUp size={15} /> Back to Top
            </button>
            <Link to="/map" className="btn-cute">
              <MapPin size={15} /> Open Map
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
