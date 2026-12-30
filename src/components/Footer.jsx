import { Link } from 'react-router-dom';
import { FlowerDoodle } from './ScrapDoodles';
import BrandLogo from './BrandLogo';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="cfooter">
      <div className="container">
        <div className="cfooter__top">
          <div>
            <Link to="/" className="cfooter__brand" aria-label="Udaipur Unfolded home">
              <BrandLogo variant="compact" animate={false} />
            </Link>
            <p className="hand-note" style={{ fontSize: '1.5rem' }}>
              a warm little Udaipur scrapbook
            </p>
          </div>

          <div className="cfooter__cols">
            <div>
              <h4>Pages</h4>
              <ul>
                <li><Link to="/udaipur">Landmarks</Link></li>
                <li><Link to="/hidden-gems">Hidden Gems</Link></li>
                <li><Link to="/cafes">Cafés &amp; Food</Link></li>
              </ul>
            </div>
            <div>
              <h4>More</h4>
              <ul>
                <li><Link to="/food">Food Trail</Link></li>
                <li><Link to="/experiences">Experiences</Link></li>
                <li><Link to="/map">Map</Link></li>
              </ul>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <FlowerDoodle size={34} petal="#EBAFC0" center="#F5D58B" />
              <span className="hand-note" style={{ color: 'var(--cocoa)', fontSize: '1.25rem' }}>
                see you by<br />the lake!
              </span>
            </div>
          </div>
        </div>

        <div className="cfooter__bottom">
          <span>Udaipur Unfolded · Mewar, Rajasthan</span>
          <span>Image credits in src/data/imageManifest.json</span>
        </div>
      </div>
    </footer>
  );
}
