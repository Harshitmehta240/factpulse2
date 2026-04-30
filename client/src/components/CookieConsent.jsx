// src/components/CookieConsent.jsx
import React, { useState, useEffect } from 'react';
import { Cookie, X, ChevronDown, ChevronUp, Shield, BarChart2, Settings } from 'lucide-react';

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600;700&display=swap');
  :root { --ink:#09090b; --cream:#faf8f4; --rust:#bf4626; --gold:#c9973a; --muted:#71717a; --border:#e2ddd6; --white:#ffffff; }

  @keyframes cc-slide { from{opacity:0;transform:translateY(100%)} to{opacity:1;transform:translateY(0)} }
  @keyframes cc-fade  { from{opacity:0} to{opacity:1} }

  .cc-banner {
    position:fixed; bottom:0; left:0; right:0; z-index:99999;
    background:var(--ink); color:#fff;
    box-shadow:0 -8px 40px rgba(0,0,0,0.35);
    animation:cc-slide 0.45s cubic-bezier(0.22,1,0.36,1) forwards;
    border-top:3px solid var(--rust);
    font-family:'DM Sans',sans-serif;
  }

  .cc-overlay {
    position:fixed; inset:0; z-index:99998;
    background:rgba(0,0,0,0.5); backdrop-filter:blur(3px);
    animation:cc-fade 0.3s ease;
  }

  .cc-accept {
    background:var(--rust); color:#fff; border:none; cursor:pointer;
    font-family:'DM Sans'; font-size:0.75rem; font-weight:700;
    letter-spacing:0.12em; text-transform:uppercase;
    padding:12px 28px; transition:background 0.2s, transform 0.15s;
    white-space:nowrap;
  }
  .cc-accept:hover  { background:#d95430; }
  .cc-accept:active { transform:scale(0.97); }

  .cc-reject {
    background:transparent; color:rgba(255,255,255,0.6);
    border:1px solid rgba(255,255,255,0.2); cursor:pointer;
    font-family:'DM Sans'; font-size:0.75rem; font-weight:700;
    letter-spacing:0.12em; text-transform:uppercase;
    padding:12px 28px; transition:all 0.2s;
    white-space:nowrap;
  }
  .cc-reject:hover { color:#fff; border-color:rgba(255,255,255,0.5); }

  .cc-customize {
    background:transparent; color:var(--gold);
    border:none; cursor:pointer;
    font-family:'DM Sans'; font-size:0.72rem; font-weight:700;
    letter-spacing:0.1em; text-transform:uppercase;
    padding:0; display:inline-flex; align-items:center; gap:5px;
    transition:opacity 0.2s;
  }
  .cc-customize:hover { opacity:0.8; }

  .cc-toggle {
    width:40px; height:22px; border-radius:11px; border:none; cursor:pointer;
    position:relative; transition:background 0.25s; flex-shrink:0;
  }
  .cc-toggle::after {
    content:''; position:absolute; top:3px; left:3px;
    width:16px; height:16px; border-radius:50%; background:#fff;
    transition:transform 0.25s; box-shadow:0 1px 3px rgba(0,0,0,0.3);
  }
  .cc-toggle.on  { background:var(--rust); }
  .cc-toggle.on::after { transform:translateX(18px); }
  .cc-toggle.off { background:rgba(255,255,255,0.2); }
  .cc-toggle.disabled { opacity:0.4; cursor:not-allowed; }

  .cc-details {
    overflow:hidden;
    transition:max-height 0.4s ease, opacity 0.3s ease;
  }
`;

const COOKIE_KEY   = 'fp_cookie_consent';
const CONSENT_VERS = '1.0';

const DEFAULT_PREFS = {
  necessary:   true,   // Always on, cannot be disabled
  analytics:   false,
  preferences: false,
};

const COOKIE_TYPES = [
  {
    key:   'necessary',
    icon:  Shield,
    color: '#4ade80',
    label: 'Strictly Necessary',
    desc:  'Required for the website to function. Includes authentication, security, and session cookies. Cannot be disabled.',
    always: true,
  },
  {
    key:   'analytics',
    icon:  BarChart2,
    color: '#c9973a',
    label: 'Analytics & Performance',
    desc:  'Help us understand how visitors interact with FactPulse — which articles are most read, how users navigate, and where errors occur. All data is anonymized.',
    always: false,
  },
  {
    key:   'preferences',
    icon:  Settings,
    color: '#60a5fa',
    label: 'Preferences & Personalization',
    desc:  'Remember your settings like dark mode, language, notification preferences, and reading history to personalize your experience.',
    always: false,
  },
];

const CookieConsent = () => {
  const [visible,    setVisible]    = useState(false);
  const [expanded,   setExpanded]   = useState(false);
  const [prefs,      setPrefs]      = useState(DEFAULT_PREFS);

  // Check if user already consented
  useEffect(() => {
    const saved = localStorage.getItem(COOKIE_KEY);
    if (!saved) {
      // Show banner after 800ms delay (feels less intrusive)
      const t = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(t);
    }
    try {
      const parsed = JSON.parse(saved);
      // Show again if consent version changed
      if (parsed.version !== CONSENT_VERS) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const saveConsent = (acceptAll) => {
    const finalPrefs = acceptAll
      ? { necessary:true, analytics:true, preferences:true }
      : prefs;

    localStorage.setItem(COOKIE_KEY, JSON.stringify({
      version:   CONSENT_VERS,
      timestamp: new Date().toISOString(),
      prefs:     finalPrefs,
    }));

    // Apply consent to analytics (e.g. Google Analytics)
    if (finalPrefs.analytics) {
      console.log('✅ Analytics cookies accepted');
      // window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
    }
    if (finalPrefs.preferences) {
      console.log('✅ Preference cookies accepted');
    }

    setVisible(false);
  };

  const handleAcceptAll = () => saveConsent(true);

  const handleRejectAll = () => {
    setPrefs(DEFAULT_PREFS);
    saveConsent(false);
  };

  const handleSaveCustom = () => saveConsent(false);

  const togglePref = key => {
    if (key === 'necessary') return; // Cannot toggle necessary
    setPrefs(p => ({ ...p, [key]: !p[key] }));
  };

  if (!visible) return null;

  return (
    <>
      <style>{CSS}</style>
      <div className="cc-overlay"/>

      <div className="cc-banner">
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 1.5rem' }}>

          {/* ── MAIN BAR ── */}
          <div style={{ padding:'1.25rem 0', display:'flex', alignItems:'center', gap:'1.5rem', flexWrap:'wrap' }}>

            {/* Icon + text */}
            <div style={{ display:'flex', alignItems:'center', gap:14, flex:1, minWidth:280 }}>
              <div style={{ width:40, height:40, background:'rgba(191,70,38,0.2)', border:'1px solid rgba(191,70,38,0.4)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <Cookie size={20} color="var(--rust)"/>
              </div>
              <div>
                <p style={{ fontFamily:"'DM Sans'", fontSize:'0.88rem', fontWeight:600, color:'#fff', marginBottom:3 }}>
                  We use cookies to improve your experience 🍪
                </p>
                <p style={{ fontFamily:"'DM Sans'", fontSize:'0.76rem', color:'rgba(255,255,255,0.5)', lineHeight:1.5 }}>
                  FactPulse uses cookies for authentication, analytics, and personalisation. You can accept all or manage your preferences.{' '}
                  <span style={{ color:'var(--gold)', cursor:'pointer', fontWeight:600 }}>Privacy Policy</span>
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display:'flex', alignItems:'center', gap:10, flexShrink:0, flexWrap:'wrap' }}>
              <button className="cc-customize" onClick={() => setExpanded(v => !v)}>
                Customise {expanded ? <ChevronUp size={13}/> : <ChevronDown size={13}/>}
              </button>
              <button className="cc-reject" onClick={handleRejectAll}>
                Reject All
              </button>
              <button className="cc-accept" onClick={handleAcceptAll}>
                Accept All Cookies
              </button>
            </div>
          </div>

          {/* ── EXPANDED: Cookie categories ── */}
          <div className="cc-details" style={{ maxHeight: expanded ? 600 : 0, opacity: expanded ? 1 : 0 }}>
            <div style={{ borderTop:'1px solid rgba(255,255,255,0.1)', paddingTop:'1.25rem', paddingBottom:'1.25rem' }}>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:'1rem', marginBottom:'1.25rem' }}>
                {COOKIE_TYPES.map(({ key, icon:Icon, color, label, desc, always }) => (
                  <div key={key} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', padding:'1rem 1.1rem' }}>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
                      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <Icon size={15} color={color}/>
                        <span style={{ fontFamily:"'DM Sans'", fontSize:'0.8rem', fontWeight:700, color:'#fff' }}>{label}</span>
                      </div>
                      <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                        {always && (
                          <span style={{ fontFamily:"'DM Sans'", fontSize:'0.58rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', background:'rgba(74,222,128,0.15)', color:'#4ade80', padding:'2px 7px', border:'1px solid rgba(74,222,128,0.3)' }}>
                            Always On
                          </span>
                        )}
                        <button
                          className={`cc-toggle ${prefs[key] ? 'on' : 'off'} ${always ? 'disabled' : ''}`}
                          onClick={() => togglePref(key)}
                          disabled={always}
                        />
                      </div>
                    </div>
                    <p style={{ fontFamily:"'DM Sans'", fontSize:'0.72rem', color:'rgba(255,255,255,0.45)', lineHeight:1.6 }}>{desc}</p>
                  </div>
                ))}
              </div>

              {/* Save custom button */}
              <div style={{ display:'flex', justifyContent:'flex-end', gap:10 }}>
                <button className="cc-reject" onClick={handleRejectAll}>Reject Non-Essential</button>
                <button className="cc-accept" onClick={handleSaveCustom}>Save My Preferences</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default CookieConsent;