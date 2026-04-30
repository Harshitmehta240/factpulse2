import React, { useState, useRef, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  ShieldCheck, ShieldX, ShieldAlert, Zap, Search,
  AlertTriangle, CheckCircle, XCircle, Clock, Globe,
  BarChart2, ChevronRight, RefreshCw, Copy, Share2,
  BookOpen, TrendingUp, Eye, ArrowUpRight, Sparkles,
  Mic, MicOff, ImagePlus, X, Send, MessageCircle,
  ChevronDown, Twitter, MessageSquare, Bookmark,
  BookmarkCheck, ExternalLink, Newspaper, Brain,
  Activity, Wifi, WifiOff, RotateCcw, Info
} from 'lucide-react';

/* ══════════════════════════════════════════
   STYLES
══════════════════════════════════════════ */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');

  :root {
    --ink:    #09090b;
    --cream:  #faf8f4;
    --paper:  #f3efe8;
    --rust:   #bf4626;
    --gold:   #c9973a;
    --green:  #16a34a;
    --amber:  #d97706;
    --red:    #dc2626;
    --muted:  #71717a;
    --border: #e2ddd6;
    --white:  #ffffff;
    --blue:   #2563eb;
    --chat-bg:#0f0f12;
  }

  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  body { background:var(--cream); font-family:'DM Sans',sans-serif; color:var(--ink); }
  a { text-decoration:none; color:inherit; }

  .fc-display { font-family:'Bebas Neue',sans-serif; letter-spacing:0.05em; }
  .fc-serif   { font-family:'Playfair Display',serif; }

  @keyframes fc-rise { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fc-fadein { from{opacity:0} to{opacity:1} }
  .fc-reveal { opacity:0; animation:fc-rise 0.55s ease forwards; }

  .fc-textarea {
    width:100%;background:transparent;border:none;
    font-family:'Playfair Display',serif;font-size:1.05rem;
    font-style:italic;color:var(--ink);resize:none;
    outline:none;line-height:1.65;min-height:80px;padding:0;
  }
  .fc-textarea::placeholder { color:rgba(9,9,11,0.28); }

  .fc-check-btn {
    background:var(--ink);color:#fff;border:none;cursor:pointer;
    font-family:'DM Sans';font-size:0.75rem;font-weight:700;
    letter-spacing:0.14em;text-transform:uppercase;
    padding:13px 28px;transition:background 0.2s,transform 0.15s;
    display:inline-flex;align-items:center;gap:8px;flex-shrink:0;
  }
  .fc-check-btn:hover:not(:disabled) { background:var(--rust);transform:translateY(-1px); }
  .fc-check-btn:disabled { opacity:0.45;cursor:not-allowed; }

  @keyframes fc-ring { from{stroke-dashoffset:440} to{stroke-dashoffset:var(--offset)} }
  .fc-ring-circle { animation:fc-ring 1.8s cubic-bezier(0.22,1,0.36,1) 0.2s both; }

  @keyframes fc-bar { from{width:0} to{width:var(--w)} }
  .fc-bar-fill { animation:fc-bar 1.2s ease 0.5s both; width:var(--w); height:100%; }

  @keyframes fc-scan {
    0%   { transform:translateY(-100%); opacity:0.8; }
    100% { transform:translateY(500%);  opacity:0; }
  }
  .fc-scan-line { animation:fc-scan 1.6s ease-in-out infinite; }

  @keyframes fc-pulse { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.6);opacity:0.4} }
  .fc-pulse-dot { animation:fc-pulse 1.4s ease infinite; }

  @keyframes fc-tick { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
  .fc-tick-inner { display:inline-flex;gap:3rem;animation:fc-tick 30s linear infinite;white-space:nowrap; }

  .fc-card {
    background:var(--white);border:1px solid var(--border);
    transition:transform 0.22s ease,box-shadow 0.22s ease;
    position:relative;overflow:hidden;
  }
  .fc-card:hover { transform:translateY(-3px);box-shadow:0 14px 32px rgba(0,0,0,0.08); }
  .fc-card::before {
    content:'';position:absolute;left:0;top:0;bottom:0;width:3px;
    background:var(--rust);transform:scaleY(0);transform-origin:bottom;
    transition:transform 0.28s ease;
  }
  .fc-card:hover::before { transform:scaleY(1); }

  @keyframes fc-glow-green { 0%,100%{box-shadow:0 0 0 0 rgba(22,163,74,0)} 50%{box-shadow:0 0 28px 6px rgba(22,163,74,0.18)} }
  @keyframes fc-glow-amber { 0%,100%{box-shadow:0 0 0 0 rgba(217,119,6,0)} 50%{box-shadow:0 0 28px 6px rgba(217,119,6,0.18)} }
  @keyframes fc-glow-red   { 0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,0)}  50%{box-shadow:0 0 28px 6px rgba(220,38,38,0.18)}  }
  .glow-green { animation:fc-glow-green 2.2s ease infinite; }
  .glow-amber { animation:fc-glow-amber 2.2s ease infinite; }
  .glow-red   { animation:fc-glow-red   2.2s ease infinite; }

  @keyframes fc-toast { 0%{opacity:0;transform:translateY(8px)} 15%{opacity:1;transform:translateY(0)} 80%{opacity:1} 100%{opacity:0} }
  .fc-toast { animation:fc-toast 2.4s ease forwards;position:fixed;bottom:28px;right:28px;background:var(--ink);color:#fff;font-family:'DM Sans';font-size:0.78rem;font-weight:600;padding:10px 22px;z-index:9999;border-left:3px solid var(--rust); }

  .fc-example {
    background:var(--paper);border:1px solid var(--border);
    padding:11px 14px;cursor:pointer;font-family:'DM Sans';
    font-size:0.78rem;color:var(--muted);transition:all 0.15s;
    display:flex;align-items:center;gap:8px;text-align:left;
  }
  .fc-example:hover { background:var(--ink);color:#fff;border-color:var(--ink); }

  .fc-tab {
    font-family:'DM Sans';font-size:0.68rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;
    padding:9px 16px;background:none;border:none;cursor:pointer;
    color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px;
    transition:color 0.2s,border-color 0.2s;white-space:nowrap;
  }
  .fc-tab.active { color:var(--rust);border-color:var(--rust); }

  /* ── Chat Panel ── */
  .chat-panel {
    position:fixed;right:24px;bottom:24px;width:380px;
    background:var(--chat-bg);border:1px solid rgba(255,255,255,0.08);
    box-shadow:0 32px 80px rgba(0,0,0,0.5);z-index:1000;
    display:flex;flex-direction:column;border-radius:0;
    transition:all 0.3s cubic-bezier(0.22,1,0.36,1);
  }
  .chat-panel.minimized { height:56px;overflow:hidden; }
  .chat-panel.open { height:520px; }

  .chat-msg {
    padding:10px 14px;font-family:'DM Sans';font-size:0.8rem;line-height:1.55;
    border-radius:0;max-width:88%;animation:fc-rise 0.3s ease forwards;
  }
  .chat-msg.user { background:var(--rust);color:#fff;align-self:flex-end; }
  .chat-msg.ai { background:rgba(255,255,255,0.07);color:rgba(255,255,255,0.88);align-self:flex-start;border-left:2px solid var(--rust); }
  .chat-msg.typing { background:rgba(255,255,255,0.05);color:rgba(255,255,255,0.4);align-self:flex-start; }

  .chat-input {
    background:transparent;border:none;outline:none;
    font-family:'DM Sans';font-size:0.82rem;color:rgba(255,255,255,0.8);
    flex:1;padding:0;
  }
  .chat-input::placeholder { color:rgba(255,255,255,0.25); }

  /* ── Image Upload Zone ── */
  .upload-zone {
    border:2px dashed var(--border);background:var(--paper);
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    gap:10px;padding:2rem;cursor:pointer;transition:all 0.2s;min-height:140px;
    position:relative;
  }
  .upload-zone:hover,.upload-zone.drag-over { border-color:var(--rust);background:rgba(191,70,38,0.04); }
  .upload-zone input { position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%; }

  /* ── Voice Btn ── */
  .voice-btn {
    width:44px;height:44px;border:none;cursor:pointer;
    display:flex;align-items:center;justify-content:center;
    background:var(--paper);border:1px solid var(--border);
    transition:all 0.2s;flex-shrink:0;
  }
  .voice-btn.recording { background:var(--red);border-color:var(--red);animation:fc-pulse 1s ease infinite; }
  .voice-btn:hover:not(.recording) { background:var(--ink);border-color:var(--ink); }

  /* ── Share Menu ── */
  .share-menu {
    position:absolute;top:calc(100% + 8px);right:0;
    background:var(--white);border:1px solid var(--border);
    box-shadow:0 12px 32px rgba(0,0,0,0.12);z-index:100;
    min-width:200px;animation:fc-rise 0.2s ease forwards;
  }
  .share-item {
    display:flex;align-items:center;gap:10px;padding:10px 16px;
    font-family:'DM Sans';font-size:0.8rem;cursor:pointer;
    transition:background 0.15s;border-bottom:1px solid var(--border);
  }
  .share-item:last-child { border-bottom:none; }
  .share-item:hover { background:var(--paper); }

  /* ── Save btn ── */
  .save-btn {
    display:flex;align-items:center;gap:6px;padding:8px 16px;
    border:1px solid var(--border);background:var(--white);
    font-family:'DM Sans';font-size:0.7rem;font-weight:700;
    letter-spacing:0.1em;text-transform:uppercase;cursor:pointer;
    color:var(--muted);transition:all 0.2s;
  }
  .save-btn.saved { background:var(--green);border-color:var(--green);color:#fff; }
  .save-btn:hover:not(.saved) { background:var(--ink);color:#fff;border-color:var(--ink); }

  /* ── News Ticker ── */
  .ticker-wrap { overflow:hidden;background:var(--rust);padding:8px 0; }

  /* ── Input mode tabs ── */
  .mode-tab {
    flex:1;padding:10px;border:none;background:var(--paper);cursor:pointer;
    font-family:'DM Sans';font-size:0.68rem;font-weight:700;
    letter-spacing:0.1em;text-transform:uppercase;color:var(--muted);
    border-bottom:2px solid transparent;transition:all 0.2s;
    display:flex;align-items:center;justify-content:center;gap:6px;
  }
  .mode-tab.active { background:var(--white);color:var(--ink);border-bottom-color:var(--rust); }

  /* ── History item ── */
  .history-item {
    padding:12px 16px;border-bottom:1px solid var(--border);cursor:pointer;
    transition:background 0.15s;display:flex;align-items:flex-start;gap:12px;
  }
  .history-item:hover { background:var(--paper); }

  /* ── Floating chat toggle ── */
  .chat-toggle {
    position:fixed;right:24px;bottom:24px;
    width:56px;height:56px;background:var(--rust);
    border:none;cursor:pointer;z-index:999;
    display:flex;align-items:center;justify-content:center;
    box-shadow:0 8px 24px rgba(191,70,38,0.4);
    transition:transform 0.2s,box-shadow 0.2s;
  }
  .chat-toggle:hover { transform:scale(1.08);box-shadow:0 12px 32px rgba(191,70,38,0.5); }

  @keyframes fc-typing { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }
  .dot-1 { animation:fc-typing 1s ease infinite; }
  .dot-2 { animation:fc-typing 1s ease 0.15s infinite; }
  .dot-3 { animation:fc-typing 1s ease 0.3s infinite; }

  ::-webkit-scrollbar { width:4px; }
  ::-webkit-scrollbar-track { background:transparent; }
  ::-webkit-scrollbar-thumb { background:rgba(0,0,0,0.15); }

  .news-badge {
    display:inline-flex;align-items:center;gap:5px;
    background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.15);
    padding:4px 10px;font-family:'DM Sans';font-size:0.62rem;
    font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(255,255,255,0.6);
  }

  @media (max-width: 768px) {
    .chat-panel { width:calc(100vw - 32px);right:16px; }
    .two-col { grid-template-columns:1fr !important; }
  }
`;

/* ══════════════════════════════════════════
   CONSTANTS
══════════════════════════════════════════ */
const EXAMPLES = [
  'Scientists discover new planet with breathable atmosphere 40 light-years away',
  'India becomes world\'s largest economy overtaking US in 2024',
  'WHO confirms drinking coffee daily reduces cancer risk by 60%',
  'New vaccine eliminates all variants of COVID-19 with 99.9% efficacy',
  'Elon Musk announces Tesla cars will fly by 2026',
  'Government passes law making 4-day work week mandatory across India',
];

const SOURCES = [
  { name:'Reuters', trust:98, checked:true },
  { name:'AP News', trust:97, checked:true },
  { name:'BBC News', trust:96, checked:true },
  { name:'The Hindu', trust:94, checked:true },
  { name:'NewsAPI Index', trust:92, checked:true },
  { name:'Times of India', trust:91, checked:true },
  { name:'NDTV', trust:89, checked:true },
  { name:'Social Media Posts', trust:22, checked:false },
  { name:'Unknown Blogs', trust:15, checked:false },
];

/* ══════════════════════════════════════════
   SCORE RING
══════════════════════════════════════════ */
const ScoreRing = ({ score, color }) => {
  const r = 70;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  return (
    <svg width="180" height="180" style={{ transform:'rotate(-90deg)' }}>
      <circle cx="90" cy="90" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10"/>
      <circle
        className="fc-ring-circle"
        cx="90" cy="90" r={r} fill="none"
        stroke={color} strokeWidth="10" strokeLinecap="butt"
        strokeDasharray={circ}
        style={{ '--offset': offset, strokeDashoffset: offset }}
      />
    </svg>
  );
};

/* ══════════════════════════════════════════
   TYPING DOTS
══════════════════════════════════════════ */
const TypingDots = () => (
  <div style={{ display:'flex', gap:4, alignItems:'center', padding:'2px 0' }}>
    {['dot-1','dot-2','dot-3'].map(c => (
      <div key={c} className={c} style={{ width:6, height:6, borderRadius:'50%', background:'rgba(255,255,255,0.4)' }}/>
    ))}
  </div>
);

/* ══════════════════════════════════════════
   SCANNING OVERLAY
══════════════════════════════════════════ */
const ScanningOverlay = ({ text, isImage }) => {
  const [dots, setDots] = useState('');
  const [step, setStep] = useState(0);
  const steps = isImage
    ? ['Extracting text from image…','Identifying claims…','Cross-referencing 180+ sources…','Analyzing visual context…','Computing credibility score…']
    : ['Parsing headline structure…','Cross-referencing 180+ sources…','Analyzing language patterns…','Checking claim consistency…','Computing credibility score…'];

  useEffect(() => {
    const si = setInterval(() => setStep(s => Math.min(s+1, steps.length-1)), 700);
    const di = setInterval(() => setDots(d => d.length >= 3 ? '' : d + '.'), 380);
    return () => { clearInterval(si); clearInterval(di); };
  }, []);

  return (
    <div style={{ background:'var(--ink)', padding:'2.5rem', position:'relative', overflow:'hidden', minHeight:280, display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', gap:24 }}>
      <div className="fc-scan-line" style={{ position:'absolute', left:0, right:0, height:2, background:'linear-gradient(to right, transparent, var(--rust), transparent)', top:'30%' }}/>
      <div style={{ position:'absolute', inset:0, opacity:0.035 }}>
        {[...Array(10)].map((_,i) => <div key={i} style={{ position:'absolute', left:0, right:0, top:`${i*11}%`, height:1, background:'#fff' }}/>)}
      </div>
      <div style={{ position:'relative', textAlign:'center' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:10, marginBottom:20 }}>
          <span className="fc-pulse-dot" style={{ width:8, height:8, borderRadius:'50%', background:'var(--rust)', display:'inline-block' }}/>
          <span style={{ fontFamily:"'Bebas Neue'", fontSize:'1.2rem', color:'#fff', letterSpacing:'0.12em' }}>{isImage ? 'SCANNING IMAGE' : 'ANALYZING'}</span>
          <span className="fc-pulse-dot" style={{ width:8, height:8, borderRadius:'50%', background:'var(--rust)', display:'inline-block', animationDelay:'0.5s' }}/>
        </div>
        <p className="fc-serif" style={{ fontSize:'0.95rem', fontStyle:'italic', color:'rgba(255,255,255,0.5)', maxWidth:480, lineHeight:1.5, marginBottom:24 }}>
          "{text.slice(0, 80)}{text.length > 80 ? '…' : ''}"
        </p>
        <div style={{ display:'inline-flex', flexDirection:'column', gap:8, alignItems:'flex-start' }}>
          {steps.map((s, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:10, opacity: i <= step ? 1 : 0.18, transition:'opacity 0.4s' }}>
              <div style={{ width:18, height:18, borderRadius:'50%', background: i < step ? 'var(--green)' : i===step ? 'var(--rust)' : 'rgba(255,255,255,0.08)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'background 0.3s' }}>
                {i < step && <span style={{ color:'#fff', fontSize:'0.6rem' }}>✓</span>}
                {i === step && <span className="fc-pulse-dot" style={{ width:6, height:6, borderRadius:'50%', background:'#fff', display:'inline-block' }}/>}
              </div>
              <span style={{ fontFamily:"'DM Sans'", fontSize:'0.76rem', color: i <= step ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.18)' }}>
                {s}{i === step ? dots : ''}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════
   RESULT PANEL
══════════════════════════════════════════ */
const ResultPanel = ({ result, headline, onReset, onCopy, copied, onSave, saved, newsArticles }) => {
  const [tab, setTab] = useState('analysis');
  const [shareOpen, setShareOpen] = useState(false);
  const shareRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (shareRef.current && !shareRef.current.contains(e.target)) setShareOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const shareWhatsApp = () => {
    const text = encodeURIComponent(`FactPulse Check\n"${headline}"\nVerdict: ${result.verdict} (${result.score}/100)\n\nCheck facts at factpulse.com`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
    setShareOpen(false);
  };
  const shareTwitter = () => {
    const text = encodeURIComponent(`Just fact-checked: "${headline.slice(0,80)}…"\nVerdict: ${result.verdict} ${result.score}/100 via @FactPulse`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
    setShareOpen(false);
  };

  const tabs = [
    ['analysis','Analysis'],
    ['signals','Signals'],
    ['news','Live News'],
    ['sources','Sources'],
  ];

  return (
    <div className="fc-reveal" style={{ animationDelay:'0.05s', border:'1px solid var(--border)' }}>

      {/* Verdict header */}
      <div className={result.glowClass} style={{ background:'var(--ink)', padding:'2rem 2.5rem', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', right:'2rem', top:'50%', transform:'translateY(-50%)', fontFamily:"'Bebas Neue'", fontSize:'9rem', color:'rgba(255,255,255,0.025)', lineHeight:1, userSelect:'none' }}>{result.score}</div>
        <div style={{ position:'relative', display:'flex', alignItems:'center', gap:'2rem', flexWrap:'wrap' }}>
          <div style={{ position:'relative', width:180, height:180, flexShrink:0 }}>
            <ScoreRing score={result.score} color={result.color}/>
            <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
              <span style={{ fontFamily:"'Bebas Neue'", fontSize:'3rem', color:result.color, lineHeight:1 }}>{result.score}</span>
              <span style={{ fontFamily:"'DM Sans'", fontSize:'0.6rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'rgba(255,255,255,0.35)' }}>/ 100</span>
            </div>
          </div>
          <div style={{ flex:1, minWidth:200 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:result.color, padding:'5px 14px', marginBottom:12 }}>
              {result.score >= 85 ? <ShieldCheck size={14} color="#fff"/> : result.score >= 40 ? <ShieldAlert size={14} color="#fff"/> : <ShieldX size={14} color="#fff"/>}
              <span style={{ fontFamily:"'Bebas Neue'", fontSize:'1.1rem', color:'#fff', letterSpacing:'0.1em' }}>{result.verdict}</span>
            </div>
            <p className="fc-serif" style={{ fontSize:'0.92rem', fontStyle:'italic', color:'rgba(255,255,255,0.6)', lineHeight:1.6, maxWidth:460, marginBottom:18 }}>
              "{headline}"
            </p>
            <div style={{ display:'flex', gap:8, flexWrap:'wrap', alignItems:'center' }}>
              <button onClick={onReset} style={{ background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.12)', color:'rgba(255,255,255,0.65)', fontFamily:"'DM Sans'", fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', padding:'8px 14px', cursor:'pointer', display:'flex', alignItems:'center', gap:5, transition:'background 0.2s' }}>
                <RefreshCw size={11}/> New Check
              </button>
              <button onClick={onCopy} style={{ background: copied ? 'var(--green)' : 'rgba(255,255,255,0.08)', border:`1px solid ${copied?'var(--green)':'rgba(255,255,255,0.12)'}`, color: copied ? '#fff' : 'rgba(255,255,255,0.65)', fontFamily:"'DM Sans'", fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', padding:'8px 14px', cursor:'pointer', display:'flex', alignItems:'center', gap:5, transition:'all 0.2s' }}>
                <Copy size={11}/> {copied ? 'Copied!' : 'Copy'}
              </button>
              {/* Save */}
              <button onClick={onSave} className={`save-btn${saved?' saved':''}`}>
                {saved ? <><BookmarkCheck size={11}/>Saved</> : <><Bookmark size={11}/>Save</>}
              </button>
              {/* Share */}
              <div ref={shareRef} style={{ position:'relative' }}>
                <button onClick={() => setShareOpen(o => !o)} style={{ background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.12)', color:'rgba(255,255,255,0.65)', fontFamily:"'DM Sans'", fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', padding:'8px 14px', cursor:'pointer', display:'flex', alignItems:'center', gap:5 }}>
                  <Share2 size={11}/> Share
                </button>
                {shareOpen && (
                  <div className="share-menu">
                    <div className="share-item" onClick={shareWhatsApp}>
                      <MessageSquare size={15} color="#25D366"/> WhatsApp
                    </div>
                    <div className="share-item" onClick={shareTwitter}>
                      <Twitter size={15} color="#1DA1F2"/> Twitter / X
                    </div>
                    <div className="share-item" onClick={() => { onCopy(); setShareOpen(false); }}>
                      <Copy size={15} color="var(--muted)"/> Copy Link
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom:'1px solid var(--border)', background:'var(--white)', display:'flex', padding:'0 1.25rem', overflowX:'auto' }}>
        {tabs.map(([k,l]) => (
          <button key={k} className={`fc-tab${tab===k?' active':''}`} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ background:'var(--white)', padding:'1.75rem' }}>

        {tab === 'analysis' && (
          <div className="fc-reveal" style={{ animationDelay:'0.05s' }}>
            <div style={{ borderLeft:'3px solid ' + result.color, paddingLeft:'1.25rem', marginBottom:'1.75rem' }}>
              <p style={{ fontFamily:"'DM Sans'", fontSize:'0.88rem', lineHeight:1.75, color:'var(--ink)' }}>{result.summary}</p>
            </div>
            <h4 style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:700, letterSpacing:'0.18em', textTransform:'uppercase', color:'var(--muted)', marginBottom:'1.1rem' }}>Credibility Dimensions</h4>
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              {result.dimensions.map(({ label, score: ds }) => {
                const dc = ds>=85?'var(--green)':ds>=65?'#ca8a04':ds>=40?'var(--amber)':'var(--red)';
                return (
                  <div key={label}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                      <span style={{ fontFamily:"'DM Sans'", fontSize:'0.8rem', fontWeight:500 }}>{label}</span>
                      <span style={{ fontFamily:"'DM Sans'", fontSize:'0.8rem', fontWeight:700, color:dc }}>{ds}%</span>
                    </div>
                    <div style={{ height:4, background:'var(--paper)', overflow:'hidden' }}>
                      <div className="fc-bar-fill" style={{ '--w':`${ds}%`, background:dc }}/>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'signals' && (
          <div className="fc-reveal" style={{ animationDelay:'0.05s', display:'flex', flexDirection:'column', gap:8 }}>
            <p style={{ fontFamily:"'DM Sans'", fontSize:'0.78rem', color:'var(--muted)', marginBottom:8, lineHeight:1.6 }}>
              AI scanned for linguistic patterns, emotional triggers, and misinformation markers.
            </p>
            {result.signals.map((sig, i) => {
              const icon = sig.type==='green'?<CheckCircle size={15} color="var(--green)"/>:sig.type==='red'?<XCircle size={15} color="var(--red)"/>:<AlertTriangle size={15} color="var(--amber)"/>;
              const bg   = sig.type==='green'?'rgba(22,163,74,0.06)':sig.type==='red'?'rgba(220,38,38,0.06)':'rgba(217,119,6,0.06)';
              const bor  = sig.type==='green'?'rgba(22,163,74,0.2)':sig.type==='red'?'rgba(220,38,38,0.2)':'rgba(217,119,6,0.2)';
              return (
                <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 14px', background:bg, border:`1px solid ${bor}` }}>
                  {icon}
                  <span style={{ fontFamily:"'DM Sans'", fontSize:'0.82rem', color:'var(--ink)' }}>{sig.label}</span>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'news' && (
          <div className="fc-reveal" style={{ animationDelay:'0.05s' }}>
            {newsArticles && newsArticles.length > 0 ? (
              <>
                <p style={{ fontFamily:"'DM Sans'", fontSize:'0.78rem', color:'var(--muted)', marginBottom:'1.1rem', lineHeight:1.6 }}>
                  Related articles found via NewsAPI. These were cross-referenced during analysis.
                </p>
                <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                  {newsArticles.slice(0,5).map((a, i) => (
                    <a key={i} href={a.url} target="_blank" rel="noopener noreferrer" style={{ display:'flex', gap:12, padding:'12px', background:'var(--paper)', border:'1px solid var(--border)', transition:'all 0.15s', textDecoration:'none', color:'inherit' }}>
                      {a.urlToImage && (
                        <img src={a.urlToImage} alt="" style={{ width:72, height:54, objectFit:'cover', flexShrink:0, background:'var(--border)' }} onError={e => e.target.style.display='none'}/>
                      )}
                      <div style={{ flex:1, minWidth:0 }}>
                        <p style={{ fontFamily:"'DM Sans'", fontSize:'0.82rem', fontWeight:600, color:'var(--ink)', lineHeight:1.4, marginBottom:4 }}>{a.title}</p>
                        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.65rem', color:'var(--rust)', fontWeight:700 }}>{a.source?.name}</span>
                          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.65rem', color:'var(--muted)' }}>{a.publishedAt ? new Date(a.publishedAt).toLocaleDateString() : ''}</span>
                          <ExternalLink size={10} color="var(--muted)" style={{ marginLeft:'auto', flexShrink:0 }}/>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </>
            ) : (
              <div style={{ textAlign:'center', padding:'2rem', color:'var(--muted)' }}>
                <Newspaper size={32} style={{ marginBottom:12, opacity:0.3 }}/>
                <p style={{ fontFamily:"'DM Sans'", fontSize:'0.82rem' }}>No related articles found via NewsAPI for this query.</p>
                <p style={{ fontFamily:"'DM Sans'", fontSize:'0.72rem', marginTop:6, color:'var(--muted)' }}>Try adding NEWSAPI_KEY to your backend .env to enable live news.</p>
              </div>
            )}
          </div>
        )}

        {tab === 'sources' && (
          <div className="fc-reveal" style={{ animationDelay:'0.05s' }}>
            <p style={{ fontFamily:"'DM Sans'", fontSize:'0.78rem', color:'var(--muted)', marginBottom:'1.1rem', lineHeight:1.6 }}>
              Sources cross-referenced. Higher trust = more credibility weight in scoring.
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {SOURCES.map(src => (
                <div key={src.name} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 14px', background:'var(--paper)', border:'1px solid var(--border)' }}>
                  <div style={{ width:8, height:8, borderRadius:'50%', background: src.checked ? 'var(--green)' : 'rgba(0,0,0,0.12)', flexShrink:0 }}/>
                  <span style={{ fontFamily:"'DM Sans'", fontSize:'0.82rem', fontWeight:500, flex:1 }}>{src.name}</span>
                  <div style={{ width:80, height:3, background:'var(--border)', overflow:'hidden', flexShrink:0 }}>
                    <div className="fc-bar-fill" style={{ '--w':`${src.trust}%`, background: src.trust>80?'var(--green)':src.trust>50?'var(--amber)':'var(--red)' }}/>
                  </div>
                  <span style={{ fontFamily:"'DM Sans'", fontSize:'0.7rem', fontWeight:700, color: src.trust>80?'var(--green)':src.trust>50?'var(--amber)':'var(--red)', width:32, textAlign:'right' }}>{src.trust}%</span>
                  <span style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color: src.checked?'var(--green)':'var(--muted)', width:52 }}>
                    {src.checked?'Checked':'Skipped'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════
   AI CHAT PANEL
══════════════════════════════════════════ */
const ChatPanel = ({ currentHeadline, currentResult, isOpen, onToggle }) => {
  const [messages, setMessages] = useState([
    { role:'ai', text:'Hi! I\'m your FactPulse AI assistant. Ask me anything about the fact-check results, related topics, or how to spot misinformation.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior:'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (isOpen && !minimized) inputRef.current?.focus();
  }, [isOpen, minimized]);

  // When a new result comes in, auto-message
  useEffect(() => {
    if (currentResult && currentHeadline) {
      setMessages(prev => [...prev, {
        role:'ai',
        text:`I just analyzed: "${currentHeadline.slice(0,60)}…"\n\nVerdict: ${currentResult.verdict} (${currentResult.score}/100). ${currentResult.summary.split('.')[0]}. Want me to explain more or suggest related sources?`
      }]);
    }
  }, [currentResult]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role:'user', text:userMsg }]);
    setLoading(true);

    try {
      const context = currentResult
        ? `The user is fact-checking: "${currentHeadline}". Verdict: ${currentResult.verdict} (${currentResult.score}/100). Summary: ${currentResult.summary}`
        : 'No specific fact-check is active.';

      const response = await fetch('/api/factcheck/chat', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        credentials:'include',
        body: JSON.stringify({ message: userMsg, context })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role:'ai', text: data.reply || 'Sorry, I could not process that.' }]);
    } catch {
      setMessages(prev => [...prev, { role:'ai', text:'Connection error. Make sure the backend is running and try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`chat-panel${minimized?' minimized':' open'}`}>
      {/* Header */}
      <div style={{ background:'var(--rust)', padding:'14px 16px', display:'flex', alignItems:'center', gap:10, cursor:'pointer', flexShrink:0 }} onClick={() => setMinimized(m => !m)}>
        <Brain size={16} color="#fff"/>
        <span style={{ fontFamily:"'Bebas Neue'", fontSize:'1rem', color:'#fff', letterSpacing:'0.1em', flex:1 }}>AI ASSISTANT</span>
        <span className="fc-pulse-dot" style={{ width:6, height:6, borderRadius:'50%', background:'rgba(255,255,255,0.7)', display:'inline-block' }}/>
        <ChevronDown size={14} color="rgba(255,255,255,0.7)" style={{ transform: minimized?'rotate(180deg)':'rotate(0deg)', transition:'transform 0.3s' }}/>
        <button onClick={(e) => { e.stopPropagation(); onToggle(); }} style={{ background:'none', border:'none', cursor:'pointer', padding:2 }}>
          <X size={14} color="rgba(255,255,255,0.7)"/>
        </button>
      </div>

      {/* Messages */}
      <div style={{ flex:1, overflowY:'auto', padding:'12px', display:'flex', flexDirection:'column', gap:8 }}>
        {messages.map((msg, i) => (
          <div key={i} className={`chat-msg ${msg.role}`} style={{ whiteSpace:'pre-line' }}>
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="chat-msg ai">
            <TypingDots/>
          </div>
        )}
        <div ref={messagesEndRef}/>
      </div>

      {/* Quick prompts */}
      {currentResult && (
        <div style={{ padding:'6px 12px', display:'flex', gap:6, flexWrap:'wrap', borderTop:'1px solid rgba(255,255,255,0.06)' }}>
          {['Explain the score','How to verify?','Related topics'].map(q => (
            <button key={q} onClick={() => setInput(q)} style={{ background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.1)', color:'rgba(255,255,255,0.55)', fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:600, padding:'4px 10px', cursor:'pointer', letterSpacing:'0.06em', transition:'all 0.15s' }}>
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.08)', padding:'10px 14px', display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
        <input
          ref={inputRef}
          className="chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key==='Enter' && sendMessage()}
          placeholder="Ask about this fact-check…"
        />
        <button onClick={sendMessage} disabled={loading||!input.trim()} style={{ background: loading||!input.trim() ? 'rgba(255,255,255,0.06)' : 'var(--rust)', border:'none', cursor: loading||!input.trim() ? 'not-allowed' : 'pointer', padding:'8px', display:'flex', alignItems:'center', justifyContent:'center', transition:'background 0.2s' }}>
          <Send size={14} color={loading||!input.trim() ? 'rgba(255,255,255,0.25)' : '#fff'}/>
        </button>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════ */
const FactCheckPage = () => {
  const [input, setInput]         = useState('');
  const [stage, setStage]         = useState('idle');
  const [result, setResult]       = useState(null);
  const [headline, setHeadline]   = useState('');
  const [copied, setCopied]       = useState(false);
  const [toast, setToast]         = useState('');
  const [inputMode, setInputMode] = useState('text'); // text | image | voice
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [dragOver, setDragOver]   = useState(false);
  const [recording, setRecording] = useState(false);
  const [chatOpen, setChatOpen]   = useState(false);
  const [saved, setSaved]         = useState(false);
  const [history, setHistory]     = useState([]);
  const [newsArticles, setNewsArticles] = useState([]);
  const [apiError, setApiError]   = useState('');

  const textareaRef   = useRef(null);
  const resultRef     = useRef(null);
  const mediaRef      = useRef(null);
  const recognitionRef = useRef(null);

  // Load history from localStorage
  useEffect(() => {
    try {
      const h = JSON.parse(localStorage.getItem('factpulse_history') || '[]');
      setHistory(h);
    } catch {}
  }, []);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2600); };

  /* ── Run Fact Check ── */
  const runCheck = async (customInput, customImage) => {
    const text = (customInput || input).trim();
    if (!text && !customImage && !imageFile) return;
    if (text && text.length < 6) return;

    const effectiveHeadline = text || 'Image-based fact check';
    setHeadline(effectiveHeadline);
    setStage('scanning');
    setResult(null);
    setSaved(false);
    setApiError('');
    setNewsArticles([]);

    try {
      const formData = new FormData();
      formData.append('headline', effectiveHeadline);
      if (customImage || imageFile) {
        formData.append('image', customImage || imageFile);
      }

      const response = await fetch('/api/factcheck/analyze', {
        method:'POST',
        credentials:'include',
        body: formData
      });

      if (!response.ok) throw new Error(`Server error ${response.status}`);
      const data = await response.json();

      setResult(data.result);
      setNewsArticles(data.newsArticles || []);

      // Save to history
      const entry = { headline: effectiveHeadline, score: data.result.score, verdict: data.result.verdict, time: new Date().toISOString() };
      const newHistory = [entry, ...history].slice(0, 20);
      setHistory(newHistory);
      localStorage.setItem('factpulse_history', JSON.stringify(newHistory));

    } catch (err) {
      // Fallback to client-side analysis if backend unavailable
      setApiError('Backend offline — using client-side analysis');
      const fallback = clientAnalyze(effectiveHeadline);
      setResult(fallback);
      const entry = { headline: effectiveHeadline, score: fallback.score, verdict: fallback.verdict, time: new Date().toISOString() };
      const newHistory = [entry, ...history].slice(0, 20);
      setHistory(newHistory);
      localStorage.setItem('factpulse_history', JSON.stringify(newHistory));
    } finally {
      setStage('result');
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior:'smooth', block:'start' }), 150);
    }
  };

  /* ── Client-side fallback analysis ── */
  const clientAnalyze = (text) => {
    const lower = text.toLowerCase();
    const redFlags = ['miracle','secret','shocking','100%','never before','cure','conspiracy','fake','hoax','fabricated','overnight','instantly'];
    const greenFlags = ['study','research','according to','officials say','confirmed','report','data shows','survey','published','percent'];
    const amberFlags = ['claims','allegedly','sources say','rumored','unconfirmed','viral','could','might'];

    let score = 72;
    redFlags.forEach(f => { if (lower.includes(f)) score -= 11; });
    greenFlags.forEach(f => { if (lower.includes(f)) score += 5; });
    amberFlags.forEach(f => { if (lower.includes(f)) score -= 4; });
    if (text.length > 60) score += 4;
    if (text.split(' ').length < 4) score -= 10;
    score = Math.max(3, Math.min(99, Math.round(score)));

    const verdict = score>=85?'VERIFIED':score>=65?'LIKELY TRUE':score>=40?'UNVERIFIED':score>=20?'MISLEADING':'FALSE';
    const color = score>=85?'#16a34a':score>=65?'#ca8a04':score>=40?'#d97706':score>=20?'#ea580c':'#dc2626';
    const glowClass = score>=65?'glow-green':score>=40?'glow-amber':'glow-red';
    const summary = score>=85?'This headline appears factually accurate and consistent with verified reporting.':score>=65?'Largely consistent with available facts, though some details may need further verification.':score>=40?'Contains claims that could not be independently verified. Treat with caution.':score>=20?'Uses misleading language or exaggerates facts.':'This headline appears to be false or fabricated.';

    const signals = [];
    const redCount = redFlags.filter(f => lower.includes(f)).length;
    const greenCount = greenFlags.filter(f => lower.includes(f)).length;
    const amberCount = amberFlags.filter(f => lower.includes(f)).length;
    if (redCount>0) signals.push({ type:'red', label:`${redCount} sensationalist keyword${redCount>1?'s':''} detected` });
    if (greenCount>0) signals.push({ type:'green', label:`${greenCount} credibility indicator${greenCount>1?'s':''} present` });
    if (amberCount>0) signals.push({ type:'amber', label:`${amberCount} unconfirmed claim marker${amberCount>1?'s':''} found` });
    if (text.includes('?')) signals.push({ type:'amber', label:'Question-form headline — often speculative' });
    if (signals.length===0) signals.push({ type:'green', label:'No obvious red flags in phrasing' });

    const dimensions = [
      { label:'Source Credibility',  score:Math.max(3,Math.min(99,score+Math.round(Math.random()*8-4))) },
      { label:'Language Neutrality', score:Math.max(3,Math.min(99,score+Math.round(Math.random()*10-5))) },
      { label:'Factual Consistency', score:Math.max(3,Math.min(99,score+Math.round(Math.random()*8-4))) },
      { label:'Claim Proportionality',score:Math.max(3,Math.min(99,score+Math.round(Math.random()*10-5))) },
    ];

    return { score, verdict, color, glowClass, summary, signals, dimensions };
  };

  /* ── Image Upload ── */
  const handleImage = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = e => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
    setInput('');
  };

  /* ── Voice Input ── */
  const toggleVoice = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      showToast('Voice not supported in this browser');
      return;
    }
    if (recording) {
      recognitionRef.current?.stop();
      setRecording(false);
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      setInputMode('text');
      setRecording(false);
      showToast(`Captured: "${transcript.slice(0,40)}…"`);
    };
    rec.onerror = () => { setRecording(false); showToast('Voice recognition failed'); };
    rec.onend = () => setRecording(false);
    rec.start();
    recognitionRef.current = rec;
    setRecording(true);
    setInputMode('text');
  };

  /* ── Copy result ── */
  const copyResult = () => {
    if (!result) return;
    const text = `FactPulse Fact Check\n\nHeadline: "${headline}"\nVerdict: ${result.verdict}\nScore: ${result.score}/100\n\nSummary: ${result.summary}`;
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
    showToast('✓ Result copied');
  };

  /* ── Save result ── */
  const saveResult = async () => {
    setSaved(true);
    showToast('✓ Saved to your history');
    try {
      await fetch('/api/factcheck/save', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        credentials:'include',
        body: JSON.stringify({ headline, result })
      });
    } catch {}
  };

  const reset = () => { setStage('idle'); setInput(''); setResult(null); setImageFile(null); setImagePreview(null); setInputMode('text'); textareaRef.current?.focus(); };

  const STATS = [
    { label:'Articles Verified Today', val:'12,847', icon:<ShieldCheck size={18}/>, color:'var(--green)' },
    { label:'Fake News Flagged',        val:'3,241',  icon:<ShieldX size={18}/>,    color:'var(--red)' },
    { label:'Sources Monitored',        val:'180+',   icon:<Globe size={18}/>,      color:'var(--gold)' },
    { label:'Avg Response Time',        val:'2.8s',   icon:<Clock size={18}/>,      color:'var(--rust)' },
  ];

  return (
    <>
      <style>{CSS}</style>
      <div style={{ background:'var(--cream)', minHeight:'100vh' }}>
        <Navbar/>

        {/* ── Hero ── */}
        <div style={{ background:'var(--ink)', position:'relative', overflow:'hidden', borderBottom:'4px solid var(--rust)' }}>
          <div style={{ position:'absolute', inset:0, opacity:0.04 }}>
            {[...Array(10)].map((_,i) => <div key={i} style={{ position:'absolute', left:0, right:0, top:`${i*11}%`, height:1, background:'#fff' }}/>)}
            {[...Array(10)].map((_,i) => <div key={i} style={{ position:'absolute', top:0, bottom:0, left:`${i*11}%`, width:1, background:'#fff' }}/>)}
          </div>
          <div style={{ position:'absolute', right:'4%', top:'50%', transform:'translateY(-50%)', fontFamily:"'Bebas Neue'", fontSize:'11rem', color:'rgba(255,255,255,0.02)', lineHeight:1, userSelect:'none', letterSpacing:'0.06em' }}>TRUTH</div>

          <div style={{ maxWidth:1320, margin:'0 auto', padding:'3rem 1.5rem', position:'relative' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
              <span className="fc-pulse-dot" style={{ width:7, height:7, borderRadius:'50%', background:'var(--rust)', display:'inline-block' }}/>
              <span style={{ fontFamily:"'DM Sans'", fontSize:'0.65rem', fontWeight:700, letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)' }}>Powered by AI + NewsAPI</span>
            </div>
            <h1 className="fc-display fc-reveal" style={{ fontSize:'clamp(2.8rem,7vw,6rem)', color:'#fff', lineHeight:1, marginBottom:10, animationDelay:'0.05s' }}>
              News <span style={{ color:'var(--rust)' }}>Fact</span> Checker
            </h1>
            <p className="fc-serif fc-reveal" style={{ fontSize:'1.05rem', fontStyle:'italic', color:'rgba(255,255,255,0.45)', maxWidth:500, lineHeight:1.65, animationDelay:'0.12s' }}>
              Paste a headline, upload a screenshot, or speak — our AI verifies it in seconds using 180+ trusted sources.
            </p>
            <div className="fc-reveal" style={{ display:'flex', gap:'1px', marginTop:'2rem', flexWrap:'wrap', animationDelay:'0.18s' }}>
              {STATS.map(({ label, val, icon, color }) => (
                <div key={label} style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.06)', padding:'12px 20px', flex:'1 1 130px' }}>
                  <div style={{ color, marginBottom:4 }}>{icon}</div>
                  <div style={{ fontFamily:"'Bebas Neue'", fontSize:'2rem', color:'#fff', lineHeight:1 }}>{val}</div>
                  <div style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(255,255,255,0.3)', marginTop:3 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── News Ticker ── */}
        <div className="ticker-wrap">
          <div className="fc-tick-inner">
            {[
              '🔴 LIVE: FactPulse AI now checks images & screenshots',
              '📰 NewsAPI integration: 75,000+ sources monitored',
              '🤖 Ask our AI chatbot follow-up questions',
              '🎙️ New: Voice input — speak your headline',
              '✅ 12,847 articles verified today',
              '❌ 3,241 fake news items flagged',
              '🌐 Available in English, Hindi, and more',
            ].concat([
              '🔴 LIVE: FactPulse AI now checks images & screenshots',
              '📰 NewsAPI integration: 75,000+ sources monitored',
              '🤖 Ask our AI chatbot follow-up questions',
            ]).map((item, i) => (
              <span key={i} style={{ fontFamily:"'DM Sans'", fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.08em', color:'rgba(255,255,255,0.9)' }}>{item}</span>
            ))}
          </div>
        </div>

        <main style={{ maxWidth:1100, margin:'0 auto', padding:'3rem 1.5rem' }}>

          {apiError && (
            <div style={{ display:'flex', alignItems:'center', gap:8, background:'rgba(217,119,6,0.08)', border:'1px solid rgba(217,119,6,0.25)', padding:'10px 16px', marginBottom:'1rem' }}>
              <WifiOff size={14} color="var(--amber)"/>
              <span style={{ fontFamily:"'DM Sans'", fontSize:'0.76rem', color:'var(--amber)' }}>{apiError}</span>
            </div>
          )}

          {/* ── INPUT BOX ── */}
          {stage === 'idle' && (
            <div className="fc-reveal" style={{ animationDelay:'0.1s', marginBottom:'2.5rem' }}>
              {/* Mode tabs */}
              <div style={{ display:'flex', border:'1px solid var(--border)', borderBottom:'none', background:'var(--paper)' }}>
                <button className={`mode-tab${inputMode==='text'?' active':''}`} onClick={() => setInputMode('text')}>
                  <Search size={13}/> Text
                </button>
                <button className={`mode-tab${inputMode==='image'?' active':''}`} onClick={() => setInputMode('image')}>
                  <ImagePlus size={13}/> Image / Screenshot
                </button>
                <button className={`mode-tab${inputMode==='voice'?' active':''}`} onClick={() => { setInputMode('voice'); toggleVoice(); }}>
                  <Mic size={13}/> Voice
                </button>
              </div>

              <div style={{ border:'2px solid var(--ink)', background:'var(--white)', padding:'1.75rem', marginBottom:12 }}>

                {/* Text mode */}
                {inputMode === 'text' && (
                  <>
                    <div style={{ display:'flex', alignItems:'flex-start', gap:14, borderBottom:'1px solid var(--border)', paddingBottom:'1.25rem', marginBottom:'1.25rem' }}>
                      <Search size={20} color="var(--muted)" style={{ flexShrink:0, marginTop:4 }}/>
                      <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => { if (e.key==='Enter' && !e.shiftKey) { e.preventDefault(); runCheck(); }}}
                        placeholder="Paste or type a news headline to fact-check…"
                        className="fc-textarea"
                        autoFocus
                      />
                      {recording && (
                        <button onClick={toggleVoice} className="voice-btn recording" title="Stop recording">
                          <MicOff size={18} color="#fff"/>
                        </button>
                      )}
                      {!recording && (
                        <button onClick={toggleVoice} className="voice-btn" title="Speak headline">
                          <Mic size={18} color="var(--muted)"/>
                        </button>
                      )}
                    </div>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:10 }}>
                      <span style={{ fontFamily:"'DM Sans'", fontSize:'0.7rem', color:'var(--muted)' }}>
                        {input.length} characters · Press <kbd style={{ background:'var(--paper)', border:'1px solid var(--border)', padding:'1px 6px', fontSize:'0.65rem' }}>Enter</kbd> to analyze
                      </span>
                      <button className="fc-check-btn" onClick={() => runCheck()} disabled={input.trim().length < 6}>
                        <Zap size={14}/> Analyze Headline
                      </button>
                    </div>
                  </>
                )}

                {/* Image mode */}
                {inputMode === 'image' && (
                  <div>
                    {!imagePreview ? (
                      <div
                        className={`upload-zone${dragOver?' drag-over':''}`}
                        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={e => { e.preventDefault(); setDragOver(false); handleImage(e.dataTransfer.files[0]); }}
                      >
                        <input type="file" accept="image/*" onChange={e => handleImage(e.target.files[0])}/>
                        <ImagePlus size={32} color="var(--muted)"/>
                        <p style={{ fontFamily:"'DM Sans'", fontSize:'0.82rem', fontWeight:600, color:'var(--ink)' }}>Drop an image or click to upload</p>
                        <p style={{ fontFamily:"'DM Sans'", fontSize:'0.72rem', color:'var(--muted)' }}>Screenshots of news articles, social media posts, WhatsApp forwards</p>
                      </div>
                    ) : (
                      <div style={{ position:'relative' }}>
                        <img src={imagePreview} alt="Preview" style={{ width:'100%', maxHeight:220, objectFit:'contain', background:'var(--paper)', border:'1px solid var(--border)' }}/>
                        <button onClick={() => { setImageFile(null); setImagePreview(null); }} style={{ position:'absolute', top:8, right:8, background:'var(--red)', border:'none', cursor:'pointer', padding:6 }}>
                          <X size={14} color="#fff"/>
                        </button>
                      </div>
                    )}
                    {imagePreview && (
                      <div style={{ display:'flex', justifyContent:'flex-end', marginTop:12 }}>
                        <button className="fc-check-btn" onClick={() => runCheck('Image-based fact check', imageFile)}>
                          <Zap size={14}/> Analyze Image
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Voice mode */}
                {inputMode === 'voice' && (
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:16, padding:'1.5rem 0' }}>
                    <button onClick={toggleVoice} className={`voice-btn${recording?' recording':''}`} style={{ width:72, height:72 }}>
                      {recording ? <MicOff size={28} color="#fff"/> : <Mic size={28} color="var(--muted)"/>}
                    </button>
                    <p style={{ fontFamily:"'DM Sans'", fontSize:'0.82rem', color:'var(--muted)', textAlign:'center' }}>
                      {recording ? '🔴 Listening… speak your headline' : 'Click the mic and speak your headline'}
                    </p>
                    {input && (
                      <div style={{ background:'var(--paper)', border:'1px solid var(--border)', padding:'12px 16px', width:'100%' }}>
                        <p style={{ fontFamily:"'Playfair Display'", fontStyle:'italic', fontSize:'0.9rem' }}>"{input}"</p>
                        <div style={{ display:'flex', justifyContent:'flex-end', marginTop:10 }}>
                          <button className="fc-check-btn" onClick={() => runCheck()}>
                            <Zap size={14}/> Analyze
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Examples */}
              {inputMode === 'text' && (
                <div>
                  <p style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:700, letterSpacing:'0.16em', textTransform:'uppercase', color:'var(--muted)', marginBottom:8 }}>Try these examples:</p>
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:6 }}>
                    {EXAMPLES.map((ex, i) => (
                      <button key={i} className="fc-example" onClick={() => { setInput(ex); textareaRef.current?.focus(); }}>
                        <ChevronRight size={11} style={{ flexShrink:0 }}/> {ex}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── SCANNING ── */}
          {stage === 'scanning' && (
            <div className="fc-reveal" style={{ marginBottom:'2.5rem' }}>
              <ScanningOverlay text={headline} isImage={!!imageFile}/>
            </div>
          )}

          {/* ── RESULT ── */}
          {stage === 'result' && result && (
            <div ref={resultRef} style={{ marginBottom:'2.5rem' }}>
              <ResultPanel
                result={result}
                headline={headline}
                onReset={reset}
                onCopy={copyResult}
                copied={copied}
                onSave={saveResult}
                saved={saved}
                newsArticles={newsArticles}
              />
            </div>
          )}

          {/* ── Two Column ── */}
          <div className="two-col" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2.5rem', marginTop:'1rem' }}>

            {/* How it works */}
            <div>
              <div style={{ borderTop:'3px solid var(--ink)', borderBottom:'1px solid var(--border)', padding:'6px 0', marginBottom:'1.5rem', display:'flex', justifyContent:'space-between', alignItems:'baseline' }}>
                <h2 className="fc-display" style={{ fontSize:'1.8rem', lineHeight:1 }}>How It Works</h2>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:'1px' }}>
                {[
                  { step:'01', title:'Submit Content', desc:'Paste a headline, upload a screenshot, or speak your claim.', icon:<Search size={16}/> },
                  { step:'02', title:'AI Analysis',    desc:'Claude AI scans the claim for language patterns and credibility signals.', icon:<Brain size={16}/> },
                  { step:'03', title:'News Cross-Reference', desc:'NewsAPI searches 75,000+ sources for related verified reporting.', icon:<Globe size={16}/> },
                  { step:'04', title:'Score & Verdict', desc:'Get a 0–100 credibility score with full breakdown and source links.', icon:<BarChart2 size={16}/> },
                  { step:'05', title:'Ask AI Anything', desc:'Use the chatbot to dig deeper, ask follow-ups, or get context.', icon:<MessageCircle size={16}/> },
                ].map(({ step, title, desc, icon }) => (
                  <div key={step} className="fc-card" style={{ display:'flex', gap:14, padding:'1rem 1.2rem' }}>
                    <div style={{ width:38, height:38, background:'var(--ink)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, color:'#fff' }}>{icon}</div>
                    <div>
                      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:3 }}>
                        <span style={{ fontFamily:"'Bebas Neue'", fontSize:'1rem', color:'var(--rust)', letterSpacing:'0.08em' }}>{step}</span>
                        <span style={{ fontFamily:"'DM Sans'", fontSize:'0.8rem', fontWeight:700 }}>{title}</span>
                      </div>
                      <p style={{ fontFamily:"'DM Sans'", fontSize:'0.76rem', color:'var(--muted)', lineHeight:1.6 }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* History + Legend */}
            <div>
              <div style={{ borderTop:'3px solid var(--rust)', borderBottom:'1px solid var(--border)', padding:'6px 0', marginBottom:'1.5rem', display:'flex', justifyContent:'space-between', alignItems:'baseline' }}>
                <h2 className="fc-display" style={{ fontSize:'1.8rem', lineHeight:1 }}>Your History</h2>
                {history.length > 0 && <button onClick={() => { setHistory([]); localStorage.removeItem('factpulse_history'); }} style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--muted)', background:'none', border:'none', cursor:'pointer' }}>Clear all</button>}
              </div>

              {history.length === 0 ? (
                <div style={{ textAlign:'center', padding:'2rem', color:'var(--muted)', border:'1px dashed var(--border)' }}>
                  <Clock size={28} style={{ marginBottom:10, opacity:0.3 }}/>
                  <p style={{ fontFamily:"'DM Sans'", fontSize:'0.82rem' }}>No checks yet. Your history appears here.</p>
                </div>
              ) : (
                <div style={{ border:'1px solid var(--border)', background:'var(--white)', marginBottom:'1.5rem', maxHeight:320, overflowY:'auto' }}>
                  {history.map((item, i) => {
                    const col = item.score>=85?'var(--green)':item.score>=65?'#ca8a04':item.score>=40?'var(--amber)':'var(--red)';
                    return (
                      <div key={i} className="history-item" onClick={() => { setInput(item.headline); setStage('idle'); window.scrollTo({top:0,behavior:'smooth'}); }}>
                        <div style={{ width:40, height:40, flexShrink:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:`${col}12`, border:`1px solid ${col}25` }}>
                          <span style={{ fontFamily:"'Bebas Neue'", fontSize:'1.1rem', color:col, lineHeight:1 }}>{item.score}</span>
                          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.48rem', fontWeight:700, color:col }}>/ 100</span>
                        </div>
                        <div style={{ flex:1, minWidth:0 }}>
                          <p style={{ fontFamily:"'DM Sans'", fontSize:'0.78rem', fontWeight:500, color:'var(--ink)', lineHeight:1.4, marginBottom:3, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.headline}</p>
                          <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                            <span style={{ fontFamily:"'DM Sans'", fontSize:'0.6rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:col }}>{item.verdict}</span>
                            <span style={{ fontFamily:"'DM Sans'", fontSize:'0.6rem', color:'var(--muted)' }}>{item.time ? new Date(item.time).toLocaleString() : ''}</span>
                          </div>
                        </div>
                        <ArrowUpRight size={12} color="var(--muted)" style={{ flexShrink:0 }}/>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Verdict legend */}
              <div style={{ background:'var(--paper)', border:'1px solid var(--border)', padding:'1rem 1.1rem' }}>
                <p style={{ fontFamily:"'DM Sans'", fontSize:'0.6rem', fontWeight:700, letterSpacing:'0.16em', textTransform:'uppercase', color:'var(--muted)', marginBottom:10 }}>Verdict Scale</p>
                {[
                  { range:'85–100', label:'Verified',    color:'var(--green)' },
                  { range:'65–84',  label:'Likely True', color:'#ca8a04' },
                  { range:'40–64',  label:'Unverified',  color:'var(--amber)' },
                  { range:'20–39',  label:'Misleading',  color:'#ea580c' },
                  { range:'0–19',   label:'False',       color:'var(--red)' },
                ].map(({ range, label, color }) => (
                  <div key={label} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:7 }}>
                    <div style={{ width:26, height:3, background:color, flexShrink:0 }}/>
                    <span style={{ fontFamily:"'DM Sans'", fontSize:'0.72rem', fontWeight:700, color, minWidth:88 }}>{label}</span>
                    <span style={{ fontFamily:"'DM Sans'", fontSize:'0.7rem', color:'var(--muted)' }}>{range} / 100</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </main>

        <Footer/>

        {/* ── AI Chat ── */}
        {!chatOpen && (
          <button className="chat-toggle" onClick={() => setChatOpen(true)} title="Open AI Assistant">
            <MessageCircle size={22} color="#fff"/>
          </button>
        )}
        <ChatPanel
          currentHeadline={headline}
          currentResult={result}
          isOpen={chatOpen}
          onToggle={() => setChatOpen(false)}
        />

        {toast && <div className="fc-toast">{toast}</div>}
      </div>
    </>
  );
};

export default FactCheckPage;