import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, User, ShieldCheck, Bookmark, Share2, ArrowUpRight, Eye } from 'lucide-react';

/* ── Styles ─────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,700;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');

  :root {
    --ink:    #0a0a0b;
    --cream:  #f5f0e8;
    --rust:   #c84b2f;
    --gold:   #d4a843;
    --muted:  #6b6460;
    --border: #ddd8d0;
    --white:  #ffffff;
  }

  .fp-card {
    background: var(--white);
    border: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    height: 100%;
    cursor: pointer;
    position: relative;
    transition: transform 0.3s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s ease;
    overflow: hidden;
  }
  .fp-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 24px 48px rgba(0,0,0,0.13);
  }

  /* image zoom */
  .fp-card-img {
    width: 100%; height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.65s cubic-bezier(0.22,1,0.36,1);
  }
  .fp-card:hover .fp-card-img { transform: scale(1.07); }

  /* overlay */
  .fp-card-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(10,10,11,0.6) 0%, transparent 60%);
    opacity: 0;
    transition: opacity 0.35s ease;
  }
  .fp-card:hover .fp-card-overlay { opacity: 1; }

  /* bookmark */
  .fp-bookmark {
    position: absolute; bottom: 14px; right: 14px;
    width: 34px; height: 34px;
    background: var(--white);
    border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 0.25s ease, transform 0.25s ease, background 0.2s;
  }
  .fp-card:hover .fp-bookmark { opacity: 1; transform: translateY(0); }
  .fp-bookmark:hover { background: var(--rust); color: var(--white) !important; }
  .fp-bookmark.saved { opacity: 1; transform: translateY(0); background: var(--rust); color: var(--white) !important; }

  /* read more arrow */
  .fp-read-arrow {
    display: inline-flex; align-items: center; gap: 4px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.72rem; font-weight: 700;
    letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--rust); text-decoration: none;
    transition: gap 0.2s;
  }
  .fp-read-arrow:hover { gap: 8px; }

  /* share btn */
  .fp-share {
    background: none; border: none; cursor: pointer;
    display: flex; align-items: center; gap: 5px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.72rem; font-weight: 600;
    letter-spacing: 0.08em; text-transform: uppercase;
    color: var(--muted);
    padding: 0;
    transition: color 0.2s;
  }
  .fp-share:hover { color: var(--rust); }

  /* live pulse */
  @keyframes fp-live { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.6)} }
  .fp-live-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: #fff; display: inline-block;
    animation: fp-live 1.4s ease infinite;
  }

  /* credibility bar */
  @keyframes fp-bar { from{width:0} to{width:var(--w)} }
  .fp-cred-bar-fill {
    height: 100%;
    animation: fp-bar 1s ease 0.2s both;
    width: var(--w);
  }

  /* share toast */
  @keyframes fp-toast { 0%{opacity:0;transform:translateY(6px)} 20%{opacity:1;transform:translateY(0)} 80%{opacity:1} 100%{opacity:0} }
  .fp-toast {
    position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%);
    background: var(--ink); color: #fff;
    font-family: 'DM Sans'; font-size: 0.72rem; font-weight: 600;
    letter-spacing: 0.08em; white-space: nowrap;
    padding: 6px 16px;
    animation: fp-toast 2s ease forwards;
    z-index: 10; pointer-events: none;
  }

  /* category stamp */
  .fp-cat {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.62rem; font-weight: 700;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 3px 10px;
    background: var(--ink); color: var(--white);
  }

  /* title */
  .fp-title {
    font-family: 'Playfair Display', serif;
    font-size: 1rem; font-weight: 700;
    line-height: 1.35; color: var(--ink);
    text-decoration: none; display: block;
    transition: color 0.2s;
  }
  .fp-card:hover .fp-title { color: var(--rust); }

  /* desc */
  .fp-desc {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem; color: var(--muted);
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* meta */
  .fp-meta {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.7rem; color: var(--muted); font-weight: 500;
    display: flex; align-items: center; gap: 5px;
  }
`;

/* ── Credibility bar ─── */
const CredBar = ({ score }) => {
  const color = score >= 95 ? '#16a34a' : score >= 85 ? '#d4a843' : '#dc2626';
  const label = score >= 95 ? 'Verified' : score >= 85 ? 'Likely True' : 'Disputed';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5, flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: "'DM Sans'", fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color }}>
          <ShieldCheck size={11} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
          {label}
        </span>
        <span style={{ fontFamily: "'DM Sans'", fontSize: '0.65rem', fontWeight: 700, color, letterSpacing: '0.04em' }}>
          {score}%
        </span>
      </div>
      <div style={{ height: 3, background: 'var(--border)', overflow: 'hidden' }}>
        <div
          className="fp-cred-bar-fill"
          style={{ '--w': `${score}%`, background: color }}
        />
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   NEWS CARD
═══════════════════════════════════════════ */
const NewsCard = ({ article }) => {
  const [saved, setSaved]     = useState(false);
  const [toast, setToast]     = useState(false);

  if (!article) return null;

  const handleShare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({ title: article.title, url: `/news/${article.id}` }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.origin + `/news/${article.id}`).catch(() => {});
      setToast(true);
      setTimeout(() => setToast(false), 2000);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved(s => !s);
  };

  return (
    <>
      <style>{css}</style>
      <div className="fp-card">

        {/* ── IMAGE ── */}
        <div style={{ position: 'relative', height: 200, overflow: 'hidden', flexShrink: 0 }}>
          <img src={article.image} alt={article.title} className="fp-card-img" />
          <div className="fp-card-overlay" />

          {/* Category stamp */}
          <div style={{ position: 'absolute', top: 0, left: 0 }}>
            <span className="fp-cat">{article.category}</span>
          </div>

          {/* LIVE badge */}
          {article.isLive && (
            <div style={{
              position: 'absolute', top: 0, right: 0,
              background: '#dc2626', color: '#fff',
              fontFamily: "'DM Sans'", fontSize: '0.62rem', fontWeight: 700,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              padding: '3px 10px',
              display: 'flex', alignItems: 'center', gap: 5
            }}>
              <span className="fp-live-dot" /> LIVE
            </div>
          )}

          {/* Eye / read count */}
          {article.views && (
            <div style={{
              position: 'absolute', bottom: 10, left: 12,
              display: 'flex', alignItems: 'center', gap: 4,
              fontFamily: "'DM Sans'", fontSize: '0.68rem', fontWeight: 600,
              color: 'rgba(255,255,255,0.85)',
              opacity: 0, transition: 'opacity 0.3s',
            }}
              className="fp-views"
            >
              <Eye size={12} /> {article.views}
            </div>
          )}

          {/* Bookmark */}
          <button
            className={`fp-bookmark${saved ? ' saved' : ''}`}
            onClick={handleSave}
            aria-label={saved ? 'Unsave' : 'Save article'}
            style={{ color: saved ? '#fff' : 'var(--ink)' }}
          >
            <Bookmark size={15} fill={saved ? '#fff' : 'none'} />
          </button>

          {/* Share toast */}
          {toast && <div className="fp-toast">Link copied!</div>}
        </div>

        {/* ── CONTENT ── */}
        <div style={{ padding: '1.1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>

          {/* Meta row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="fp-meta">
              <User size={11} /> {article.author || 'FactPulse Desk'}
            </span>
            <span className="fp-meta">
              <Clock size={11} /> {article.readTime || '3 min read'}
            </span>
          </div>

          {/* Title */}
          <Link to={`/news/${article.id}`} className="fp-title">
            {article.title}
          </Link>

          {/* Description */}
          <p className="fp-desc">{article.description}</p>

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* Footer */}
          <div style={{
            borderTop: '1px solid var(--border)',
            paddingTop: '0.85rem',
            display: 'flex', alignItems: 'center', gap: 12
          }}>
            {/* Credibility */}
            <CredBar score={article.credibilityScore ?? 97} />

            {/* Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
              <button className="fp-share" onClick={handleShare} aria-label="Share">
                <Share2 size={13} />
              </button>
              <Link to={`/news/${article.id}`} className="fp-read-arrow" aria-label="Read more">
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Left accent bar on hover */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0,
          width: 3, background: 'var(--rust)',
          transform: 'scaleY(0)', transformOrigin: 'bottom',
          transition: 'transform 0.3s cubic-bezier(0.22,1,0.36,1)'
        }} className="fp-accent-bar" />
        <style>{`.fp-card:hover .fp-accent-bar { transform: scaleY(1); }`}</style>
      </div>
    </>
  );
};

export default NewsCard;
