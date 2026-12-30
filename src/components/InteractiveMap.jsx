import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { MAP_LOCATIONS } from '../data/scrapbookData';
import './InteractiveMap.css';

const FILTERS = [
  { id: 'all', label: 'All Pins' },
  { id: 'landmark', label: 'Palaces & Lakes' },
  { id: 'hidden', label: 'Hidden Gems' },
  { id: 'food', label: 'Cafés & Food' },
  { id: 'experience', label: 'Experiences' },
];

export default function InteractiveMap() {
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(MAP_LOCATIONS[0]);

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? MAP_LOCATIONS
        : MAP_LOCATIONS.filter((loc) => loc.mapCategory === filter),
    [filter]
  );

  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return undefined;

    const map = L.map(mapElRef.current, {
      center: [24.588, 73.68],
      zoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    filtered.forEach((loc) => {
      const isActive = selected?.id === loc.id;
      const icon = L.divIcon({
        className: '',
        html: `<div class="udaipur-marker udaipur-marker--${loc.mapCategory} ${isActive ? 'udaipur-marker--active' : ''}" title="${loc.name}">
          <span class="udaipur-marker__dot"></span>
        </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
      const marker = L.marker(loc.coords, { icon }).addTo(map);
      marker.on('click', () => {
        setSelected(loc);
        map.panTo(loc.coords, { animate: true, duration: 0.6 });
      });
      markersRef.current.push(marker);
    });
  }, [filtered, selected?.id]);

  useEffect(() => {
    if (!filtered.find((item) => item.id === selected?.id) && filtered.length) {
      setSelected(filtered[0]);
      mapRef.current?.panTo(filtered[0].coords, { animate: true, duration: 0.5 });
    }
  }, [filtered, selected?.id]);

  return (
    <div className="smap">
      <div className="smap__filters" role="tablist" aria-label="Filter map pins">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`planner-chip ${filter === f.id ? 'planner-chip--active' : ''}`}
          >
            {f.label}
          </button>
        ))}
        <span className="smap__count">{filtered.length} pins</span>
      </div>

      <div className="smap__grid">
        <div className="smap__canvas-wrap">
          <div ref={mapElRef} className="smap__canvas" aria-label="Interactive Udaipur atlas" />
          {selected && (
            <article className="smap__card">
              <img src={selected.image} alt={selected.name} />
              <div className="smap__card-body">
                <span className="sticker sticker--yellow">{selected.category}</span>
                <h3>{selected.name}</h3>
                <p>{selected.description}</p>
                <Link to={selected.link} className="sp-link">
                  <span>Open Page</span> <ArrowUpRight size={13} />
                </Link>
              </div>
            </article>
          )}
        </div>

        <aside className="smap__list">
          {filtered.map((loc) => (
            <button
              key={loc.id}
              type="button"
              onClick={() => {
                setSelected(loc);
                mapRef.current?.flyTo(loc.coords, loc.id === 'menar-wetland' ? 11 : 14, {
                  duration: 0.65,
                });
              }}
              className={`smap__row ${selected?.id === loc.id ? 'smap__row--active' : ''}`}
            >
              <MapPin size={14} style={{ color: 'var(--strawberry-pink)', flexShrink: 0 }} />
              <div>
                <strong>{loc.name}</strong>
                <span>{loc.category}</span>
              </div>
            </button>
          ))}
        </aside>
      </div>
    </div>
  );
}
