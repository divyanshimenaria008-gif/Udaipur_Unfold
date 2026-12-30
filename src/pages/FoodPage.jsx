import { FOOD_ITEMS } from '../data/scrapbookData';
import { BubblyHeading, HandUnderline } from '../components/BubblyText';
import { DottedRoute, SunSticker } from '../components/Stickers';
import ScrollPortal from '../components/ScrollPortal';
import './SubPages.css';

export default function FoodPage() {
  return (
    <main className="page-butter">
      <header className="sp-hero">
        <div className="container sp-hero__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <SunSticker size={48} rotate={-8} />
            <span className="sticker sticker--rose">04 · Food Trail</span>
          </div>
          <BubblyHeading text="Local Flavours" as="h1" className="display-xl" highlightWord="Flavours" />
          <p className="hand-note">
            <HandUnderline color="#B85F7C">ghee-dipped baati, lassi &amp; chilled rabri</HandUnderline>
          </p>
          <DottedRoute style={{ marginTop: '0.5rem' }} />
        </div>
      </header>

      <section className="sp-band">
        <div className="container">
          <div className="sp-collage">
            {FOOD_ITEMS.map((item, idx) => (
              <article key={item.id} className={`sp-slot--${idx + 1}`}>
                <div
                  className={`polaroid tape tape--${item.tape}`}
                  style={{ transform: `rotate(${item.tilt})` }}
                >
                  <div className="sp-card__img sp-card__img--tall">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <div className="sp-card__body">
                    <div className="sp-card__top">
                      <span className={`sticker sticker--${item.color}`}>{item.sticker}</span>
                      <span className="hand-note" style={{ fontSize: '1.18rem' }}>{item.handTag}</span>
                    </div>
                    <h2 className="display-md">{item.title}</h2>
                    <p className="body-text">{item.note}</p>
                    <p className="hand-note" style={{ fontSize: '1.2rem' }}>{item.fact}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ScrollPortal
        image="/images/experiences/dharohar-folk-dance.jpg"
        alt="Folk dancers performing with flaming brass pots"
        nextTo="/experiences"
        nextLabel="Experiences"
        handNote="final chapter — evenings & craft"
        variant="postcard"
        fromBg="#F7E4B2"
        toBg="#EADFF3"
        pillBg="#D9C8E8"
      />
    </main>
  );
}
