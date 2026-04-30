import React, { useState, useContext, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
  Search, Menu, X, Bell, User, Settings, LogOut,
  Bookmark, ChevronDown, Newspaper, ShieldCheck,
  ArrowUpRight, Flame, Zap, TrendingUp
} from 'lucide-react';

/* ── Styles ─────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,700;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');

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

  /* ── Ticker ── */
  @keyframes fp-ticker {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  .fp-ticker-inner {
    display: inline-flex;
    gap: 4rem;
    animation: fp-ticker 32s linear infinite;
    white-space: nowrap;
    will-change: transform;
  }
  .fp-ticker-inner:hover { animation-play-state: paused; }

  /* ── Search panel ── */
  @keyframes fp-drop {
    from { opacity: 0; transform: translateY(-10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fp-drop { animation: fp-drop 0.22s ease forwards; }

  /* ── Mobile menu slide ── */
  @keyframes fp-slide-in {
    from { opacity: 0; transform: translateX(100%); }
    to   { opacity: 1; transform: translateX(0); }
  }
  .fp-mobile-menu { animation: fp-slide-in 0.28s cubic-bezier(0.22,1,0.36,1) forwards; }

  /* ── Nav underline ── */
  .fp-nav-link {
    position: relative;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--ink);
    text-decoration: none;
    padding: 6px 2px;
    transition: color 0.2s;
  }
  .fp-nav-link::after {
    content: '';
    position: absolute;
    bottom: -2px; left: 0;
    width: 0; height: 2px;
    background: var(--rust);
    transition: width 0.25s ease;
  }
  .fp-nav-link:hover { color: var(--rust); }
  .fp-nav-link:hover::after,
  .fp-nav-link.active::after { width: 100%; }
  .fp-nav-link.active { color: var(--rust); }

  /* ── Icon btn ── */
  .fp-icon-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
    border-radius: 0;
    color: var(--muted);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s, background 0.2s;
    position: relative;
  }
  .fp-icon-btn:hover { color: var(--rust); background: rgba(200,75,47,0.06); }

  /* ── Search input ── */
  .fp-search-input {
    width: 100%;
    border: none;
    border-bottom: 2px solid var(--border);
    background: transparent;
    font-family: 'DM Sans', sans-serif;
    font-size: 1.1rem;
    color: var(--ink);
    padding: 12px 12px 12px 44px;
    outline: none;
    transition: border-color 0.2s;
  }
  .fp-search-input::placeholder { color: var(--muted); }
  .fp-search-input:focus { border-color: var(--rust); }

  /* ── Dropdown ── */
  .fp-dropdown {
    position: absolute;
    right: 0; top: calc(100% + 12px);
    background: var(--white);
    border: 1px solid var(--border);
    border-top: 3px solid var(--rust);
    min-width: 220px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.12);
    z-index: 100;
  }
  .fp-dropdown-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 18px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    font-weight: 500;
    color: var(--ink);
    text-decoration: none;
    background: none;
    border: none;
    width: 100%;
    cursor: pointer;
    transition: background 0.15s, color 0.15s;
    letter-spacing: 0.02em;
  }
  .fp-dropdown-item:hover { background: rgba(200,75,47,0.06); color: var(--rust); }
  .fp-dropdown-item.danger { color: #dc2626; }
  .fp-dropdown-item.danger:hover { background: rgba(220,38,38,0.06); }

  /* ── Notification badge ── */
  .fp-badge {
    position: absolute;
    top: 6px; right: 6px;
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--rust);
    border: 1.5px solid var(--cream);
  }

  /* ── Sign In btn ── */
  .fp-signin {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 9px 20px;
    background: var(--ink);
    color: var(--white);
    border: none;
    cursor: pointer;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: background 0.2s;
  }
  .fp-signin:hover { background: var(--rust); }

  /* ── Scrolled state ── */
  .fp-header-scrolled {
    box-shadow: 0 4px 30px rgba(0,0,0,0.08);
  }

  /* ── Search overlay ── */
  .fp-search-overlay {
    position: fixed;
    inset: 0;
    background: rgba(10,10,11,0.6);
    backdrop-filter: blur(4px);
    z-index: 200;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding-top: 120px;
  }
  .fp-search-box {
    background: var(--white);
    width: 100%;
    max-width: 680px;
    margin: 0 24px;
    border-top: 4px solid var(--rust);
    box-shadow: 0 30px 60px rgba(0,0,0,0.2);
    animation: fp-drop 0.2s ease;
  }

  /* ── Mobile menu overlay ── */
  .fp-mobile-overlay {
    position: fixed;
    inset: 0;
    background: rgba(10,10,11,0.5);
    backdrop-filter: blur(2px);
    z-index: 300;
  }
  .fp-mobile-panel {
    position: fixed;
    top: 0; right: 0;
    bottom: 0;
    width: min(380px, 90vw);
    background: var(--ink);
    color: var(--white);
    z-index: 301;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
  }
  .fp-mobile-nav-item {
    display: block;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2rem;
    letter-spacing: 0.06em;
    color: rgba(255,255,255,0.8);
    text-decoration: none;
    padding: 14px 32px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    transition: color 0.2s, padding-left 0.2s;
  }
  .fp-mobile-nav-item:hover { color: var(--white); padding-left: 44px; }
  .fp-mobile-nav-item.active { color: var(--rust); }

  /* ── Live pulse ── */
  @keyframes fp-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.5)} }
  .fp-live-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--rust);
    display: inline-block;
    animation: fp-pulse 1.4s ease infinite;
    flex-shrink: 0;
  }

  /* ── Progress bar ── */
  @keyframes fp-progress {
    from { width: 0; }
    to   { width: var(--progress-w, 0%); }
  }
  .fp-progress {
    position: absolute;
    bottom: 0; left: 0;
    height: 2px;
    background: var(--rust);
    animation: fp-progress 0.3s ease;
  }
