import InteractiveMap from '../components/InteractiveMap';
import './SubPages.css';

export default function MapPage() {
  return (
    <main className="page-cream">
      <header className="sp-hero">
        <div className="container sp-hero__inner">
          <span className="sticker sticker--lavender">Map</span>
          <h1 className="display-xl">Udaipur Map</h1>
          <p className="hand-note">tap any pin for its postcard</p>
        </div>
      </header>

      <section className="sp-band" style={{ paddingTop: '0.5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <InteractiveMap />
        </div>
      </section>
    </main>
  );
}
