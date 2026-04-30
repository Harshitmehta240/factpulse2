import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* ── Styles ─────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700&display=swap');

  :root {
    --ink:    #0a0a0b;
    --cream:  #f5f0e8;
    --rust:   #c84b2f;
    --gold:   #d4a843;
    --muted:  #6b6460;
    --border: #ddd8d0;
    --white:  #ffffff;
  }

  /* hide native scrollbar */
  .fp-cat-scroll::-webkit-scrollbar { display: none; }
  .fp-cat-scroll { -ms-overflow-style: none; scrollbar-width: none; }

  /* pill button */
  .fp-cat-pill {
    position: relative;
    flex-shrink: 0;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 7px 18px;
    background: transparent;
    border: 1.5px solid var(--border);
    color: var(--muted);
    cursor: pointer;
    white-space: nowrap;
    transition: color 0.18s, border-color 0.18s, background 0.18s;
    outline: none;
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .fp-cat-pill:hover {
    color: var(--rust);
    border-color: var(--rust);
    background: rgba(200,75,47,0.04);
  }
  .fp-cat-pill.active {
    background: var(--ink);
    border-color: var(--ink);
    color: var(--white);
  }
  /* active indicator dot */
  .fp-cat-pill.active::before {
    content: '';
    width: 5px; height: 5px;
    border-radius: 50%;
    background: var(--rust);
    display: inline-block;
    flex-shrink: 0;
  }

  /* scroll arrow buttons */
  .fp-scroll-btn {
    flex-shrink: 0;
    width: 32px; height: 32px;
    display: flex; align-items: center; justify-content: center;
    background: var(--white);
    border: 1.5px solid var(--border);
    cursor: pointer;
    color: var(--ink);
    transition: background 0.15s, color 0.15s, border-color 0.15s, opacity 0.2s;
  }
  .fp-scroll-btn:hover { background: var(--ink); color: var(--white); border-color: var(--ink); }
  .fp-scroll-btn:disabled { opacity: 0; pointer-events: none; }

  /* count badge */
  .fp-cat-count {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.6rem;
    font-weight: 700;
    color: var(--muted);
    letter-spacing: 0.08em;
    align-self: center;
    flex-shrink: 0;
    white-space: nowrap;
  }

  /* fade edges */
  .fp-cat-fade-left {
    position: absolute; left: 0; top: 0; bottom: 0; width: 48px;
    background: linear-gradient(to right, var(--cream), transparent);
    pointer-events: none; z-index: 1;
    transition: opacity 0.2s;
  }
  .fp-cat-fade-right {
    position: absolute; right: 0; top: 0; bottom: 0; width: 48px;
    background: linear-gradient(to left, var(--cream), transparent);
    pointer-events: none; z-index: 1;
    transition: opacity 0.2s;
  }

  /* section label */
  .fp-cat-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    white-space: nowrap;
    flex-shrink: 0;
    padding-right: 12px;
    border-right: 1.5px solid var(--border);
    margin-right: 4px;
    align-self: center;
  }
`;

/* category icons map */
const ICONS = {
  All:        '◉',
  Politics:   '⚖',
  Business:   '📈',
  Sports:     '🏅',
  Tech:       '⚙',
  World:      '🌐',
  Science:    '🔬',
  Health:     '❤',
  'Fact Check': '✓',
  Entertainment: '🎬',
  Education:  '📚',
  Crime:      '🔎',
};

const CategoryBar = ({ categories = [], activeCategory, onCategoryChange }) => {
  const scrollRef  = useRef(null);
  const [canLeft,  setCanLeft]  = useState(false);
  const [canRight, setCanRight] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [categories]);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 220, behavior: 'smooth' });
  };

  /* scroll active pill into view */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const active = el.querySelector('.fp-cat-pill.active');
    if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [activeCategory]);

  return (
    <>
      <style>{css}</style>

      <div style={{
        maxWidth: 1320, margin: '0 auto',
        padding: '0 1.5rem',
        display: 'flex', alignItems: 'center', gap: 10,
        height: 52,
      }}>

        {/* Label */}
        <span className="fp-cat-label">Topics</span>

        {/* Left arrow */}
        <button
          className="fp-scroll-btn"
          onClick={() => scroll(-1)}
          disabled={!canLeft}
          aria-label="Scroll left"
        >
          <ChevronLeft size={15} />
        </button>

        {/* Scroll container with fade edges */}
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
          <div className="fp-cat-fade-left" style={{ opacity: canLeft ? 1 : 0 }} />
          <div className="fp-cat-fade-right" style={{ opacity: canRight ? 1 : 0 }} />

          <div
            ref={scrollRef}
            className="fp-cat-scroll"
            style={{ display: 'flex', gap: 6, overflowX: 'auto', alignItems: 'center', padding: '8px 0' }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`fp-cat-pill${activeCategory === cat ? ' active' : ''}`}
              >
                {ICONS[cat] && (
                  <span style={{ fontSize: '0.75rem', lineHeight: 1 }}>{ICONS[cat]}</span>
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Right arrow */}
        <button
          className="fp-scroll-btn"
          onClick={() => scroll(1)}
          disabled={!canRight}
          aria-label="Scroll right"
        >
          <ChevronRight size={15} />
        </button>

        {/* Article count */}
        <span className="fp-cat-count" style={{ paddingLeft: 12, borderLeft: '1.5px solid var(--border)' }}>
          {categories.length} Topics
        </span>
      </div>
    </>
  );
};

export default CategoryBar;