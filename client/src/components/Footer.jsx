import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook, Twitter, Instagram, Youtube,
  Mail, MapPin, Phone, ArrowUpRight, Send,
  ShieldCheck, Zap, ChevronRight
} from 'lucide-react';

/* ── Styles ─────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');

  :root {
    --ink:    #0a0a0b;
    --cream:  #f5f0e8;
    --rust:   #c84b2f;
    --rust2:  #e8593a;
    --gold:   #d4a843;
    --muted:  #6b6460;
    --border: #ddd8d0;
    --white:  #ffffff;
    --ink2:   #161618;
    --ink3:   #1e1e21;
  }

  /* ── Fade-up reveal ── */
  @keyframes fp-foot-up {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fp-foot-reveal { animation: fp-foot-up 0.6s ease both; }

  /* ── Footer nav link ── */
  .fp-foot-link {
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    color: rgba(255,255,255,0.45);
    text-decoration: none;
    padding: 5px 0;
    transition: color 0.2s, padding-left 0.2s;
    letter-spacing: 0.02em;
  }
  .fp-foot-link:hover {
    color: var(--cream);
    padding-left: 6px;
  }
  .fp-foot-link:hover .fp-foot-arrow { opacity: 1; transform: translateX(0); }
  .fp-foot-arrow {
    opacity: 0;
    transform: translateX(-4px);
    transition: opacity 0.2s, transform 0.2s;
    flex-shrink: 0;
  }

  /* ── Social btn ── */
  .fp-social {
    width: 36px; height: 36px;
    display: flex; align-items: center; justify-content: center;
    border: 1px solid rgba(255,255,255,0.12);
    color: rgba(255,255,255,0.5);
    background: transparent;
    cursor: pointer;
    text-decoration: none;
    transition: background 0.18s, color 0.18s, border-color 0.18s;
    flex-shrink: 0;
  }
  .fp-social:hover { background: var(--rust); color: #fff; border-color: var(--rust); }

  /* ── Newsletter input ── */
  .fp-foot-input {
    flex: 1;
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.1);
    border-bottom: 2px solid rgba(255,255,255,0.15);
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    padding: 11px 14px;
    outline: none;
    min-width: 0;
    transition: border-color 0.2s;
  }
  .fp-foot-input::placeholder { color: rgba(255,255,255,0.3); }
  .fp-foot-input:focus { border-color: var(--rust); border-bottom-color: var(--rust); }

  /* ── Subscribe btn ── */
  .fp-sub-btn {
    background: var(--rust);
    color: #fff;
    border: none;
    cursor: pointer;
    padding: 11px 20px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 700;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    display: flex; align-items: center; gap: 6px;
    transition: background 0.18s;
    flex-shrink: 0;
  }
  .fp-sub-btn:hover { background: var(--rust2); }

  /* ── Column heading ── */
  .fp-foot-heading {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.15rem;
    letter-spacing: 0.1em;
    color: var(--cream);
    margin-bottom: 1.25rem;
    padding-bottom: 10px;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .fp-foot-heading::before {
    content: '';
    width: 3px; height: 16px;
    background: var(--rust);
    display: inline-block;
    flex-shrink: 0;
  }

  /* ── Back to top ── */
  .fp-back-top {
    background: none;
    border: 1.5px solid rgba(255,255,255,0.15);
    color: rgba(255,255,255,0.5);
    padding: 7px 16px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    cursor: pointer;
    display: flex; align-items: center; gap: 6px;
    transition: border-color 0.2s, color 0.2s;
  }
  .fp-back-top:hover { border-color: var(--rust); color: var(--cream); }

  /* ── Stat pill ── */
  .fp-stat {
    display: flex; flex-direction: column;
    align-items: center; gap: 2px;
    padding: 12px 20px;
    border-right: 1px solid rgba(255,255,255,0.07);
  }
  .fp-stat:last-child { border-right: none; }
  .fp-stat-num {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.6rem;
    color: var(--cream);
    letter-spacing: 0.06em;
    line-height: 1;
  }
  .fp-stat-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.62rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.3);
  }
