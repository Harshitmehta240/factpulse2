import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { newsData, categories } from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import NewsCard from '../components/NewsCard';
import {
  TrendingUp, Flame, Clock, ChevronRight, Filter,
  Grid, List, SlidersHorizontal, Search, ArrowUpRight,
  ShieldCheck, X, ChevronDown
} from 'lucide-react';

/* ── Styles ──────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');

  :root {
    --ink:    #0a0a0b;
    --cream:  #f5f0e8;
    --rust:   #c84b2f;
    --rust2:  #e8593a;
    --gold:   #d4a843;
    --muted:  #6b6460;
    --border: #ddd8d0;
    --white:  #ffffff;
  }

  /* ── Reveal ── */
  @keyframes cat-up {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .cat-reveal { opacity: 0; animation: cat-up 0.55s ease forwards; }

  /* ── Hero bar ── */
  .cat-hero {
    background: var(--ink);
    position: relative;
    overflow: hidden;
  }

  /* ── Category pill ── */
  .cat-pill {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.72rem; font-weight: 700;
    letter-spacing: 0.1em; text-transform: uppercase;
    padding: 7px 16px;
    border: 1.5px solid var(--border);
    background: transparent; color: var(--ink);
    cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
    white-space: nowrap;
    text-decoration: none;
    display: inline-block;
  }
  .cat-pill:hover  { background: var(--ink); color: var(--white); border-color: var(--ink); }
  .cat-pill.active { background: var(--rust); color: var(--white); border-color: var(--rust); }

  /* ── Sort / filter btn ── */
  .cat-ctrl-btn {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.72rem; font-weight: 700;
    letter-spacing: 0.1em; text-transform: uppercase;
    padding: 8px 16px;
    background: var(--white); color: var(--ink);
    border: 1.5px solid var(--border);
    cursor: pointer;
    display: inline-flex; align-items: center; gap: 6px;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }
  .cat-ctrl-btn:hover  { border-color: var(--ink); }
  .cat-ctrl-btn.active { background: var(--ink); color: var(--white); border-color: var(--ink); }

  /* ── View toggle ── */
  .cat-view-btn {
    background: none; border: 1.5px solid var(--border);
    padding: 8px 10px; cursor: pointer; color: var(--muted);
    display: inline-flex; align-items: center; justify-content: center;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }
  .cat-view-btn.active { background: var(--ink); color: var(--white); border-color: var(--ink); }

  /* ── List card ── */
  .cat-list-card {
    display: flex; gap: 20px;
    background: var(--white);
    border: 1px solid var(--border);
    text-decoration: none; color: inherit;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    position: relative; overflow: hidden;
  }
  .cat-list-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 16px 32px rgba(0,0,0,0.09);
  }
  .cat-list-card::before {
    content: '';
    position: absolute; left: 0; top: 0; bottom: 0;
    width: 3px; background: var(--rust);
    transform: scaleY(0); transform-origin: bottom;
    transition: transform 0.3s ease;
  }
  .cat-list-card:hover::before { transform: scaleY(1); }

  /* ── Featured strip card ── */
  .cat-featured-card {
    position: relative; overflow: hidden;
    cursor: pointer; text-decoration: none; color: inherit;
    display: block;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .cat-featured-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.14); }
  .cat-featured-card img { transition: transform 0.65s cubic-bezier(0.22,1,0.36,1); }
  .cat-featured-card:hover img { transform: scale(1.06); }

  /* ── Credibility dot ── */
  .cred-dot {
    display: inline-block;
    width: 8px; height: 8px; border-radius: 50%;
    flex-shrink: 0;
  }

  /* ── Live pulse ── */
  @keyframes live-p { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.5)} }
  .live-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: var(--rust); display: inline-block;
    animation: live-p 1.4s ease infinite;
  }

  /* ── Pagination ── */
  .cat-page-btn {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.78rem; font-weight: 700;
    padding: 8px 16px;
    background: var(--white); color: var(--ink);
    border: 1.5px solid var(--border);
    cursor: pointer; letter-spacing: 0.06em;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }
  .cat-page-btn:hover  { background: var(--ink); color: var(--white); border-color: var(--ink); }
  .cat-page-btn.active { background: var(--rust); color: var(--white); border-color: var(--rust); }
  .cat-page-btn:disabled { opacity: 0.35; cursor: not-allowed; }

  /* ── Filter dropdown ── */
  @keyframes cat-drop { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
  .cat-filter-panel {
    position: absolute; top: calc(100% + 8px); right: 0;
    background: var(--white); border: 1px solid var(--border);
    border-top: 3px solid var(--rust);
    min-width: 220px; z-index: 50;
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    animation: cat-drop 0.2s ease;
  }

  /* ── Stat card ── */
  .cat-stat {
    background: var(--white); border: 1px solid var(--border);
    padding: 1.25rem; display: flex; flex-direction: column; gap: 4px;
    border-top: 3px solid var(--rust);
  }

  /* ── Search bar ── */
  .cat-search {
    background: var(--white);
    border: 1.5px solid var(--border);
    display: flex; align-items: center; gap: 10px;
    padding: 0 14px;
    transition: border-color 0.2s;
  }
  .cat-search:focus-within { border-color: var(--rust); }
  .cat-search input {
    flex: 1; background: none; border: none;
    font-family: 'DM Sans'; font-size: 0.85rem; color: var(--ink);
    padding: 10px 0; outline: none;
  }
  .cat-search input::placeholder { color: var(--muted); }

  /* ── Ornament ── */
  .cat-ornament {
    display: flex; align-items: center; gap: 1rem;
    color: var(--muted); font-size: 0.65rem;
    letter-spacing: 0.2em; text-transform: uppercase;
  }
  .cat-ornament::before, .cat-ornament::after {
    content: ''; flex: 1; height: 1px; background: var(--border);
  }

  /* ── No results ── */
  .cat-empty {
    text-align: center; padding: 5rem 2rem;
    font-family: 'DM Sans'; color: var(--muted);
  }
`;

const SORT_OPTIONS = ['Newest', 'Trending', 'Most Credible', 'Oldest'];
const CRED_FILTERS = ['All', 'Verified (95%+)', 'Likely True (85%+)', 'Disputed'];
const PER_PAGE = 9;

/* category accent colors */
const CAT_COLORS = {
  Politics:   '#1d4ed8',
  Business:   '#059669',
  Sports:     '#7c3aed',
  Tech:       '#0891b2',
  'Fact Check': '#c84b2f',
  World:      '#92400e',
  Health:     '#be185d',
  Science:    '#0f766e',
  All:        '#0a0a0b',
};

/* ── Section Header ── */
const SectionHead = ({ label, sub }) => (
  <div style={{ borderTop: '3px solid var(--ink)', borderBottom: '1px solid var(--border)', padding: '6px 0', marginBottom: '1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
    <h2 style={{ fontFamily: "'Bebas Neue'", fontSize: '2rem', color: 'var(--ink)', letterSpacing: '0.06em', lineHeight: 1 }}>{label}</h2>
    {sub && <span style={{ fontFamily: "'DM Sans'", fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)' }}>{sub}</span>}
  </div>
);

/* ── Featured Card (top strip) ── */
const FeaturedCard = ({ article, delay = 0 }) => (
  <Link
    to={`/news/${article.id}`}
    className="cat-featured-card cat-reveal"
    style={{ animationDelay: `${delay}s` }}
  >
    <div style={{ position: 'relative', height: 260, overflow: 'hidden' }}>
      <img src={article.image} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,11,0.9) 0%, rgba(10,10,11,0.3) 50%, transparent 100%)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0 }}>
        <span style={{ background: 'var(--rust)', color: '#fff', fontFamily: "'DM Sans'", fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '3px 10px', display: 'block' }}>
          {article.category}
        </span>
      </div>
      {article.isLive && (
        <div style={{ position: 'absolute', top: 0, right: 0, background: '#dc2626', color: '#fff', fontFamily: "'DM Sans'", fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.14em', padding: '3px 10px', display: 'flex', alignItems: 'center', gap: 5 }}>
          <span className="live-dot" style={{ width: 6, height: 6 }} /> LIVE
        </div>
      )}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.25rem' }}>
        <h3 style={{ fontFamily: "'Playfair Display'", fontSize: '1.05rem', fontWeight: 700, color: '#fff', lineHeight: 1.35, marginBottom: 8 }}>
          {article.title}
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: "'DM Sans'", fontSize: '0.68rem', color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Clock size={10} /> {article.readTime || '3 min'}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'DM Sans'", fontSize: '0.65rem', fontWeight: 700, color: article.credibilityScore >= 95 ? '#4ade80' : '#fbbf24' }}>
            <ShieldCheck size={11} /> {article.credibilityScore}%
          </span>
        </div>
      </div>
    </div>
  </Link>
);

/* ── List View Card ── */
const ListCard = ({ article, index }) => (
  <Link
    to={`/news/${article.id}`}
    className="cat-list-card cat-reveal"
    style={{ animationDelay: `${index * 0.05}s` }}
  >
    <div style={{ width: 130, flexShrink: 0, overflow: 'hidden' }}>
      <img src={article.image} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }} />
    </div>
    <div style={{ flex: 1, padding: '1rem 1rem 1rem 0', display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontFamily: "'DM Sans'", fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--rust)' }}>
          {article.category}
        </span>
        {article.isLive && (
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'DM Sans'", fontSize: '0.6rem', fontWeight: 700, color: '#dc2626' }}>
            <span className="live-dot" style={{ width: 5, height: 5 }} /> LIVE
          </span>
        )}
      </div>
      <h3 style={{ fontFamily: "'Playfair Display'", fontSize: '0.95rem', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.4 }}>
        {article.title}
      </h3>
      <p style={{ fontFamily: "'DM Sans'", fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {article.description}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 'auto' }}>
        <span style={{ fontFamily: "'DM Sans'", fontSize: '0.68rem', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Clock size={10} /> {article.readTime || '3 min read'}
        </span>
        <span style={{
          fontFamily: "'DM Sans'", fontSize: '0.65rem', fontWeight: 700,
          color: article.credibilityScore >= 95 ? '#16a34a' : article.credibilityScore >= 85 ? '#ca8a04' : '#dc2626',
          display: 'flex', alignItems: 'center', gap: 3
        }}>
          <ShieldCheck size={10} /> {article.credibilityScore}% Credible
        </span>
        <ArrowUpRight size={14} color="var(--rust)" style={{ marginLeft: 'auto' }} />
      </div>
    </div>
  </Link>
);

/* ════════════════════════════════════════════
   CATEGORY PAGE
════════════════════════════════════════════ */
const CategoryPage = () => {
  const { slug } = useParams();
  const navigate  = useNavigate();

  // derive active category from URL slug
  const activeCategory = categories.find(c => c.toLowerCase().replace(/\s+/g, '-') === slug) || slug || 'All';

  const [sort, setSort]           = useState('Newest');
  const [credFilter, setCredFilter] = useState('All');
  const [viewMode, setViewMode]   = useState('grid'); // 'grid' | 'list'
  const [searchQ, setSearchQ]     = useState('');
  const [page, setPage]           = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef(null);

  // close filter on outside click
  useEffect(() => {
    const h = e => { if (filterRef.current && !filterRef.current.contains(e.target)) setFilterOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  // reset page on category/filter change
  useEffect(() => { setPage(1); }, [activeCategory, sort, credFilter, searchQ]);

  // Filter + sort
  const filtered = newsData
    .filter(a => {
      const catMatch  = activeCategory === 'All' || a.category === activeCategory;
      const credMatch = credFilter === 'All'
        ? true
        : credFilter === 'Verified (95%+)'   ? a.credibilityScore >= 95
        : credFilter === 'Likely True (85%+)' ? a.credibilityScore >= 85
        : a.credibilityScore < 85;
      const searchMatch = !searchQ || a.title.toLowerCase().includes(searchQ.toLowerCase()) || a.description?.toLowerCase().includes(searchQ.toLowerCase());
      return catMatch && credMatch && searchMatch;
    })
    .sort((a, b) => {
      if (sort === 'Most Credible') return b.credibilityScore - a.credibilityScore;
      if (sort === 'Oldest')        return new Date(a.date) - new Date(b.date);
      if (sort === 'Trending')      return (b.views || 0) - (a.views || 0);
      return new Date(b.date) - new Date(a.date); // Newest
    });

  const totalPages  = Math.ceil(filtered.length / PER_PAGE);
  const paginated   = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const featured    = filtered.slice(0, 3);
  const accentColor = CAT_COLORS[activeCategory] || 'var(--rust)';

  // Stats
  const verified = filtered.filter(a => a.credibilityScore >= 95).length;
  const liveCount = filtered.filter(a => a.isLive).length;

  return (
    <>
      <style>{css}</style>
      <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>
        <Navbar />

        {/* ── HERO BANNER ───────────────────────────── */}
        <div className="cat-hero" style={{ borderBottom: `4px solid ${accentColor}` }}>
          {/* BG decorative text */}
          <div style={{ position: 'absolute', right: '3rem', top: '50%', transform: 'translateY(-50%)', fontFamily: "'Bebas Neue'", fontSize: '10rem', color: 'rgba(255,255,255,0.04)', lineHeight: 1, userSelect: 'none', pointerEvents: 'none', letterSpacing: '0.06em' }}>
            {activeCategory.toUpperCase()}
          </div>

          {/* Diagonal accent */}
          <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: `linear-gradient(to left, ${accentColor}18, transparent)`, pointerEvents: 'none' }} />

          <div style={{ maxWidth: 1320, margin: '0 auto', padding: '3rem 1.5rem', position: 'relative' }}>
            {/* Breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: '1.25rem' }}>
              <Link to="/" style={{ fontFamily: "'DM Sans'", fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>Home</Link>
              <ChevronRight size={12} color="rgba(255,255,255,0.3)" />
              <span style={{ fontFamily: "'DM Sans'", fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>
                {activeCategory}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
              <div>
                {/* Category label */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <span style={{ background: accentColor, display: 'inline-block', width: 4, height: 36 }} />
                  <span style={{ fontFamily: "'DM Sans'", fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>Section</span>
                </div>
                <h1 className="cat-reveal" style={{ fontFamily: "'Bebas Neue'", fontSize: 'clamp(3rem, 6vw, 5rem)', color: '#fff', lineHeight: 1, letterSpacing: '0.06em', animationDelay: '0.05s' }}>
                  {activeCategory}
                </h1>
                <p className="cat-reveal" style={{ fontFamily: "'DM Sans'", fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginTop: 8, animationDelay: '0.1s' }}>
                  {filtered.length} stories · {verified} verified · {liveCount > 0 && `${liveCount} live`}
                </p>
              </div>

              {/* Stats row */}
              <div className="cat-reveal" style={{ display: 'flex', gap: '1rem', animationDelay: '0.15s' }}>
                {[
                  { label: 'Total Stories', value: filtered.length },
                  { label: 'Verified', value: verified },
                  { label: 'Live Now', value: liveCount },
                ].map(({ label, value }) => (
                  <div key={label} className="cat-stat" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderTop: `3px solid ${accentColor}`, minWidth: 90 }}>
                    <span style={{ fontFamily: "'Bebas Neue'", fontSize: '2rem', color: '#fff', lineHeight: 1 }}>{value}</span>
                    <span style={{ fontFamily: "'DM Sans'", fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── CATEGORY NAV STRIP ───────────────────── */}
        <div style={{ background: 'var(--white)', borderBottom: '1px solid var(--border)', overflowX: 'auto', position: 'sticky', top: 68, zIndex: 30 }}>
          <div style={{ maxWidth: 1320, margin: '0 auto', padding: '12px 1.5rem', display: 'flex', gap: 8, minWidth: 'max-content' }}>
            {['All', ...categories].map(cat => {
              const catSlug = cat.toLowerCase().replace(/\s+/g, '-');
              return (
                <Link
                  key={cat}
                  to={cat === 'All' ? '/' : `/category/${catSlug}`}
                  className={`cat-pill${cat === activeCategory ? ' active' : ''}`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>
        </div>

        <main style={{ maxWidth: 1320, margin: '0 auto', padding: '3rem 1.5rem' }}>

          {/* ── FEATURED STRIP ───────────────────── */}
          {featured.length > 0 && (
            <section style={{ marginBottom: '3.5rem' }}>
              <SectionHead label="Featured Stories" sub={`Top picks in ${activeCategory}`} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
                {featured.map((a, i) => <FeaturedCard key={a.id} article={a} delay={i * 0.08} />)}
              </div>
            </section>
          )}

          {/* ── ORNAMENT ── */}
          <div className="cat-ornament" style={{ marginBottom: '3rem' }}>◆ All Stories ◆</div>

          {/* ── CONTROLS BAR ─────────────────────── */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', gap: '1rem', flexWrap: 'wrap' }}>

            {/* Search */}
            <div className="cat-search" style={{ flex: 1, minWidth: 200, maxWidth: 340 }}>
              <Search size={15} color="var(--muted)" />
              <input
                type="text"
                placeholder={`Search in ${activeCategory}…`}
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
              />
              {searchQ && (
                <button onClick={() => setSearchQ('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', display: 'flex' }}>
                  <X size={14} />
                </button>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {/* Sort */}
              <div style={{ position: 'relative' }} ref={filterRef}>
                <button className={`cat-ctrl-btn${filterOpen ? ' active' : ''}`} onClick={() => setFilterOpen(o => !o)}>
                  <SlidersHorizontal size={13} /> Sort: {sort} <ChevronDown size={12} style={{ transition: 'transform 0.2s', transform: filterOpen ? 'rotate(180deg)' : 'rotate(0)' }} />
                </button>
                {filterOpen && (
                  <div className="cat-filter-panel">
                    <div style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                      <p style={{ fontFamily: "'DM Sans'", fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', padding: '4px 16px' }}>Sort By</p>
                      {SORT_OPTIONS.map(o => (
                        <button key={o} onClick={() => { setSort(o); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '9px 16px', background: sort === o ? 'rgba(200,75,47,0.06)' : 'none', border: 'none', cursor: 'pointer', fontFamily: "'DM Sans'", fontSize: '0.82rem', fontWeight: 500, color: sort === o ? 'var(--rust)' : 'var(--ink)' }}>
                          {o} {sort === o && '✓'}
                        </button>
                      ))}
                    </div>
                    <div style={{ padding: '8px 0' }}>
                      <p style={{ fontFamily: "'DM Sans'", fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', padding: '4px 16px' }}>Credibility</p>
                      {CRED_FILTERS.map(o => (
                        <button key={o} onClick={() => { setCredFilter(o); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '9px 16px', background: credFilter === o ? 'rgba(200,75,47,0.06)' : 'none', border: 'none', cursor: 'pointer', fontFamily: "'DM Sans'", fontSize: '0.82rem', fontWeight: 500, color: credFilter === o ? 'var(--rust)' : 'var(--ink)' }}>
                          {o} {credFilter === o && '✓'}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* View toggle */}
              <div style={{ display: 'flex' }}>
                <button className={`cat-view-btn${viewMode === 'grid' ? ' active' : ''}`} onClick={() => setViewMode('grid')} title="Grid view">
                  <Grid size={15} />
                </button>
                <button className={`cat-view-btn${viewMode === 'list' ? ' active' : ''}`} onClick={() => setViewMode('list')} title="List view" style={{ borderLeft: 'none' }}>
                  <List size={15} />
                </button>
              </div>

              {/* Results count */}
              <span style={{ fontFamily: "'DM Sans'", fontSize: '0.72rem', color: 'var(--muted)', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
                {filtered.length} result{filtered.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>

          {/* ── ACTIVE FILTERS ───────────────────── */}
          {(credFilter !== 'All' || searchQ) && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1.25rem', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: "'DM Sans'", fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Active filters:</span>
              {credFilter !== 'All' && (
                <button onClick={() => setCredFilter('All')} style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'var(--ink)', color: '#fff', border: 'none', padding: '3px 10px', fontFamily: "'DM Sans'", fontSize: '0.68rem', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.06em' }}>
                  {credFilter} <X size={11} />
                </button>
              )}
              {searchQ && (
                <button onClick={() => setSearchQ('')} style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'var(--ink)', color: '#fff', border: 'none', padding: '3px 10px', fontFamily: "'DM Sans'", fontSize: '0.68rem', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.06em' }}>
                  "{searchQ}" <X size={11} />
                </button>
              )}
            </div>
          )}

          {/* ── NEWS CONTENT ─────────────────────── */}
          {paginated.length === 0 ? (
            <div className="cat-empty">
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: '4rem', color: 'var(--border)', letterSpacing: '0.06em', marginBottom: 12 }}>NO RESULTS</div>
              <p style={{ fontFamily: "'DM Sans'", fontSize: '0.9rem' }}>Try adjusting your search or filters.</p>
              <button onClick={() => { setSearchQ(''); setCredFilter('All'); }} style={{ marginTop: 20, background: 'var(--rust)', color: '#fff', border: 'none', padding: '10px 24px', fontFamily: "'DM Sans'", fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>
                Clear Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {paginated.map((article, i) => (
                <div key={article.id} className="cat-reveal" style={{ animationDelay: `${i * 0.05}s` }}>
                  <NewsCard article={article} />
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
              {paginated.map((article, i) => (
                <ListCard key={article.id} article={article} index={i} />
              ))}
            </div>
          )}

          {/* ── PAGINATION ───────────────────────── */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4, marginTop: '3rem' }}>
              <button className="cat-page-btn" onClick={() => setPage(p => p - 1)} disabled={page === 1}>
                ← Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} className={`cat-page-btn${page === p ? ' active' : ''}`} onClick={() => setPage(p)}>
                  {p}
                </button>
              ))}
              <button className="cat-page-btn" onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>
                Next →
              </button>
            </div>
          )}

        </main>

        <Footer />
      </div>
    </>
  );
};

export default CategoryPage;