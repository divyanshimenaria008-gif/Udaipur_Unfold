import { PORTALS } from '../data/udaipurData';
import PageHero from '../components/PageHero';
import Portal from '../components/Portal';
import './SubPages.css';

export default function ExplorePage() {
  return (
    <main>
      <PageHero
        eyebrow="Discover · Four Chapters"
        title={'Every door opens\nonto a different Udaipur.'}
        subtitle="Select any portal below to enter that mood of the city through its photograph."
        image="/media/pichola-sunset.jpg"
        alt="Lake Pichola sunset panorama"
      />

      <section className="sub-band section-deep">
        <div className="container">
          <div className="mag-grid">
            {PORTALS.map((portal, idx) => (
              <div key={portal.id} className={idx % 2 === 1 ? 'mag-card--offset' : ''}>
                <Portal portal={portal} layout="tall" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
