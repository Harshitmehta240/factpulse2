// src/pages/ForgotPassword.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { Mail, ArrowLeft, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
  :root { --ink:#09090b; --cream:#faf8f4; --rust:#bf4626; --gold:#c9973a; --muted:#71717a; --border:#e2ddd6; --white:#ffffff; }
  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  a { text-decoration:none; color:inherit; }

  @keyframes fp-rise  { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fp-spin  { to{transform:rotate(360deg)} }
  @keyframes fp-check { 0%{transform:scale(0)} 70%{transform:scale(1.2)} 100%{transform:scale(1)} }
  .fp-reveal { opacity:0; animation:fp-rise 0.5s ease forwards; }
  .fp-spin   { animation:fp-spin 0.8s linear infinite; }
  .fp-check-anim { animation:fp-check 0.5s cubic-bezier(0.175,0.885,0.32,1.275) forwards; }

  .fp-input {
    background:transparent; border:none; border-bottom:1.5px solid var(--border);
    font-family:'DM Sans'; font-size:0.92rem; color:var(--ink);
    padding:11px 4px 11px 32px; width:100%; outline:none;
    transition:border-color 0.25s;
  }
  .fp-input:focus { border-color:var(--rust); }
  .fp-input::placeholder { color:var(--muted); }

  .fp-btn {
    background:var(--ink); color:#fff; border:none; cursor:pointer;
    font-family:'DM Sans'; font-size:0.78rem; font-weight:700;
    letter-spacing:0.14em; text-transform:uppercase;
    padding:14px 32px; width:100%;
    display:flex; align-items:center; justify-content:center; gap:8px;
    transition:background 0.2s, transform 0.15s;
  }
  .fp-btn:hover:not(:disabled) { background:var(--rust); }
  .fp-btn:active:not(:disabled) { transform:scale(0.98); }
  .fp-btn:disabled { opacity:0.6; cursor:not-allowed; }

  .fp-back {
    display:inline-flex; align-items:center; gap:6px;
    font-family:'DM Sans'; font-size:0.75rem; font-weight:700;
    letter-spacing:0.1em; text-transform:uppercase; color:var(--muted);
    transition:color 0.2s; cursor:pointer; background:none; border:none;
  }
  .fp-back:hover { color:var(--ink); }
`;

const ForgotPassword = () => {
  const [email,   setEmail]   = useState('');
  const [loading, setLoading] = useState(false);
  const [sent,    setSent]    = useState(false);
  const [error,   setError]   = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    if (!email.trim()) { setError('Please enter your email address.'); return; }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) { setError('Please enter a valid email address.'); return; }

    setError('');
    setLoading(true);
    try {
      await authAPI.forgotPassword({ email });
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  return (
    <>
      <style>{CSS}</style>
      <div style={{ minHeight:'100vh', background:'var(--cream)', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem' }}>
        <div style={{ width:'100%', maxWidth:440 }}>

          {/* Logo */}
          <div className="fp-reveal" style={{ textAlign:'center', marginBottom:'2.5rem' }}>
            <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:3 }}>
              <span style={{ fontFamily:"'Bebas Neue'", fontSize:'2.2rem', color:'var(--rust)', letterSpacing:'0.06em' }}>Fact</span>
              <span style={{ fontFamily:"'Bebas Neue'", fontSize:'2.2rem', color:'var(--ink)', letterSpacing:'0.06em' }}>Pulse</span>
            </Link>
          </div>

          <div className="fp-reveal" style={{ background:'var(--white)', border:'1px solid var(--border)', borderTop:'4px solid var(--rust)', padding:'2.5rem', animationDelay:'0.05s' }}>

            {!sent ? (
              <>
                <div style={{ marginBottom:'2rem' }}>
                  <h1 style={{ fontFamily:"'Bebas Neue'", fontSize:'2rem', letterSpacing:'0.05em', color:'var(--ink)', marginBottom:8 }}>
                    Forgot Password?
                  </h1>
                  <p style={{ fontFamily:"'DM Sans'", fontSize:'0.86rem', color:'var(--muted)', lineHeight:1.6 }}>
                    No worries! Enter your registered email and we'll send you a secure reset link valid for 15 minutes.
                  </p>
                </div>

                {error && (
                  <div style={{ display:'flex', alignItems:'center', gap:8, background:'rgba(220,38,38,0.08)', border:'1px solid rgba(220,38,38,0.2)', padding:'10px 14px', marginBottom:'1.5rem' }}>
                    <AlertCircle size={15} color="#dc2626"/>
                    <span style={{ fontFamily:"'DM Sans'", fontSize:'0.8rem', color:'#dc2626' }}>{error}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom:'1.75rem' }}>
                    <label style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--muted)', display:'block', marginBottom:6 }}>
                      Email Address
                    </label>
                    <div style={{ position:'relative' }}>
                      <Mail size={13} style={{ position:'absolute', left:4, top:'50%', transform:'translateY(-50%)', color:'var(--muted)' }}/>
                      <input
                        type="email"
                        className="fp-input"
                        value={email}
                        onChange={e => { setEmail(e.target.value); setError(''); }}
                        placeholder="you@example.com"
                        autoFocus
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="fp-btn" disabled={loading}>
                    {loading
                      ? <><Loader2 size={15} className="fp-spin"/> Sending Reset Link...</>
                      : <>Send Reset Link <Mail size={14}/></>
                    }
                  </button>
                </form>

                <div style={{ marginTop:'1.5rem', textAlign:'center' }}>
                  <Link to="/login" className="fp-back">
                    <ArrowLeft size={13}/> Back to Sign In
                  </Link>
                </div>
              </>
            ) : (
              /* ── SUCCESS STATE ── */
              <div style={{ textAlign:'center' }}>
                <div className="fp-check-anim" style={{ display:'inline-flex', width:72, height:72, background:'rgba(22,163,74,0.1)', border:'2px solid rgba(22,163,74,0.3)', borderRadius:'50%', alignItems:'center', justifyContent:'center', marginBottom:'1.5rem' }}>
                  <CheckCircle size={34} color="#16a34a"/>
                </div>
                <h2 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.8rem', letterSpacing:'0.05em', color:'var(--ink)', marginBottom:10 }}>Check Your Email!</h2>
                <p style={{ fontFamily:"'DM Sans'", fontSize:'0.86rem', color:'var(--muted)', lineHeight:1.7, marginBottom:'0.5rem' }}>
                  We've sent a password reset link to:
                </p>
                <p style={{ fontFamily:"'DM Sans'", fontSize:'0.92rem', fontWeight:700, color:'var(--ink)', marginBottom:'1.5rem' }}>
                  {email}
                </p>

                <div style={{ background:'var(--cream)', border:'1px solid var(--border)', padding:'1rem', marginBottom:'1.75rem', textAlign:'left' }}>
                  <p style={{ fontFamily:"'DM Sans'", fontSize:'0.78rem', color:'var(--muted)', lineHeight:1.7 }}>
                    📧 Check your <strong style={{ color:'var(--ink)' }}>inbox</strong> and <strong style={{ color:'var(--ink)' }}>spam folder</strong>.<br/>
                    ⏱️ The link expires in <strong style={{ color:'var(--rust)' }}>15 minutes</strong>.<br/>
                    🔒 Only one active reset link at a time.
                  </p>
                </div>

                <button
                  onClick={() => { setSent(false); setEmail(''); }}
                  style={{ background:'none', border:'1px solid var(--border)', fontFamily:"'DM Sans'", fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', padding:'10px 20px', cursor:'pointer', color:'var(--muted)', width:'100%', marginBottom:12 }}>
                  Try a Different Email
                </button>

                <Link to="/login" style={{ display:'block', fontFamily:"'DM Sans'", fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--rust)', textAlign:'center' }}>
                  <ArrowLeft size={12} style={{ display:'inline', marginRight:4 }}/> Back to Sign In
                </Link>
              </div>
            )}
          </div>

          <p className="fp-reveal" style={{ textAlign:'center', marginTop:'1.5rem', fontFamily:"'DM Sans'", fontSize:'0.72rem', color:'var(--muted)', animationDelay:'0.2s' }}>
            © {new Date().getFullYear()} FactPulse · Truth in Every Pulse
          </p>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;