`;

const NAV_LINKS = [
  { label: 'Home',       href: '/' },
  { label: 'Politics',   href: '/category/politics' },
  { label: 'Business',   href: '/category/business' },
  { label: 'Sports',     href: '/category/sports' },
  { label: 'Tech',       href: '/category/tech' },
  { label: 'Fact Check', href: '/fact-check' },
];

const BREAKING = [
  '🔴 Sensex crosses 80,000 mark for the first time in history',
  '🌏 G20 Summit concludes with landmark climate agreement signed by 42 nations',
  '⚡ ISRO Aditya-L1 transmits first solar wind data to ground stations',
  '🏏 India squad announced for upcoming England Test series',
  '🤖 OpenAI unveils next-gen model with real-time reasoning capabilities',
  '💹 RBI holds repo rate steady amid easing inflation figures',
];

const TRENDING = [
  { tag: 'Climate', icon: <TrendingUp size={11} /> },
  { tag: 'Budget 2025', icon: <Zap size={11} /> },
  { tag: 'ISRO', icon: <Flame size={11} /> },
];

/* ═══════════════════════════════════════════════
   NAVBAR COMPONENT
═══════════════════════════════════════════════ */
const Navbar = () => {
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [searchOpen, setSearchOpen]   = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [bellOpen, setBellOpen]       = useState(false);
  const [scrolled, setScrolled]       = useState(false);
  const [searchQ, setSearchQ]         = useState('');
  const [readProgress, setReadProgress] = useState(0);

  const { user, logout } = useContext(AuthContext);
  const navigate  = useNavigate();
  const location  = useLocation();
  const searchRef = useRef(null);
  const profileRef = useRef(null);

  /* scroll effects */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      // reading progress
      const doc = document.documentElement;
      const progress = (window.scrollY / (doc.scrollHeight - doc.clientHeight)) * 100;
      setReadProgress(Math.min(100, progress));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* close dropdowns on outside click */
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  /* lock body when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQ.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQ.trim())}`);
      setSearchOpen(false);
      setSearchQ('');
    }
  };

  const isActive = (href) => location.pathname === href;

  return (
    <>
      <style>{css}</style>

      {/* ── BREAKING TICKER ─────────────────────────── */}
      <div style={{
        background: 'var(--ink)', color: 'var(--cream)',
        padding: '7px 0', overflow: 'hidden',
        position: 'sticky', top: 0, zIndex: 60,
        display: 'flex', alignItems: 'center', gap: 0,
        borderBottom: '1px solid rgba(255,255,255,0.06)'
      }}>
        <div style={{
          flexShrink: 0,
          background: 'var(--rust)',
          padding: '4px 18px',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: '0.85rem', letterSpacing: '0.12em',
          display: 'flex', alignItems: 'center', gap: 8,
          whiteSpace: 'nowrap'
        }}>
          <span className="fp-live-dot" />
          BREAKING
        </div>

        <div style={{ overflow: 'hidden', flex: 1 }}>
          <div className="fp-ticker-inner" style={{ paddingLeft: '2rem' }}>
            {[...BREAKING, ...BREAKING].map((item, i) => (
              <span key={i} style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.76rem', fontWeight: 500,
                letterSpacing: '0.03em'
              }}>
                {item}
                <span style={{ color: 'var(--rust)', margin: '0 2rem' }}>◆</span>
              </span>
            ))}
          </div>
        </div>

        <div style={{
          flexShrink: 0, padding: '0 16px',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.7rem', letterSpacing: '0.15em',
          textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
          whiteSpace: 'nowrap', borderLeft: '1px solid rgba(255,255,255,0.1)'
        }}>
          {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      {/* ── MAIN HEADER ─────────────────────────────── */}
      <header
        style={{
          position: 'sticky', top: 30, zIndex: 50,
          background: scrolled ? 'rgba(245,240,232,0.97)' : 'var(--cream)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border)',
          transition: 'box-shadow 0.3s',
        }}
        className={scrolled ? 'fp-header-scrolled' : ''}
      >
        {/* Reading progress bar */}
        <div
          className="fp-progress"
          style={{ '--progress-w': `${readProgress}%`, width: `${readProgress}%` }}
        />

        <div style={{
          maxWidth: 1320, margin: '0 auto',
          padding: '0 1.5rem',
          display: 'flex', alignItems: 'center',
          height: 68, gap: '2rem'
        }}>

          {/* ── LOGO ── */}
          <Link to="/" style={{ textDecoration: 'none', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 3 }}>
            <span style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '2rem', letterSpacing: '0.06em',
              color: 'var(--rust)', lineHeight: 1
            }}>Fact</span>
            <span style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '2rem', letterSpacing: '0.06em',
              color: 'var(--ink)', lineHeight: 1
            }}>Pulse</span>
            <span style={{
              marginLeft: 6,
              background: 'var(--rust)',
              color: '#fff',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.55rem', fontWeight: 700,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              padding: '2px 6px', alignSelf: 'flex-start', marginTop: 4
            }}>LIVE</span>
          </Link>

          {/* ── VERTICAL DIVIDER ── */}
          <div style={{ width: 1, height: 32, background: 'var(--border)', flexShrink: 0 }} />

          {/* ── DESKTOP NAV ── */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '1.75rem', flex: 1 }}>
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                to={href}
                className={`fp-nav-link${isActive(href) ? ' active' : ''}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* ── RIGHT ACTIONS ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>

            {/* Search */}
            <button
              className="fp-icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              title="Search"
            >
              <Search size={18} />
            </button>

            {/* Notifications */}
            <div style={{ position: 'relative' }} ref={null}>
              <button
                className="fp-icon-btn"
                onClick={() => { setBellOpen(!bellOpen); setProfileOpen(false); }}
                aria-label="Notifications"
              >
                <Bell size={18} />
                <span className="fp-badge" />
              </button>

              {bellOpen && (
                <div className="fp-dropdown fp-drop" style={{ minWidth: 300, right: 0 }}>
                  <div style={{
                    padding: '12px 18px', borderBottom: '1px solid var(--border)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                  }}>
                    <span style={{ fontFamily: "'DM Sans'", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink)' }}>
                      Notifications
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--rust)', cursor: 'pointer', fontWeight: 600 }}>Mark all read</span>
                  </div>
                  {[
                    { icon: <ShieldCheck size={14} color="var(--gold)" />, text: 'New fact-check report published', time: '2m ago', unread: true },
                    { icon: <Flame size={14} color="var(--rust)" />, text: 'Breaking: Budget 2025 highlights', time: '14m ago', unread: true },
                    { icon: <TrendingUp size={14} color="var(--muted)" />, text: 'Your saved article was updated', time: '1h ago', unread: false },
                  ].map((n, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: 12, padding: '12px 18px',
                      borderBottom: '1px solid var(--border)',
                      background: n.unread ? 'rgba(200,75,47,0.04)' : 'transparent',
                      cursor: 'pointer', transition: 'background 0.15s'
                    }}>
                      <div style={{ flexShrink: 0, marginTop: 2 }}>{n.icon}</div>
                      <div>
                        <p style={{ fontFamily: "'DM Sans'", fontSize: '0.8rem', color: 'var(--ink)', lineHeight: 1.4 }}>{n.text}</p>
                        <p style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: 4 }}>{n.time}</p>
                      </div>
                      {n.unread && <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--rust)', marginLeft: 'auto', marginTop: 6, flexShrink: 0 }} />}
                    </div>
                  ))}
                  <div style={{ padding: '10px 18px', textAlign: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--rust)', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.08em' }}>
                      View All Notifications →
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Divider */}
            <div style={{ width: 1, height: 24, background: 'var(--border)', margin: '0 8px' }} />

            {/* User area */}
            {user ? (
              <div style={{ position: 'relative' }} ref={profileRef}>
                <button
                  onClick={() => { setProfileOpen(!profileOpen); setBellOpen(false); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    background: 'none', border: '1px solid var(--border)',
                    cursor: 'pointer', padding: '6px 12px 6px 6px',
                    transition: 'border-color 0.2s'
                  }}
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name}
                      style={{ width: 30, height: 30, objectFit: 'cover', borderRadius: 0, display: 'block' }}
                    />
                  ) : (
                    <div style={{
                      width: 30, height: 30,
                      background: 'var(--rust)', color: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'DM Sans'", fontWeight: 700, fontSize: '0.85rem'
                    }}>
                      {user.name?.[0]?.toUpperCase()}
                    </div>
                  )}
                  <span style={{ fontFamily: "'DM Sans'", fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink)', maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user.name}
                  </span>
                  <ChevronDown size={14} color="var(--muted)" style={{ transition: 'transform 0.2s', transform: profileOpen ? 'rotate(180deg)' : 'rotate(0)' }} />
                </button>

                {profileOpen && (
                  <div className="fp-dropdown fp-drop">
                    {/* User info */}
                    <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', background: 'var(--cream)' }}>
                      <p style={{ fontFamily: "'DM Sans'", fontWeight: 700, fontSize: '0.85rem', color: 'var(--ink)' }}>{user.name}</p>
                      <p style={{ fontFamily: "'DM Sans'", fontSize: '0.73rem', color: 'var(--muted)', marginTop: 2 }}>{user.email}</p>
                    </div>
                    <div style={{ padding: '6px 0' }}>
                      <Link to="/admin" onClick={() => setProfileOpen(false)} className="fp-dropdown-item">
                        <Newspaper size={15} /> Dashboard
                      </Link>
                      <Link to="/bookmarks" onClick={() => setProfileOpen(false)} className="fp-dropdown-item">
                        <Bookmark size={15} /> Saved Articles
                      </Link>
                      <Link to="/settings" onClick={() => setProfileOpen(false)} className="fp-dropdown-item">
                        <Settings size={15} /> Settings
                      </Link>
                    </div>
                    <div style={{ borderTop: '1px solid var(--border)', padding: '6px 0' }}>
                      <button onClick={handleLogout} className="fp-dropdown-item danger">
                        <LogOut size={15} /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="fp-signin">
                <User size={14} /> Sign In
              </Link>
            )}

            {/* Mobile hamburger */}
            <button
              className="fp-icon-btn"
              onClick={() => setMobileOpen(true)}
              style={{ marginLeft: 8, display: 'none' }}
              id="fp-hamburger"
              aria-label="Menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Mobile hamburger (shown via media query hack below) */}
        <style>{`
          @media (max-width: 1024px) {
            nav { display: none !important; }
            #fp-hamburger { display: flex !important; }
          }
        `}</style>
      </header>

      {/* ── SEARCH OVERLAY ─────────────────────────── */}
      {searchOpen && (
        <div className="fp-search-overlay" onClick={() => setSearchOpen(false)}>
          <div className="fp-search-box" onClick={e => e.stopPropagation()}>
            {/* Search input */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Search size={20} style={{ position: 'absolute', left: 18, color: 'var(--muted)', flexShrink: 0 }} />
              <form onSubmit={handleSearch} style={{ flex: 1 }}>
                <input
                  ref={searchRef}
                  autoFocus
                  type="text"
                  value={searchQ}
                  onChange={e => setSearchQ(e.target.value)}
                  placeholder="Search articles, topics, people…"
                  className="fp-search-input"
                />
              </form>
              <button
                onClick={() => setSearchOpen(false)}
                style={{ flexShrink: 0, padding: '12px 18px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Trending tags */}
            <div style={{ padding: '16px 18px', borderTop: '1px solid var(--border)' }}>
              <p style={{
                fontFamily: "'DM Sans'", fontSize: '0.65rem',
                letterSpacing: '0.18em', textTransform: 'uppercase',
                color: 'var(--muted)', marginBottom: 12, fontWeight: 600
              }}>Trending Now</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {TRENDING.map(({ tag, icon }) => (
                  <button
                    key={tag}
                    onClick={() => { setSearchQ(tag); searchRef.current?.focus(); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      fontFamily: "'DM Sans'", fontSize: '0.75rem', fontWeight: 600,
                      letterSpacing: '0.06em',
                      padding: '5px 12px', background: 'var(--cream)',
                      border: '1px solid var(--border)', cursor: 'pointer',
                      color: 'var(--ink)', transition: 'background 0.15s, color 0.15s'
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--rust)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'var(--rust)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'var(--cream)'; e.currentTarget.style.color = 'var(--ink)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
                  >
                    {icon} {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom hint */}
            <div style={{
              padding: '10px 18px', background: 'var(--cream)',
              borderTop: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: 16
            }}>
              {[['↵', 'Search'], ['Esc', 'Close']].map(([key, label]) => (
                <span key={key} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.7rem', color: 'var(--muted)' }}>
                  <kbd style={{
                    fontFamily: "'DM Sans'", fontSize: '0.65rem',
                    background: '#fff', border: '1px solid var(--border)',
                    padding: '2px 7px', borderRadius: 2
                  }}>{key}</kbd>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MOBILE MENU ────────────────────────────── */}
      {mobileOpen && (
        <>
          <div className="fp-mobile-overlay" onClick={() => setMobileOpen(false)} />
          <div className="fp-mobile-panel fp-mobile-menu">

            {/* Header */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '20px 28px', borderBottom: '1px solid rgba(255,255,255,0.08)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <span style={{ fontFamily: "'Bebas Neue'", fontSize: '1.6rem', color: 'var(--rust)', letterSpacing: '0.06em' }}>Fact</span>
                <span style={{ fontFamily: "'Bebas Neue'", fontSize: '1.6rem', color: '#fff', letterSpacing: '0.06em' }}>Pulse</span>
              </div>
              <button onClick={() => setMobileOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.5)' }}>
                <X size={22} />
              </button>
            </div>

            {/* Nav links */}
            <nav style={{ paddingTop: '1rem', flex: 1 }}>
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  to={href}
                  className={`fp-mobile-nav-item${isActive(href) ? ' active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Bottom */}
            <div style={{ padding: '28px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              {user ? (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                    <div style={{
                      width: 40, height: 40, background: 'var(--rust)',
                      color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'DM Sans'", fontWeight: 700, fontSize: '1rem'
                    }}>
                      {user.name?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p style={{ fontFamily: "'DM Sans'", fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>{user.name}</p>
                      <p style={{ fontFamily: "'DM Sans'", fontSize: '0.73rem', color: 'rgba(255,255,255,0.4)' }}>{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => { handleLogout(); setMobileOpen(false); }}
                    style={{
                      width: '100%', padding: '12px', background: 'rgba(200,75,47,0.15)',
                      border: '1px solid rgba(200,75,47,0.4)', color: 'var(--rust)',
                      fontFamily: "'DM Sans'", fontWeight: 700, fontSize: '0.8rem',
                      letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
                    }}
                  >
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="fp-signin"
                  style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
                  onClick={() => setMobileOpen(false)}
                >
                  <User size={15} /> Sign In to FactPulse
                </Link>
              )}
              <p style={{ fontFamily: "'DM Sans'", fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', textAlign: 'center', marginTop: 20, letterSpacing: '0.1em' }}>
                © 2025 FACTPULSE · TRUTH IN EVERY PULSE
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;