`;

const NAV_LINKS = ['Home', 'Politics', 'Business', 'Sports', 'Entertainment', 'Technology'];
const SUPPORT_LINKS = [
  { label: 'About Us',               href: '/about' },
  { label: 'Contact Us',             href: '/contact' },
  { label: 'Privacy Policy',         href: '/privacy' },
  { label: 'Terms of Service',       href: '/terms' },
  { label: 'Fact Check Methodology', href: '/methodology' },
  { label: 'Advertise With Us',      href: '/advertise' },
];

const SOCIALS = [
  { icon: <Facebook size={16} />,  href: '#', label: 'Facebook' },
  { icon: <Twitter size={16} />,   href: '#', label: 'Twitter' },
  { icon: <Instagram size={16} />, href: '#', label: 'Instagram' },
  { icon: <Youtube size={16} />,   href: '#', label: 'YouTube' },
];

const STATS = [
  { num: '10M+',  label: 'Monthly Readers' },
  { num: '98%',   label: 'Verified Content' },
  { num: '140+',  label: 'Correspondents' },
  { num: '24/7',  label: 'Live Coverage' },
];

/* ══════════════════════════════════════
   FOOTER COMPONENT
══════════════════════════════════════ */
const Footer = () => {
  const [email, setEmail]       = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <style>{css}</style>

      <footer style={{ background: 'var(--ink)', color: 'rgba(255,255,255,0.55)', marginTop: '5rem', position: 'relative', overflow: 'hidden' }}>

        {/* ── TOP RUST RULE ── */}
        <div style={{ height: 4, background: 'linear-gradient(to right, var(--rust) 0%, var(--gold) 50%, var(--rust) 100%)' }} />

        {/* ── STATS BAR ── */}
        <div style={{
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', justifyContent: 'center',
          background: 'var(--ink2)'
        }}>
          <div style={{ display: 'flex', maxWidth: 800, width: '100%' }}>
            {STATS.map((s) => (
              <div key={s.num} className="fp-stat" style={{ flex: 1 }}>
                <span className="fp-stat-num">{s.num}</span>
                <span className="fp-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── MAIN GRID ── */}
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '4rem 1.5rem 3rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1.4fr', gap: '3rem' }}>

            {/* ── COL 1: Brand ── */}
            <div className="fp-foot-reveal" style={{ animationDelay: '0.05s' }}>
              {/* Logo */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 2, marginBottom: '1.25rem' }}>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2.4rem', color: 'var(--rust)', letterSpacing: '0.06em', lineHeight: 1 }}>Fact</span>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2.4rem', color: 'var(--cream)', letterSpacing: '0.06em', lineHeight: 1 }}>Pulse</span>
              </div>

              {/* Tagline */}
              <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '0.95rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.65, marginBottom: '1.5rem', maxWidth: 280 }}>
                "Truth in every pulse — your trusted source for verified news from India and beyond."
              </p>

              {/* Fact badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '8px 14px', marginBottom: '1.75rem',
              }}>
                <ShieldCheck size={14} color="var(--gold)" />
                <span style={{ fontFamily: "'DM Sans'", fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>
                  Verified & Fact-Checked
                </span>
              </div>

              {/* Socials */}
              <div style={{ display: 'flex', gap: 8 }}>
                {SOCIALS.map(({ icon, href, label }) => (
                  <a key={label} href={href} className="fp-social" aria-label={label}>{icon}</a>
                ))}
              </div>
            </div>

            {/* ── COL 2: Quick Links ── */}
            <div className="fp-foot-reveal" style={{ animationDelay: '0.12s' }}>
              <h3 className="fp-foot-heading">Quick Links</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 2 }}>
                {NAV_LINKS.map((link) => (
                  <li key={link}>
                    <Link to={`/category/${link.toLowerCase()}`} className="fp-foot-link">
                      <ChevronRight size={12} className="fp-foot-arrow" />
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── COL 3: Support ── */}
            <div className="fp-foot-reveal" style={{ animationDelay: '0.18s' }}>
              <h3 className="fp-foot-heading">Company</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 2 }}>
                {SUPPORT_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <Link to={href} className="fp-foot-link">
                      <ChevronRight size={12} className="fp-foot-arrow" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Contact */}
              <div style={{ marginTop: '1.75rem', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { icon: <MapPin size={13} color="var(--rust)" />, text: 'New Delhi, India' },
                  { icon: <Phone size={13} color="var(--rust)" />,  text: '+91 11 2345 6789' },
                  { icon: <Mail size={13} color="var(--rust)" />,   text: 'news@factpulse.in' },
                ].map(({ icon, text }) => (
                  <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {icon}
                    <span style={{ fontFamily: "'DM Sans'", fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── COL 4: Newsletter ── */}
            <div className="fp-foot-reveal" style={{ animationDelay: '0.24s' }}>
              <h3 className="fp-foot-heading">Daily Briefing</h3>
              <p style={{ fontFamily: "'DM Sans'", fontSize: '0.82rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                Join 140,000+ readers who start their morning with verified news — straight to their inbox.
              </p>

              {subscribed ? (
                <div style={{
                  border: '1px solid rgba(74,222,128,0.3)', padding: '14px 18px',
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: 'rgba(74,222,128,0.07)'
                }}>
                  <ShieldCheck size={16} color="#4ade80" />
                  <span style={{ fontFamily: "'DM Sans'", fontSize: '0.82rem', color: '#4ade80', fontWeight: 600 }}>
                    You're subscribed. Welcome!
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe}>
                  <div style={{ display: 'flex', marginBottom: 10 }}>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="fp-foot-input"
                      required
                    />
                    <button type="submit" className="fp-sub-btn">
                      <Send size={13} />
                    </button>
                  </div>
                  <p style={{ fontFamily: "'DM Sans'", fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.04em' }}>
                    No spam. Unsubscribe anytime. We respect your privacy.
                  </p>
                </form>
              )}

              {/* AI badge */}
              <div style={{
                marginTop: '1.5rem', padding: '12px 14px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                display: 'flex', alignItems: 'center', gap: 10
              }}>
                <Zap size={14} color="var(--gold)" />
                <div>
                  <p style={{ fontFamily: "'DM Sans'", fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.06em' }}>
                    AI Fact Engine — Active
                  </p>
                  <p style={{ fontFamily: "'DM Sans'", fontSize: '0.65rem', color: 'rgba(255,255,255,0.25)', marginTop: 2 }}>
                    10,247 articles verified today
                  </p>
                </div>
                <div style={{ marginLeft: 'auto', width: 8, height: 8, borderRadius: '50%', background: '#4ade80' }} />
              </div>
            </div>
          </div>
        </div>

        {/* ── BOTTOM BAR ── */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          background: 'var(--ink2)',
        }}>
          <div style={{
            maxWidth: 1320, margin: '0 auto',
            padding: '1rem 1.5rem',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 12
          }}>
            <p style={{ fontFamily: "'DM Sans'", fontSize: '0.72rem', color: 'rgba(255,255,255,0.22)', letterSpacing: '0.04em' }}>
              © {new Date().getFullYear()} FactPulse Media Pvt. Ltd. All rights reserved.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              {['Privacy', 'Terms', 'Cookies'].map(label => (
                <Link key={label} to={`/${label.toLowerCase()}`} style={{ fontFamily: "'DM Sans'", fontSize: '0.7rem', color: 'rgba(255,255,255,0.25)', textDecoration: 'none', letterSpacing: '0.08em', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.25)'}
                >{label}</Link>
              ))}
            </div>

            <button onClick={scrollTop} className="fp-back-top">
              ↑ Back to Top
            </button>
          </div>
        </div>

        {/* ── BG WATERMARK ── */}
        <div style={{
          position: 'absolute', bottom: 60, right: -20,
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: '14rem', lineHeight: 1,
          color: 'rgba(255,255,255,0.02)',
          userSelect: 'none', pointerEvents: 'none',
          letterSpacing: '0.04em'
        }}>
          FP
        </div>
      </footer>
    </>
  );
};

export default Footer;