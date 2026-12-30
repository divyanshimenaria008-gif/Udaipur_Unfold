import { STORIES } from '../data/udaipurData';
import PageHero from '../components/PageHero';
import ImageReveal from '../components/ImageReveal';
import './SubPages.css';

export default function StoriesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Editorial Dispatches"
        title={'Notes from the edge\nof the water.'}
        subtitle="Short essays on light, detours, meals, and the quieter tempo of Udaipur."
        image="/media/lakeside-mural-walk.jpg"
        alt="Golden-hour lakeside mural walkway in Udaipur"
      />

      <section className="sub-band section-ivory">
        <div className="container">
          <div className="mag-grid">
            {STORIES.map((story, idx) => (
              <article
                key={story.id}
                className={`mag-card ${idx % 2 === 1 ? 'mag-card--offset' : ''}`}
              >
                <ImageReveal src={story.image} alt={story.title} aspectRatio="3 / 4" />
                <div className="mag-card__meta">
                  <span>{story.issue}</span>
                  <span>{story.readTime}</span>
                </div>
                <h2 className="mag-card__title" style={{ color: 'var(--charcoal)' }}>
                  {story.title}
                </h2>
                <p className="editorial-lead" style={{ color: 'var(--forest-green)' }}>
                  {story.subtitle}
                </p>
                <p className="body-copy">{story.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
