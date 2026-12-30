import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { FlowerDoodle } from './ScrapDoodles';
import BrandLogo from './BrandLogo';
import './Navbar.css';

const PRIMARY_LINKS = [
  { label: 'Landmarks', to: '/udaipur' },
  { label: 'Hidden Gems', to: '/hidden-gems' },
  { label: 'Cafés & Food', to: '/cafes' },
  { label: 'Food Trail', to: '/food' },
  { label: 'Experiences', to: '/experiences' },
];

const MENU_ITEMS = [
  { num: '01', label: 'Cover', to: '/', preview: '/images/homepage/lake-pichola-sunset-hero.jpg' },
  { num: '02', label: 'Landmarks', to: '/udaipur', preview: '/images/udaipur/city-palace-day.jpg' },
  { num: '03', label: 'Hidden Gems', to: '/hidden-gems', preview: '/images/hidden-gems/bahubali-hills.jpg' },
  { num: '04', label: 'Cafés & Food', to: '/cafes', preview: '/images/cafes/sangria-rooftop-lounge.jpg' },
  { num: '05', label: 'Food Trail', to: '/food', preview: '/images/food/dal-baati-churma-thali.jpg' },
  { num: '06', label: 'Experiences', to: '/experiences', preview: '/images/experiences/dharohar-folk-dance.jpg' },
  { num: '07', label: 'Map', to: '/map', preview: '/images/hidden-gems/ahar-cenotaphs.jpg' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(MENU_ITEMS[0].preview);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`lnav ${scrolled ? 'lnav--scrolled' : ''}`}>
        <div className="lnav__bar">
          <Link to="/" className="lnav__brand" aria-label="Udaipur Unfolded home">
            <BrandLogo variant="compact" animate />
          </Link>

          <nav className="lnav__links" aria-label="Primary navigation">
            {PRIMARY_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `lnav__link ${isActive ? 'lnav__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="lnav__right">
            <Link to="/map" className="lnav__map-pill">
              Map
            </Link>
            <button
              type="button"
              className="lnav__menu-btn"
              onClick={() => setOpen((p) => !p)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`lmenu ${open ? 'lmenu--open' : ''}`} aria-hidden={!open}>
        <div className="lmenu__inner container">
          <div className="lmenu__list">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.85rem' }}>
              <FlowerDoodle size={26} petal="#EBAFC0" center="#F5D58B" />
              <span className="hand-note" style={{ fontSize: '1.6rem' }}>jump to a page</span>
            </div>

            {MENU_ITEMS.map((it) => (
              <Link
                key={it.to}
                to={it.to}
                className="lmenu__item"
                onMouseEnter={() => setPreview(it.preview)}
                onFocus={() => setPreview(it.preview)}
                onClick={() => setOpen(false)}
              >
                <span className="lmenu__num">{it.num}</span>
                <span className="lmenu__label">{it.label}</span>
              </Link>
            ))}
          </div>

          <aside className="lmenu__preview" aria-hidden="true">
            <div className="polaroid tape tape--yellow lmenu__polaroid">
              <img key={preview} src={preview} alt="" />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
