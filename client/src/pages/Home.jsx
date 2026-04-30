import React, { useState, useEffect, useContext, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import NewsCard from '../components/NewsCard';
import { newsAPI, categories } from '../services/api';
import {
  TrendingUp, Flame, Clock, ShieldCheck, ArrowUpRight,
  Mail, ChevronRight, Zap, BarChart2, Globe, Play,
  Bookmark, Share2, Eye, Radio, X, User, Lock
} from 'lucide-react';

/* ══════════════════════════════════════════════════════
   GLOBAL STYLES
══════════════════════════════════════════════════════ */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');

  :root {
    --ink:     #09090b;
    --cream:   #faf8f4;
    --paper:   #f3efe8;
    --rust:    #bf4626;
    --rust-lt: #e05535;
    --gold:    #c9973a;
    --sage:    #4a7c59;
    --navy:    #1e3a5f;
    --muted:   #71717a;
    --border:  #e2ddd6;
    --white:   #ffffff;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: var(--cream); color: var(--ink); font-family: 'DM Sans', sans-serif; }
  a { text-decoration: none; color: inherit; }
  img { display: block; max-width: 100%; }

  .f-display { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.05em; }
  .f-serif   { font-family: 'Playfair Display', serif; }
  .f-sans    { font-family: 'DM Sans', sans-serif; }

  /* ─ Reveals ─ */
  @keyframes hp-rise {
    from { opacity:0; transform:translateY(20px); }
    to   { opacity:1; transform:translateY(0); }
  }
  .hp-reveal { opacity:0; animation: hp-rise 0.55s ease forwards; }

  /* ─ Ticker ─ */
  @keyframes hp-tick { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
  .hp-ticker-track { display:inline-flex; gap:3rem; animation: hp-tick 36s linear infinite; white-space:nowrap; }
  .hp-ticker-track:hover { animation-play-state:paused; }

  /* ─ Card ─ */
  .hp-card {
    background: var(--white); border: 1px solid var(--border);
    transition: transform 0.28s cubic-bezier(0.22,1,0.36,1), box-shadow 0.28s ease;
    position: relative; overflow: hidden;
  }
  .hp-card:hover { transform: translateY(-5px); box-shadow: 0 20px 44px rgba(0,0,0,0.10); }
  .hp-card::before {
    content:''; position:absolute; left:0; top:0; bottom:0; width:3px;
    background:var(--rust); transform:scaleY(0); transform-origin:bottom;
    transition:transform 0.3s ease;
  }
  .hp-card:hover::before { transform:scaleY(1); }

  /* ─ Image zoom ─ */
  .hp-img-wrap { overflow:hidden; position:relative; }
  .hp-img-wrap img { transition: transform 0.65s cubic-bezier(0.22,1,0.36,1); width:100%; object-fit:cover; }
  .hp-card:hover .hp-img-wrap img { transform:scale(1.06); }

  /* ─ Section rule ─ */
  .hp-rule {
    border-top: 3px solid var(--ink); border-bottom: 1px solid var(--border);
    padding: 6px 0; display:flex; align-items:baseline; justify-content:space-between;
    margin-bottom: 1.75rem;
  }
  .hp-rule.rust { border-top-color: var(--rust); }
  .hp-rule.gold { border-top-color: var(--gold); }
  .hp-rule.navy { border-top-color: var(--navy); }

  /* ─ Category stamp ─ */
  .hp-stamp {
    font-family:'DM Sans';font-size:0.6rem;font-weight:700;
    letter-spacing:0.14em;text-transform:uppercase;
    background:var(--ink);color:#fff;padding:3px 10px;display:inline-block;
  }
  .hp-stamp.rust { background:var(--rust); }
  .hp-stamp.gold { background:var(--gold); }
  .hp-stamp.navy { background:var(--navy); }
  .hp-stamp.sage { background:var(--sage); }

  /* ─ Live badge ─ */
  @keyframes hp-live { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.6)} }
  .hp-live-dot { width:6px;height:6px;border-radius:50%;background:#fff;display:inline-block;animation:hp-live 1.4s ease infinite; }

  /* ─ Cred badge ─ */
  .hp-cred {
    font-family:'DM Sans';font-size:0.62rem;font-weight:700;letter-spacing:0.06em;
    display:inline-flex;align-items:center;gap:4px;padding:3px 8px;
  }
  .hp-cred.green { background:rgba(74,222,128,0.12);color:#16a34a;border:1px solid rgba(74,222,128,0.25); }
  .hp-cred.amber { background:rgba(201,151,58,0.12);color:#92640a;border:1px solid rgba(201,151,58,0.25); }
  .hp-cred.red   { background:rgba(239,68,68,0.12);color:#dc2626;border:1px solid rgba(239,68,68,0.25); }

  /* ─ Tag pill ─ */
  .hp-pill {
    font-family:'DM Sans';font-size:0.68rem;font-weight:700;
    letter-spacing:0.1em;text-transform:uppercase;
    padding:6px 14px;border:1.5px solid var(--border);
    background:transparent;color:var(--ink);cursor:pointer;
    transition:background 0.15s,color 0.15s,border-color 0.15s;
    display:inline-block;white-space:nowrap;
  }
  .hp-pill:hover,.hp-pill.active { background:var(--ink);color:#fff;border-color:var(--ink); }

  /* ─ Read link ─ */
  .hp-readlink {
    font-family:'DM Sans';font-size:0.68rem;font-weight:700;
    letter-spacing:0.1em;text-transform:uppercase;
    color:var(--rust);display:inline-flex;align-items:center;gap:4px;
    transition:gap 0.2s;
  }
  .hp-readlink:hover { gap:8px; }

  /* ─ Trending number ─ */
  .hp-tnum { font-family:'Bebas Neue';font-size:3rem;color:var(--border);line-height:1;flex-shrink:0;width:44px;text-align:right; }

  /* ─ Markets strip ─ */
  .hp-markets { background:var(--ink);color:rgba(255,255,255,0.8);display:flex;align-items:center;overflow:hidden; }

  /* ─ Meter animation ─ */
  @keyframes hp-meter { from{width:0} to{width:var(--w)} }
  .hp-meter-fill { animation:hp-meter 1.4s ease 0.3s both; height:100%; width:var(--w); }

  /* ─ Play btn ─ */
  .hp-play {
    width:52px;height:52px;border-radius:50%;
    border:2px solid rgba(255,255,255,0.85);
    background:rgba(191,70,38,0.8);backdrop-filter:blur(8px);
    display:flex;align-items:center;justify-content:center;
    transition:transform 0.2s,background 0.2s;cursor:pointer;
  }
  .hp-play:hover { transform:scale(1.1);background:var(--rust); }

  /* ─ Newsletter ─ */
  .hp-nl-input {
    flex:1;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);
    color:#fff;font-family:'DM Sans';font-size:0.88rem;
    padding:12px 16px;outline:none;transition:border-color 0.2s;min-width:0;
  }
  .hp-nl-input::placeholder { color:rgba(255,255,255,0.38); }
  .hp-nl-input:focus { border-color:var(--rust); }
  .hp-nl-btn {
    background:var(--rust);color:#fff;border:none;cursor:pointer;
    font-family:'DM Sans';font-size:0.72rem;font-weight:700;
    letter-spacing:0.12em;text-transform:uppercase;
    padding:12px 22px;transition:background 0.2s;white-space:nowrap;flex-shrink:0;
  }
  .hp-nl-btn:hover { background:var(--rust-lt); }

  /* ─ Opinion ─ */
  .hp-opinion {
    border-left:3px solid var(--rust);padding:1rem 1.25rem;
    background:var(--white);
    border-top:1px solid var(--border);border-right:1px solid var(--border);border-bottom:1px solid var(--border);
    transition:transform 0.22s ease,box-shadow 0.22s;
  }
  .hp-opinion:hover { transform:translateY(-3px);box-shadow:0 12px 28px rgba(0,0,0,0.08); }

  /* ─ Ornament ─ */
  .hp-orn { display:flex;align-items:center;gap:1rem;color:var(--muted);font-size:0.6rem;letter-spacing:0.2em;text-transform:uppercase; }
  .hp-orn::before,.hp-orn::after { content:'';flex:1;height:1px;background:var(--border); }

  /* ─ Modal ─ */
  .hp-modal-bg {
    position:fixed;inset:0;z-index:9999;
    background:rgba(9,9,11,0.75);backdrop-filter:blur(6px);
    display:flex;align-items:center;justify-content:center;padding:20px;
  }
  @keyframes hp-modal-in { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
  .hp-modal-box { animation:hp-modal-in 0.3s ease;max-width:860px;width:100%; }

  /* ─ Form input ─ */
  .hp-finput {
    background:transparent;border:none;border-bottom:1.5px solid var(--border);
    font-family:'DM Sans';font-size:0.9rem;color:var(--ink);
    padding:10px 4px;width:100%;outline:none;transition:border-color 0.2s;
  }
  .hp-finput::placeholder { color:var(--muted); }
  .hp-finput:focus { border-color:var(--rust); }

  .hp-btn-ink {
    background:var(--ink);color:#fff;border:none;cursor:pointer;
    font-family:'DM Sans';font-size:0.72rem;font-weight:700;
    letter-spacing:0.12em;text-transform:uppercase;
    padding:12px 24px;transition:background 0.2s;
    display:inline-flex;align-items:center;justify-content:center;gap:6px;width:100%;
  }
  .hp-btn-ink:hover { background:var(--rust); }

  /* ─ Edition bar ─ */
  .hp-edition {
    border-bottom:1px solid var(--border);padding:5px 0;
    font-family:'DM Sans';font-size:0.65rem;letter-spacing:0.14em;
    text-transform:uppercase;color:var(--muted);
    display:flex;justify-content:space-between;align-items:center;
  }

  /* ─ Scrollbar ─ */
  ::-webkit-scrollbar { width:5px; }
  ::-webkit-scrollbar-track { background:var(--cream); }
  ::-webkit-scrollbar-thumb { background:var(--ink); }
`;

/* ═══════════════════════ HELPERS ═══════════════════════ */
const catColor = c => ({
  Politics:'navy',
  Business:'sage',
  Sports:'rust',
  Technology:'gold',
  Entertainment:'sage',
  Health:'sage',
  'Fact Check':'rust',
  World:'navy'
}[c] || '');
const CredBadge = ({ score }) => {
  const s = score ?? 97;
  const cls = s >= 95 ? 'green' : s >= 85 ? 'amber' : 'red';
  const lbl = s >= 95 ? 'Verified' : s >= 85 ? 'Likely True' : 'Disputed';
  return <span className={`hp-cred ${cls}`}><ShieldCheck size={10}/>{lbl} · {s}%</span>;
};

const SecHead = ({ title, sub, color = '', delay = 0 }) => (
  <div className={`hp-rule ${color} hp-reveal`} style={{ animationDelay:`${delay}s` }}>
    <h2 className="f-display" style={{ fontSize:'2rem', lineHeight:1, color:'var(--ink)' }}>{title}</h2>
    {sub && <span className="f-sans" style={{ fontSize:'0.65rem', letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--muted)' }}>{sub}</span>}
  </div>
);

/* ═══════════════ MARKET STRIP ═══════════════════════════ */
const MARKETS = [
  { label:'SENSEX', val:'80,412', chg:'+0.84%', up:true },
  { label:'NIFTY',  val:'24,301', chg:'+0.71%', up:true },
  { label:'USD/INR',val:'83.42',  chg:'-0.12%', up:false },
  { label:'GOLD',   val:'₹72,340',chg:'+0.34%', up:true },
  { label:'CRUDE',  val:'$82.14', chg:'-1.2%',  up:false },
  { label:'BTC',    val:'$67,210',chg:'+2.1%',  up:true },
];

const MarketsStrip = () => (
  <div className="hp-markets" style={{ borderBottom:'1px solid rgba(255,255,255,0.07)' }}>
    <div style={{ background:'var(--rust)', padding:'6px 16px', fontFamily:"'Bebas Neue'", fontSize:'0.82rem', letterSpacing:'0.12em', color:'#fff', flexShrink:0, display:'flex', alignItems:'center', gap:6 }}>
      <BarChart2 size={13}/> Markets
    </div>
    <div style={{ display:'flex', overflowX:'auto', flex:1 }}>
      {MARKETS.map(m => (
        <div key={m.label} style={{ padding:'6px 18px', borderRight:'1px solid rgba(255,255,255,0.07)', display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:700, letterSpacing:'0.1em', color:'rgba(255,255,255,0.45)', textTransform:'uppercase' }}>{m.label}</span>
          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.74rem', fontWeight:600, color:'#fff' }}>{m.val}</span>
          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:700, color: m.up ? '#4ade80' : '#f87171' }}>{m.chg}</span>
        </div>
      ))}
    </div>
    <div style={{ padding:'6px 14px', borderLeft:'1px solid rgba(255,255,255,0.07)', fontFamily:"'DM Sans'", fontSize:'0.62rem', color:'rgba(255,255,255,0.3)', flexShrink:0 }}>
      {new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})} IST
    </div>
  </div>
);

/* ═══════════════ HERO CARD ══════════════════════════════ */
const HeroCard = ({ article }) => {
  if (!article) return null;
  return (
    <Link to={`/news/${article.id}`} className="hp-reveal" style={{ animationDelay:'0.08s', display:'block', position:'relative', overflow:'hidden', gridColumn:'1 / -1', height:520 }}>
      <div className="hp-img-wrap" style={{ height:'100%' }}>
        <img src={article.image} alt={article.title} style={{ height:'100%', width:'100%' }}/>
      </div>
      <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(9,9,11,0.95) 0%, rgba(9,9,11,0.4) 55%, rgba(9,9,11,0.08) 100%)' }}/>
      <div style={{ position:'absolute', top:0, left:0 }}>
        <span className="hp-stamp rust"><Flame size={10} style={{ display:'inline', marginRight:4 }}/>Featured</span>
      </div>
      {article.isLive && (
        <div style={{ position:'absolute', top:0, right:0, background:'#dc2626', color:'#fff', fontFamily:"'DM Sans'", fontSize:'0.6rem', fontWeight:700, letterSpacing:'0.14em', padding:'3px 10px', display:'flex', alignItems:'center', gap:5 }}>
          <span className="hp-live-dot"/> LIVE
        </div>
      )}
      <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'2.5rem 2.5rem 2rem' }}>
        <span style={{ fontFamily:"'DM Sans'", fontSize:'0.65rem', fontWeight:700, letterSpacing:'0.2em', textTransform:'uppercase', color:'var(--gold)', display:'block', marginBottom:10 }}>{article.category}</span>
        <h1 className="f-serif" style={{ fontSize:'clamp(1.7rem,3.2vw,2.8rem)', fontWeight:900, fontStyle:'italic', color:'#fff', lineHeight:1.12, marginBottom:14, maxWidth:750 }}>{article.title}</h1>
        <p className="f-sans" style={{ fontSize:'0.88rem', color:'rgba(255,255,255,0.62)', lineHeight:1.65, maxWidth:600, marginBottom:20 }}>{article.description}</p>
        <div style={{ display:'flex', alignItems:'center', gap:14, flexWrap:'wrap' }}>
          <span style={{ background:'var(--rust)', color:'#fff', fontFamily:"'DM Sans'", fontSize:'0.7rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', padding:'9px 20px', display:'inline-flex', alignItems:'center', gap:5 }}>Read Full Story <ArrowUpRight size={13}/></span>
          <CredBadge score={article.credibilityScore}/>
          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.68rem', color:'rgba(255,255,255,0.42)', display:'flex', alignItems:'center', gap:4 }}><Clock size={10}/> {article.readTime || '5 min read'}</span>
        </div>
      </div>
    </Link>
  );
};

/* ═══════════════ TALL CARD ══════════════════════════════ */
const TallCard = ({ article, delay=0 }) => {
  if (!article) return null;
  return (
    <Link to={`/news/${article.id}`} className="hp-card hp-reveal" style={{ animationDelay:`${delay}s`, display:'flex', flexDirection:'column' }}>
      <div className="hp-img-wrap" style={{ height:190 }}>
        <img src={article.image} alt={article.title} style={{ height:'100%' }}/>
        <div style={{ position:'absolute', top:0, left:0 }}><span className={`hp-stamp ${catColor(article.category)}`}>{article.category}</span></div>
        {article.isLive && <div style={{ position:'absolute', top:0, right:0, background:'#dc2626', color:'#fff', fontFamily:"'DM Sans'", fontSize:'0.58rem', fontWeight:700, letterSpacing:'0.12em', padding:'3px 8px', display:'flex', alignItems:'center', gap:4 }}><span className="hp-live-dot"/>LIVE</div>}
      </div>
      <div style={{ padding:'1rem 1.1rem 1.1rem', flex:1, display:'flex', flexDirection:'column', gap:8 }}>
        <h3 className="f-serif" style={{ fontSize:'0.95rem', fontWeight:700, lineHeight:1.38, color:'var(--ink)' }}>{article.title}</h3>
        <p className="f-sans" style={{ fontSize:'0.78rem', color:'var(--muted)', lineHeight:1.6, flex:1, display:'-webkit-box', WebkitLineClamp:3, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{article.description}</p>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:8, borderTop:'1px solid var(--border)', marginTop:'auto' }}>
          <CredBadge score={article.credibilityScore}/>
          <span className="hp-readlink">Read <ArrowUpRight size={12}/></span>
        </div>
      </div>
    </Link>
  );
};

/* ═══════════════ TRENDING ROW ═══════════════════════════ */
const TrendingRow = ({ article, index, delay=0 }) => {
  if (!article) return null;
  return (
    <Link to={`/news/${article.id}`} className="hp-reveal" style={{ animationDelay:`${delay}s`, display:'flex', gap:12, padding:'13px 0', borderBottom:'1px solid var(--border)', alignItems:'flex-start' }}>
      <span className="hp-tnum">{String(index+1).padStart(2,'0')}</span>
      <div style={{ flex:1 }}>
        <span style={{ fontFamily:"'DM Sans'", fontSize:'0.58rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--rust)', display:'block', marginBottom:4 }}>{article.category}</span>
        <h4 className="f-serif" style={{ fontSize:'0.88rem', fontWeight:700, lineHeight:1.38, color:'var(--ink)', marginBottom:5 }}>{article.title}</h4>
        <div style={{ display:'flex', gap:10 }}>
          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', color:'var(--muted)', display:'flex', alignItems:'center', gap:3 }}><Clock size={9}/>{article.readTime||'3 min'}</span>
          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', color:'var(--muted)', display:'flex', alignItems:'center', gap:3 }}><Eye size={9}/>{article.views||'4.2k'}</span>
        </div>
      </div>
      {article.image && <div style={{ width:64, height:64, flexShrink:0, overflow:'hidden' }}><img src={article.image} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }}/></div>}
    </Link>
  );
};

/* ═══════════════ OPINION CARD ═══════════════════════════ */
const OpinionCard = ({ article, delay=0 }) => (
  <div className="hp-opinion hp-reveal" style={{ animationDelay:`${delay}s` }}>
    <span style={{ fontFamily:"'DM Sans'", fontSize:'0.58rem', fontWeight:700, letterSpacing:'0.16em', textTransform:'uppercase', color:'var(--rust)', display:'block', marginBottom:7 }}>Opinion</span>
    <p className="f-serif" style={{ fontSize:'0.95rem', fontWeight:700, fontStyle:'italic', lineHeight:1.42, color:'var(--ink)', marginBottom:10 }}>"{article?.title}"</p>
    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
      <div style={{ width:26, height:26, borderRadius:'50%', background:'var(--ink)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'DM Sans'", fontSize:'0.68rem', fontWeight:700, flexShrink:0 }}>{article?.author?.[0]||'F'}</div>
      <div>
        <p style={{ fontFamily:"'DM Sans'", fontSize:'0.7rem', fontWeight:600, color:'var(--ink)' }}>{article?.author||'FactPulse Editorial'}</p>
        <p style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', color:'var(--muted)' }}>{article?.date||'Today'}</p>
      </div>
    </div>
  </div>
);

/* ═══════════════ FACT WIDGET ════════════════════════════ */
const FactWidget = () => (
  <div style={{ background:'var(--ink)', padding:'1.5rem', borderTop:'4px solid var(--rust)' }}>
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
      <h3 className="f-display" style={{ fontSize:'1.35rem', color:'#fff', letterSpacing:'0.08em' }}>
        <Zap size={15} color="var(--gold)" style={{ display:'inline', marginRight:6 }}/>AI Fact Engine
      </h3>
      <span style={{ background:'#16a34a', color:'#fff', fontFamily:"'DM Sans'", fontSize:'0.58rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', padding:'3px 8px', display:'flex', alignItems:'center', gap:4 }}>
        <Radio size={9}/>LIVE
      </span>
    </div>
    <p style={{ fontFamily:"'DM Sans'", fontSize:'0.76rem', color:'rgba(255,255,255,0.48)', marginBottom:14, lineHeight:1.6 }}>
      Verified <strong style={{ color:'#fff' }}>12,847</strong> articles today across 180+ sources.
    </p>
    {[
      { label:'Authentic',  pct:98,  color:'#4ade80' },
      { label:'Misleading', pct:1.5, color:'#fbbf24' },
      { label:'Fake',       pct:0.5, color:'#f87171' },
    ].map(({ label, pct, color }) => (
      <div key={label} style={{ marginBottom:10 }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.68rem', color:'rgba(255,255,255,0.55)' }}>{label}</span>
          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.68rem', fontWeight:700, color }}>{pct}%</span>
        </div>
        <div style={{ height:3, background:'rgba(255,255,255,0.08)', overflow:'hidden' }}>
          <div className="hp-meter-fill" style={{ '--w':`${pct}%`, background:color }}/>
        </div>
      </div>
    ))}
    <Link to="/fact-check" style={{ display:'inline-flex', alignItems:'center', gap:5, marginTop:12, fontFamily:"'DM Sans'", fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--rust)' }}>
      View Full Report <ArrowUpRight size={12}/>
    </Link>
  </div>
);

/* ═══════════════ VIDEO WIDGET ═══════════════════════════ */
const VideoWidget = ({ article }) => (
  <div style={{ position:'relative', height:200, overflow:'hidden', cursor:'pointer', flexShrink:0 }}
    onMouseEnter={e => e.currentTarget.querySelector('img').style.transform='scale(1.06)'}
    onMouseLeave={e => e.currentTarget.querySelector('img').style.transform='scale(1)'}
  >
    <img src={article?.image||'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=600&q=80'} alt="video" style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.55s ease' }}/>
    <div style={{ position:'absolute', inset:0, background:'rgba(9,9,11,0.48)', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div className="hp-play"><Play size={20} color="#fff" fill="#fff" style={{ marginLeft:2 }}/></div>
    </div>
    <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'0.9rem', background:'linear-gradient(to top,rgba(0,0,0,0.85),transparent)' }}>
      <p style={{ fontFamily:"'DM Sans'", fontSize:'0.76rem', fontWeight:600, color:'#fff' }}>▶ Watch: Top Headlines Today</p>
    </div>
  </div>
);

/* ═══════════════ AUTH MODAL ══════════════════════════════ */
const AuthModal = ({ onClose }) => {
  const [tab, setTab] = useState('signin');
  const [done, setDone] = useState(false);
  const submit = e => { e.preventDefault(); setDone(true); setTimeout(onClose, 1500); };
  return (
    <div className="hp-modal-bg" onClick={onClose}>
      <div className="hp-modal-box" onClick={e => e.stopPropagation()}>
        <div style={{ background:'#fff', display:'grid', gridTemplateColumns:'1fr 1fr', overflow:'hidden' }}>
          {/* Left */}
          <div style={{ background:'var(--ink)', padding:'2.5rem', display:'flex', flexDirection:'column', justifyContent:'center', position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', bottom:'-1.5rem', right:'-1rem', fontFamily:"'Bebas Neue'", fontSize:'8rem', color:'rgba(255,255,255,0.04)', lineHeight:1, pointerEvents:'none' }}>FP</div>
            <div style={{ position:'relative' }}>
              <div style={{ fontFamily:"'Bebas Neue'", fontSize:'3rem', lineHeight:1, marginBottom:'1.25rem' }}>
                <span style={{ color:'var(--rust)' }}>Fact</span><span style={{ color:'#fff' }}>Pulse</span>
              </div>
              <p className="f-serif" style={{ fontSize:'1rem', fontStyle:'italic', color:'rgba(255,255,255,0.65)', lineHeight:1.5, marginBottom:'1.75rem' }}>
                "Truth verified, every single day."
              </p>
              {['Ad-free reading experience','Exclusive fact-check reports','Daily verified newsletter','Bookmark & save articles'].map(f => (
                <div key={f} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                  <ShieldCheck size={12} color="var(--gold)"/>
                  <span style={{ fontFamily:"'DM Sans'", fontSize:'0.78rem', color:'rgba(255,255,255,0.6)' }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Right */}
          <div style={{ padding:'2.5rem', position:'relative' }}>
            <button onClick={onClose} style={{ position:'absolute', top:16, right:16, background:'none', border:'none', cursor:'pointer', color:'var(--muted)' }}><X size={18}/></button>
            {/* Tabs */}
            <div style={{ display:'flex', borderBottom:'1px solid var(--border)', marginBottom:'1.75rem' }}>
              {['signin','register'].map(t => (
                <button key={t} onClick={() => setTab(t)} style={{ flex:1, padding:'9px', background:'none', border:'none', cursor:'pointer', fontFamily:"'DM Sans'", fontSize:'0.7rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color: tab===t ? 'var(--rust)' : 'var(--muted)', borderBottom: tab===t ? '2px solid var(--rust)' : '2px solid transparent', marginBottom:'-1px', transition:'color 0.2s' }}>
                  {t==='signin'?'Sign In':'Register'}
                </button>
              ))}
            </div>
            <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>
              {tab==='register' && (
                <div>
                  <label style={{ fontFamily:"'DM Sans'", fontSize:'0.6rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--muted)', display:'block', marginBottom:5 }}>Full Name</label>
                  <input type="text" placeholder="John Doe" className="hp-finput"/>
                </div>
              )}
              <div>
                <label style={{ fontFamily:"'DM Sans'", fontSize:'0.6rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--muted)', display:'block', marginBottom:5 }}>Email</label>
                <input type="email" placeholder="you@example.com" className="hp-finput" required/>
              </div>
              <div>
                <label style={{ fontFamily:"'DM Sans'", fontSize:'0.6rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--muted)', display:'block', marginBottom:5 }}>Password</label>
                <input type="password" placeholder="••••••••" className="hp-finput" required/>
              </div>
              <button type="submit" className="hp-btn-ink">
                {done ? '✓ Welcome!' : tab==='signin' ? 'Sign In →' : 'Create Account →'}
              </button>
            </form>
            <p style={{ fontFamily:"'DM Sans'", fontSize:'0.72rem', color:'var(--muted)', textAlign:'center', marginTop:'1.25rem' }}>
              {tab==='signin' ? "No account? " : "Have an account? "}
              <button onClick={() => setTab(tab==='signin'?'register':'signin')} style={{ background:'none', border:'none', color:'var(--rust)', fontWeight:700, cursor:'pointer', fontFamily:"'DM Sans'", fontSize:'0.72rem' }}>
                {tab==='signin'?'Register':'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════
   MAIN HOME PAGE
══════════════════════════════════════════════════════ */
const HomePage = () => {
  const [newsData, setNewsData] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [modalOpen, setModalOpen]           = useState(false);
  const [subbed, setSubbed]                 = useState(false);
  const { user } = useContext(AuthContext);

  const all      = newsData.filter(a => activeCategory==='All' || a.category===activeCategory);
  const featured = all.find(n => n.isFeatured) || all[0];
  const secondary= all.filter(n => n.id !== featured?.id).slice(0, 2);
  const gridNews = all.filter(n => n.id !== featured?.id).slice(2, 11);
  const trending = all.slice(0, 5);
  const opinions = all.slice(5, 8);
  const worldNews= all.filter(n => n.category==='World'||n.category==='Politics').slice(0, 4);
  const techNews = all.filter(n => n.category === 'Technology').slice(0, 3);
useEffect(() => {
  newsAPI.getAll()
    .then(res => {

      const articles = res.data?.data || [];

      const news = articles.map(n => ({
        ...n,
        id: n._id
      }));

      setNewsData(news);

      console.log("NEWS LOADED:", news);

    })
    .catch(err => console.log(err));
}, []);
  useEffect(() => {
    if (user) return;
    const h = () => {
      if (window.scrollY > 650 && !sessionStorage.getItem('fp_modal')) {
        setModalOpen(true);
        sessionStorage.setItem('fp_modal','1');
      }
    };
    window.addEventListener('scroll', h, { passive:true });
    return () => window.removeEventListener('scroll', h);
  }, [user]);

  const BREAKING = [
    '🔴 Sensex hits all-time high of 80,412 points amid broad-based rally',
    '🌏 India signs landmark trade pact with 14 Indo-Pacific nations',
    '⚡ ISRO Aditya-L1 returns unprecedented solar storm data to ground stations',
    '🏏 Rohit Sharma breaks ODI century record in dramatic Kolkata match',
    '🤖 OpenAI announces GPT-5 with real-time multimodal reasoning',
    '💉 WHO declares end of mpox global health emergency after 18 months',
  ];

  return (
    <>
      <style>{CSS}</style>
      <div style={{ background:'var(--cream)', minHeight:'100vh' }}>
        <Navbar/>
        <MarketsStrip/>

        {/* ── Breaking news ticker ── */}
        <div style={{ background:'var(--ink)', color:'var(--cream)', padding:'7px 0', overflow:'hidden', display:'flex', alignItems:'center', borderBottom:'1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ background:'var(--rust)', padding:'4px 16px', fontFamily:"'Bebas Neue'", fontSize:'0.82rem', letterSpacing:'0.12em', flexShrink:0, display:'flex', alignItems:'center', gap:7, whiteSpace:'nowrap' }}>
            <span style={{ width:7,height:7,borderRadius:'50%',background:'#fff',display:'inline-block',animation:'hp-live 1.4s ease infinite' }}/>
            BREAKING
          </div>
          <div style={{ overflow:'hidden', flex:1 }}>
            <div className="hp-ticker-track" style={{ paddingLeft:'2rem' }}>
              {[...BREAKING,...BREAKING].map((t,i) => (
                <span key={i} style={{ fontFamily:"'DM Sans'", fontSize:'0.74rem', fontWeight:500, letterSpacing:'0.03em' }}>
                  {t}<span style={{ color:'var(--rust)', margin:'0 2rem' }}>◆</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Edition bar ── */}
        <div style={{ maxWidth:1320, margin:'0 auto', padding:'0 1.5rem' }}>
          <div className="hp-edition" style={{ marginTop:8 }}>
            <span>{new Date().toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</span>
            <span className="f-display" style={{ fontSize:'0.9rem', color:'var(--rust)', letterSpacing:'0.1em' }}>FactPulse</span>
            <span>Vol. I · No. 312 · Est. 2024</span>
          </div>
        </div>

        {/* ── Category strip ── */}
        <div style={{ background:'var(--white)', borderBottom:'1px solid var(--border)', position:'sticky', top:68, zIndex:30, overflowX:'auto' }}>
          <div style={{ maxWidth:1320, margin:'0 auto', padding:'10px 1.5rem', display:'flex', gap:8, minWidth:'max-content' }}>
            {['All',...categories].map(cat => (
              <button key={cat} className={`hp-pill${activeCategory===cat?' active':''}`} onClick={() => setActiveCategory(cat)}>{cat}</button>
            ))}
          </div>
        </div>

        <main style={{ maxWidth:1320, margin:'0 auto', padding:'2.5rem 1.5rem' }}>

          {/* ════ HERO GRID ════════════════════════════ */}
          <section style={{ marginBottom:'3rem' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:'1.5rem' }}>
              {/* Left: hero + two tall cards */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.25rem' }}>
                <HeroCard article={featured}/>
                {secondary.map((a,i) => <TallCard key={a.id} article={a} delay={0.12+i*0.08}/>)}
              </div>
              {/* Right sidebar */}
              <div style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>
                <FactWidget/>
                <VideoWidget article={all[3]}/>
              </div>
            </div>
          </section>

          {/* ════ LATEST + TRENDING ════════════════════ */}
          <section style={{ display:'grid', gridTemplateColumns:'1fr 300px', gap:'3rem', marginBottom:'3.5rem' }}>
            {/* News grid */}
            <div>
              <SecHead title="Latest Headlines" sub={`${all.length} stories`} delay={0}/>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.25rem' }}>
                {gridNews.map((a,i) => (
                  <div key={a.id} className="hp-reveal" style={{ animationDelay:`${i*0.05}s` }}>
                    <NewsCard article={a}/>
                  </div>
                ))}
              </div>
            </div>
            {/* Trending sidebar */}
            <div>
              <SecHead title="Trending" sub="Most read" color="rust" delay={0.1}/>
              {trending.map((a,i) => <TrendingRow key={a.id} article={a} index={i} delay={0.05+i*0.06}/>)}
              {/* Pull quote */}
              <div style={{ marginTop:'2rem', padding:'1.25rem', background:'var(--paper)', borderLeft:'3px solid var(--gold)' }}>
                <p className="f-serif" style={{ fontSize:'0.95rem', fontStyle:'italic', lineHeight:1.55, color:'var(--ink)', marginBottom:10 }}>
                  "We don't just report the news — we verify it, so you don't have to."
                </p>
                <span style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--muted)' }}>— The FactPulse Editorial Board</span>
              </div>
            </div>
          </section>

          {/* ════ ORNAMENT ════════════════════════════ */}
          <div className="hp-orn" style={{ marginBottom:'3rem' }}>◆ World &amp; Politics ◆</div>

          {/* ════ WORLD NEWS ══════════════════════════ */}
          {worldNews.length > 0 && (
            <section style={{ marginBottom:'3.5rem' }}>
              <SecHead title="World & Politics" sub="Global Coverage" color="navy" delay={0}/>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1.25rem' }}>
                {worldNews.map((a,i) => (
                  <div key={a.id} className="hp-reveal" style={{ animationDelay:`${i*0.07}s` }}>
                    <NewsCard article={a}/>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ════ OPINION + TECH ══════════════════════ */}
          <section style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3rem', marginBottom:'3.5rem' }}>
            {/* Opinions */}
            <div>
              <SecHead title="Opinion" sub="Perspectives" color="rust" delay={0}/>
              <div style={{ display:'flex', flexDirection:'column', gap:'1px' }}>
                {opinions.map((a,i) => <OpinionCard key={a.id} article={a} delay={i*0.07}/>)}
              </div>
            </div>
            {/* Tech / Science */}
            <div>
              <SecHead title="Tech & Science" sub="Innovation" color="gold" delay={0.1}/>
              <div style={{ display:'flex', flexDirection:'column' }}>
                {(techNews.length ? techNews : all.slice(8,11)).map((a,i) => (
                  <Link key={a.id} to={`/news/${a.id}`} className="hp-reveal" style={{ animationDelay:`${i*0.06}s`, display:'flex', gap:14, padding:'13px 0', borderBottom:'1px solid var(--border)', alignItems:'flex-start' }}>
                    <div style={{ flex:1 }}>
                      <span style={{ fontFamily:"'DM Sans'", fontSize:'0.58rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--gold)', display:'block', marginBottom:4 }}>{a.category}</span>
                      <h4 className="f-serif" style={{ fontSize:'0.9rem', fontWeight:700, lineHeight:1.38, color:'var(--ink)', marginBottom:5 }}>{a.title}</h4>
                      <span style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', color:'var(--muted)', display:'flex', alignItems:'center', gap:3 }}><Clock size={9}/>{a.readTime||'4 min read'}</span>
                    </div>
                    {a.image && <div style={{ width:78, height:70, flexShrink:0, overflow:'hidden' }}><img src={a.image} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }}/></div>}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* ════ NEWSLETTER ══════════════════════════ */}
          <div style={{ background:'var(--ink)', padding:'3.5rem 3rem', position:'relative', overflow:'hidden', marginBottom:0 }}>
            <div style={{ position:'absolute', right:'2rem', top:'50%', transform:'translateY(-50%)', fontFamily:"'Bebas Neue'", fontSize:'10rem', color:'rgba(255,255,255,0.03)', lineHeight:1, userSelect:'none', pointerEvents:'none' }}>FP</div>
            <div style={{ position:'absolute', top:0, right:0, width:'35%', height:'100%', background:'linear-gradient(to left, rgba(191,70,38,0.13), transparent)', pointerEvents:'none' }}/>
            <div style={{ position:'relative', maxWidth:540 }}>
              <span style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:700, letterSpacing:'0.2em', textTransform:'uppercase', color:'var(--gold)', display:'block', marginBottom:10 }}>Daily Briefing</span>
              <h3 className="f-serif" style={{ fontSize:'clamp(1.6rem,3vw,2.6rem)', color:'#fff', fontWeight:900, fontStyle:'italic', lineHeight:1.15, marginBottom:12 }}>Truth, Every Morning.</h3>
              <p style={{ fontFamily:"'DM Sans'", fontSize:'0.84rem', color:'rgba(255,255,255,0.42)', lineHeight:1.7, marginBottom:'1.75rem' }}>
                Join <strong style={{ color:'rgba(255,255,255,0.75)' }}>147,000+</strong> readers who start their day with verified, spin-free news from FactPulse.
              </p>
              {subbed ? (
                <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(74,222,128,0.12)', border:'1px solid rgba(74,222,128,0.3)', color:'#4ade80', padding:'12px 20px', fontFamily:"'DM Sans'", fontSize:'0.8rem', fontWeight:600 }}>
                  ✓ You're subscribed! Check your inbox.
                </div>
              ) : (
                <div style={{ display:'flex', gap:0, flexWrap:'wrap' }}>
                  <div style={{ position:'relative', flex:1, minWidth:180 }}>
                    <Mail size={14} style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.3)' }}/>
                    <input type="email" placeholder="your@email.com" className="hp-nl-input" style={{ paddingLeft:40, width:'100%' }}/>
                  </div>
                  <button className="hp-nl-btn" onClick={() => setSubbed(true)}>Subscribe →</button>
                </div>
              )}
              <p style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', color:'rgba(255,255,255,0.22)', marginTop:10, letterSpacing:'0.06em' }}>
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>

        </main>

        <Footer/>
        {modalOpen && <AuthModal onClose={() => setModalOpen(false)}/>}
      </div>
    </>
  );
};

export default HomePage;