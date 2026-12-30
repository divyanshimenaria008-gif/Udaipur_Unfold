import { useMemo, useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';
import {
  EXPERIENCES,
  FEATURED_CAFES_PHOTOS,
  HIDDEN_GEMS,
  UDAIPUR_LANDMARKS,
} from '../data/scrapbookData';
import './SubPages.css';

const DURATIONS = ['1 Evening', '2 Days', '3+ Days'];
const MOODS = ['Palaces', 'Hills & Lakes', 'Cafés', 'Everything'];

const CATALOG = [
  ...UDAIPUR_LANDMARKS.slice(0, 4).map((l) => ({ id: l.slug, name: l.name, type: 'Landmark', image: l.image })),
  ...HIDDEN_GEMS.slice(0, 4).map((g) => ({ id: g.id, name: g.name, type: 'Hidden Gem', image: g.image })),
  ...FEATURED_CAFES_PHOTOS.map((c) => ({ id: c.id, name: c.name, type: 'Café', image: c.image })),
  ...EXPERIENCES.slice(0, 2).map((e) => ({ id: e.id, name: e.title, type: 'Experience', image: e.image })),
];

export default function PlannerPage() {
  const [duration, setDuration] = useState(DURATIONS[1]);
  const [mood, setMood] = useState(MOODS[3]);
  const [selectedIds, setSelectedIds] = useState(['city-palace', 'bahubali-hills', 'ahar-cenotaphs']);
  const [copied, setCopied] = useState(false);

  const selectedItems = useMemo(
    () => CATALOG.filter((item) => selectedIds.includes(item.id)),
    [selectedIds]
  );

  const toggle = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const copyPlan = async () => {
    const text = [
      `UDAIPUR UNFOLDED — ${duration} · ${mood}`,
      ...selectedItems.map((it, i) => `${i + 1}. ${it.name} (${it.type})`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="page-blush">
      <header className="sp-hero">
        <div className="container sp-hero__inner">
          <span className="sticker sticker--yellow">Stay Notes</span>
          <h1 className="display-xl">Plan Your Trip</h1>
        </div>
      </header>

      <section className="sp-band" style={{ paddingTop: '0.5rem', paddingBottom: '5rem' }}>
        <div className="container planner-layout">
          <div>
            <div style={{ marginBottom: '2rem' }}>
              <span className="sticker sticker--rose">Duration</span>
              <div className="planner-chips">
                {DURATIONS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDuration(d)}
                    className={`planner-chip ${duration === d ? 'planner-chip--active' : ''}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <span className="sticker sticker--lavender">Mood</span>
              <div className="planner-chips">
                {MOODS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMood(m)}
                    className={`planner-chip ${mood === m ? 'planner-chip--active' : ''}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="sticker sticker--peach">Stops</span>
              <div className="planner-picks">
                {CATALOG.map((item) => {
                  const active = selectedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggle(item.id)}
                      className={`planner-pick ${active ? 'planner-pick--active' : ''}`}
                      aria-pressed={active}
                    >
                      <img src={item.image} alt={item.name} />
                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.type}</span>
                      </div>
                      {active && <Check size={16} style={{ color: 'var(--strawberry-deep)' }} />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="planner-diary tape tape--yellow">
            <span className="sticker sticker--rose">My List</span>
            <h2 className="display-md" style={{ marginTop: '0.75rem' }}>{duration}</h2>
            <p className="hand-note">{mood}</p>
            <ul>
              {selectedItems.map((item) => (
                <li key={item.id}>
                  <div>
                    <strong style={{ fontFamily: 'var(--font-display)', display: 'block' }}>{item.name}</strong>
                    <span style={{ fontSize: '0.74rem', color: 'var(--cocoa-soft)' }}>{item.type}</span>
                  </div>
                  <button type="button" onClick={() => toggle(item.id)} aria-label={`Remove ${item.name}`} style={{ color: 'var(--strawberry-deep)' }}>
                    <Trash2 size={15} />
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className="btn-cute" style={{ width: '100%', justifyContent: 'center' }} onClick={copyPlan} disabled={selectedItems.length === 0}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? 'Copied!' : 'Copy List'}</span>
            </button>
          </aside>
        </div>
      </section>
    </main>
  );
}
