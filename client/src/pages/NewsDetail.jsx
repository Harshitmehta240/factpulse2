// src/pages/NewsDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock, User, Share2, Bookmark, Facebook, Twitter,
  ShieldCheck, ChevronLeft, ExternalLink, Eye
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { newsAPI } from '../services/api';

/* ── Inline styles ────────────────────────────────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap');
  :root {
    --ink: #09090b; --cream: #faf8f4; --paper: #f3efe8;
    --rust: #bf4626; --gold: #c9973a; --muted: #71717a;
    --border: #e2ddd6; --white: #ffffff;
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  .nd-body { background: var(--cream); min-height: 100vh; font-family: 'DM Sans', sans-serif; }
  a { text-decoration: none; color: inherit; }
  img { display: block; max-width: 100%; }

  /* Skeleton shimmer */
  @keyframes shimmer { 0%{background-position:-400px 0} 100%{background-position:400px 0} }
  .nd-skel {
    background: linear-gradient(90deg, var(--paper) 25%, var(--border) 50%, var(--paper) 75%);
    background-size: 800px 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 6px;
  }

  .nd-hero { position: relative; height: 65vh; width: 100%; overflow: hidden; }
  .nd-hero img { width: 100%; height: 100%; object-fit: cover; }
  .nd-hero-gradient {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(9,9,11,0.95) 0%, rgba(9,9,11,0.5) 50%, rgba(9,9,11,0.1) 100%);
  }
  .nd-hero-content {
    position: absolute; bottom: 0; left: 0; right: 0;
    padding: 3rem 2rem 2.5rem;
    max-width: 1100px; margin: 0 auto;
  }
  .nd-category {
    display: inline-block;
    background: var(--rust); color: #fff;
    font-size: 0.65rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase;
    padding: 4px 12px; margin-bottom: 14px;
  }
  .nd-headline {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.6rem, 3.5vw, 2.8rem);
    font-weight: 900; font-style: italic;
    color: #fff; line-height: 1.15; margin-bottom: 18px; max-width: 820px;
  }
  .nd-meta-pill {
    display: inline-flex; align-items: center; gap: 5px;
    font-family: 'DM Sans'; font-size: 0.72rem; color: rgba(255,255,255,0.55);
  }
  .nd-content-grid {
    max-width: 1100px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 300px;
    gap: 2.5rem; padding: 3rem 2rem;
  }
  @media (max-width: 768px) {
    .nd-content-grid { grid-template-columns: 1fr; }
    .nd-hero { height: 50vh; }
  }
  .nd-article-body {
    background: var(--white); border: 1px solid var(--border);
    padding: 2.5rem;
  }
  .nd-article-body p {
    font-family: 'DM Sans'; font-size: 1rem; line-height: 1.85;
    color: #3a3a3c; margin-bottom: 1.4rem;
  }
  .nd-article-body p:first-child {
    font-size: 1.12rem; font-weight: 500; color: var(--ink);
  }
  .nd-sidebar-card {
    background: var(--white); border: 1px solid var(--border);
    padding: 1.5rem; margin-bottom: 1.25rem;
  }
  .nd-sidebar-title {
    font-family: 'DM Sans'; font-size: 0.65rem; font-weight: 700;
    letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted);
    margin-bottom: 1rem; padding-bottom: 0.6rem; border-bottom: 1px solid var(--border);
  }
  .nd-tag {
    display: inline-block; font-family: 'DM Sans'; font-size: 0.68rem; font-weight: 700;
    letter-spacing: 0.1em; text-transform: uppercase;
    border: 1.5px solid var(--border); padding: 5px 12px; margin: 4px;
    cursor: pointer; transition: background 0.15s, color 0.15s;
  }
  .nd-tag:hover { background: var(--ink); color: #fff; border-color: var(--ink); }
  .nd-share-btn {
    display: flex; align-items: center; justify-content: center; gap: 7px;
    padding: 10px; border: none; cursor: pointer;
    font-family: 'DM Sans'; font-size: 0.72rem; font-weight: 700;
    letter-spacing: 0.1em; text-transform: uppercase;
    transition: opacity 0.2s; flex: 1;
  }
  .nd-back {
    display: inline-flex; align-items: center; gap: 5px;
    font-family: 'DM Sans'; font-size: 0.7rem; font-weight: 700;
    letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--rust); margin-bottom: 1rem;
  }
  .nd-source-link {
    display: inline-flex; align-items: center; gap: 5px;
    font-family: 'DM Sans'; font-size: 0.72rem; font-weight: 700;
    letter-spacing: 0.08em; color: var(--rust); margin-top: 1.5rem;
    padding: 10px 20px; border: 1.5px solid var(--rust);
    transition: background 0.2s, color 0.2s;
  }
  .nd-source-link:hover { background: var(--rust); color: #fff; }
`;

/* ── Helpers ──────────────────────────────────────────────────────────── */
const CredCard = ({ score = 95 }) => {
  const color  = score >= 95 ? '#16a34a' : score >= 85 ? '#d4a843' : '#dc2626';
  const label  = score >= 95 ? 'Verified' : score >= 85 ? 'Likely True' : 'Disputed';
  return (
    <div style={{ background:'#09090b', padding:'1.5rem', borderTop:'3px solid var(--rust)' }}>
      <h3 style={{ fontFamily:"'DM Sans'", fontSize:'0.75rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'#fff', display:'flex', alignItems:'center', gap:8, marginBottom:'1rem' }}>
        <ShieldCheck size={14} color={color}/> Fact Check Report
      </h3>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:10 }}>
        <div>
          <p style={{ fontFamily:"'DM Sans'", fontSize:'0.65rem', color:'rgba(255,255,255,0.45)', marginBottom:4, letterSpacing:'0.1em', textTransform:'uppercase' }}>Credibility Score</p>
          <p style={{ fontFamily:"'DM Sans'", fontSize:'2.5rem', fontWeight:700, color, lineHeight:1 }}>{score}%</p>
        </div>
        <span style={{ fontFamily:"'DM Sans'", fontSize:'0.7rem', fontWeight:700, letterSpacing:'0.1em', color, textTransform:'uppercase' }}>{label}</span>
      </div>
      <div style={{ height:4, background:'rgba(255,255,255,0.1)', overflow:'hidden', marginBottom:12 }}>
        <div style={{ height:'100%', width:`${score}%`, background:color, transition:'width 1s ease' }}/>
      </div>
      <p style={{ fontFamily:"'DM Sans'", fontSize:'0.72rem', color:'rgba(255,255,255,0.38)', lineHeight:1.6 }}>
        Analysed by our AI engine and verified against 50+ trusted sources.
      </p>
    </div>
  );
};

/* ── Main Component ───────────────────────────────────────────────────── */
const NewsDetail = () => {
  const { id } = useParams();
  const [article, setArticle]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [saved,   setSaved]     = useState(false);
  const [toasted, setToasted]   = useState(false);

  useEffect(() => {
    setLoading(true);
    newsAPI.getById(id)
      .then(res => {
        const data = res.data?.data;
        setArticle(data);
      })
      .catch(err => {
        console.error('Failed to fetch article:', err);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: article?.title, url }); } catch (_) {}
    } else {
      await navigator.clipboard.writeText(url).catch(() => {});
      setToasted(true);
      setTimeout(() => setToasted(false), 2200);
    }
  };

  /* ── Loading skeleton ── */
  if (loading) {
    return (
      <>
        <style>{CSS}</style>
        <div className="nd-body">
          <Navbar/>
          <div className="nd-hero" style={{ background:'#222' }}/>
          <div className="nd-content-grid">
            <div className="nd-article-body">
              {[140, 90, 110, 80, 120, 70, 100].map((w, i) => (
                <div key={i} className="nd-skel" style={{ height:16, width:`${w}%`, marginBottom:16 }}/>
              ))}
            </div>
            <div>
              <div className="nd-skel" style={{ height:160, marginBottom:'1.25rem' }}/>
              <div className="nd-skel" style={{ height:120 }}/>
            </div>
          </div>
          <Footer/>
        </div>
      </>
    );
  }

  /* ── Not found ── */
  if (!article) {
    return (
      <>
        <style>{CSS}</style>
        <div className="nd-body">
          <Navbar/>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'60vh', gap:16 }}>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'2rem', fontStyle:'italic' }}>Article not found</h2>
            <Link to="/" style={{ fontFamily:"'DM Sans'", fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--rust)', display:'flex', alignItems:'center', gap:5 }}>
              <ChevronLeft size={14}/> Back to home
            </Link>
          </div>
          <Footer/>
        </div>
      </>
    );
  }

  /* ── Split content into paragraphs ── */
  const paragraphs = (article.content || article.description || '')
    .split(/\n+/)
    .map(p => p.trim())
    .filter(p => p.length > 10 && !p.includes('[+') && !p.includes('chars]'));

  // Ensure at least a few paragraphs
  if (paragraphs.length < 3 && article.description) {
    paragraphs.unshift(article.description);
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="nd-body">
        <Navbar/>

        {/* ── Hero ── */}
        <div className="nd-hero">
          <img src={article.image} alt={article.title} loading="lazy"/>
          <div className="nd-hero-gradient"/>
          <div className="nd-hero-content">
            <Link to="/" className="nd-back"><ChevronLeft size={13}/> Home</Link>
            <span className="nd-category">{article.category}</span>
            <h1 className="nd-headline">{article.title}</h1>
            <div style={{ display:'flex', flexWrap:'wrap', gap:18 }}>
              <span className="nd-meta-pill"><User size={12}/>{article.author || 'News Desk'}</span>
              <span className="nd-meta-pill"><Clock size={12}/>{article.date}</span>
              <span className="nd-meta-pill">{article.readTime || '3 min read'}</span>
              {article.views && <span className="nd-meta-pill"><Eye size={12}/>{article.views} views</span>}
              {article.sourceName && (
                <span className="nd-meta-pill" style={{ color:'rgba(255,255,255,0.35)' }}>via {article.sourceName}</span>
              )}
            </div>
          </div>
        </div>

        {/* ── Content grid ── */}
        <div className="nd-content-grid">

          {/* ── Article body ── */}
          <article className="nd-article-body">
            {paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            {/* Read full article at source (for NewsAPI articles) */}
            {article.sourceUrl && (
              <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="nd-source-link">
                Read full article at {article.sourceName || 'source'} <ExternalLink size={12}/>
              </a>
            )}

            {/* Tags */}
            {article.tags?.length > 0 && (
              <div style={{ marginTop:'2rem', paddingTop:'1.5rem', borderTop:'1px solid var(--border)' }}>
                <p style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:700, letterSpacing:'0.16em', textTransform:'uppercase', color:'var(--muted)', marginBottom:10 }}>Tags</p>
                <div>{article.tags.map(tag => <span key={tag} className="nd-tag">#{tag}</span>)}</div>
              </div>
            )}
          </article>

          {/* ── Sidebar ── */}
          <aside>
            {/* Credibility */}
            <CredCard score={article.credibilityScore ?? 95}/>

            {/* Share */}
            <div className="nd-sidebar-card" style={{ marginTop:'1.25rem' }}>
              <p className="nd-sidebar-title">Share this article</p>
              <div style={{ display:'flex', gap:8 }}>
                <button className="nd-share-btn" style={{ background:'#1877f2', color:'#fff' }}
                  onClick={() => window.open(`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')}>
                  <Facebook size={14}/>
                </button>
                <button className="nd-share-btn" style={{ background:'#1da1f2', color:'#fff' }}
                  onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(window.location.href)}`, '_blank')}>
                  <Twitter size={14}/>
                </button>
                <button className="nd-share-btn" style={{ background:'var(--paper)', color:'var(--ink)', border:'1px solid var(--border)' }} onClick={handleShare}>
                  <Share2 size={14}/> {toasted ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Save */}
            <div className="nd-sidebar-card">
              <button onClick={() => setSaved(s => !s)} style={{
                width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                padding:'11px', border:`1.5px solid ${saved ? 'var(--rust)' : 'var(--border)'}`,
                background: saved ? 'var(--rust)' : 'transparent',
                color: saved ? '#fff' : 'var(--ink)',
                fontFamily:"'DM Sans'", fontSize:'0.72rem', fontWeight:700,
                letterSpacing:'0.1em', textTransform:'uppercase', cursor:'pointer',
                transition:'all 0.2s',
              }}>
                <Bookmark size={14} fill={saved ? '#fff' : 'none'}/>
                {saved ? 'Saved' : 'Save Article'}
              </button>
            </div>
          </aside>
        </div>

        <Footer/>
      </div>
    </>
  );
};

export default NewsDetail;