import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import {
  CAFE_BOOKMARKS,
  FEATURED_CAFES_PHOTOS,
  FEATURED_RESTAURANTS_PHOTOS,
  RESTAURANT_BOOKMARKS,
} from '../data/scrapbookData';
import { BubblyHeading, HandUnderline } from '../components/BubblyText';
import { CoffeeSticker } from '../components/Stickers';
import ScrollPortal from '../components/ScrollPortal';
import './SubPages.css';

export default function CafesPage() {
  return (
    <main className="page-blush">
      <header className="sp-hero">
        <div className="container sp-hero__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <CoffeeSticker size={54} rotate={-7} />
            <span className="sticker sticker--yellow">03 · Cafés &amp; Food</span>
          </div>
          <BubblyHeading text="Cafés & Lakeside Tables" as="h1" className="display-xl" highlightWord="Tables" />
          <p className="hand-note">
            <HandUnderline color="#D9829D">rooftops, iced coffees &amp; evening dinners</HandUnderline>
          </p>
        </div>
      </header>

      <section className="sp-band">
        <div className="container">
          <div className="sp-masonry">
            {FEATURED_CAFES_PHOTOS.map((cafe, i) => (
              <article key={cafe.id} className={i % 2 === 1 ? 'sp-offset' : ''}>
                <div
                  className={`polaroid tape tape--${cafe.tape}`}
                  style={{ transform: `rotate(${cafe.tilt})` }}
                >
                  <div className="sp-card__img sp-card__img--tall">
                    <img src={cafe.image} alt={cafe.alt} loading="lazy" />
                  </div>
                  <div className="sp-card__body">
                    <span className={`sticker sticker--${cafe.color}`}>{cafe.tag}</span>
                    <h2 className="display-md">{cafe.name}</h2>
                    <p className="body-text">{cafe.note}</p>
                    <a href={cafe.mapsUrl} target="_blank" rel="noopener noreferrer" className="sp-link">
                      <MapPin size={14} /> Maps <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="bookmark-section">
            <span className="sticker sticker--yellow">Cafés</span>
            <div className="bookmark-grid">
              {CAFE_BOOKMARKS.map((c) => (
                <article key={c.name} className={`bookmark-item bookmark-item--${c.color}`}>
                  <div className="bookmark-top">
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.06rem' }}>
                      {c.name}
                    </strong>
                    <span className="bookmark-rating">
                      <Star size={13} fill="currentColor" /> {c.rating}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--cocoa-soft)' }}>{c.area}</span>
                  <p style={{ fontSize: '0.86rem', lineHeight: 1.5 }}>{c.specialty}</p>
                  <a href={c.mapsUrl} target="_blank" rel="noopener noreferrer" className="sp-link">
                    <MapPin size={13} /> Maps <ArrowUpRight size={12} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sp-band">
        <div className="container">
          <div style={{ marginBottom: '2.2rem' }}>
            <span className="sticker sticker--peach">Restaurants</span>
          </div>

          <div className="sp-masonry">
            {FEATURED_RESTAURANTS_PHOTOS.map((r, i) => (
              <article key={r.id} className={i % 2 === 1 ? 'sp-offset' : ''}>
                <div
                  className={`polaroid tape tape--${r.tape}`}
                  style={{ transform: `rotate(${r.tilt})` }}
                >
                  <div className="sp-card__img">
                    <img src={r.image} alt={r.alt} loading="lazy" />
                  </div>
                  <div className="sp-card__body">
                    <div className="sp-card__top">
                      <span className={`sticker sticker--${r.color}`}>{r.tag}</span>
                      <span className="bookmark-rating">
                        <Star size={13} fill="currentColor" /> {r.rating}
                      </span>
                    </div>
                    <h2 className="display-md">{r.name}</h2>
                    <p className="body-text">{r.note}</p>
                    <a href={r.mapsUrl} target="_blank" rel="noopener noreferrer" className="sp-link">
                      <MapPin size={14} /> Maps <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="bookmark-section">
            <span className="sticker sticker--lavender">More Restaurants</span>
            <div className="bookmark-grid">
              {RESTAURANT_BOOKMARKS.map((r) => (
                <article key={r.name} className={`bookmark-item bookmark-item--${r.color}`}>
                  <div className="bookmark-top">
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.06rem' }}>
                      {r.name}
                    </strong>
                    <span className="bookmark-rating">
                      <Star size={13} fill="currentColor" /> {r.rating}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--cocoa-soft)' }}>{r.area}</span>
                  <p style={{ fontSize: '0.86rem', lineHeight: 1.5 }}>{r.specialty}</p>
                  <a href={r.mapsUrl} target="_blank" rel="noopener noreferrer" className="sp-link">
                    <MapPin size={13} /> Maps <ArrowUpRight size={12} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEQUENCE 3 -> 4: Cafés & Food -> Food Trail */}
      <ScrollPortal
        image="/images/food/dal-baati-churma-thali.jpg"
        alt="Rajasthani brass thali with Dal Baati Churma"
        nextTo="/food"
        nextLabel="Food Trail"
        handNote="page 4 — local bites"
        variant="circle"
        fromBg="#F4DDE2"
        toBg="#F7E4B2"
        pillBg="#EBAFC0"
      />
    </main>
  );
}
