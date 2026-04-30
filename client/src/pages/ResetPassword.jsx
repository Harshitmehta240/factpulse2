// src/pages/ResetPassword.jsx
import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { Lock, Eye, EyeOff, CheckCircle, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600;700&display=swap');
  :root { --ink:#09090b; --cream:#faf8f4; --rust:#bf4626; --gold:#c9973a; --muted:#71717a; --border:#e2ddd6; --white:#ffffff; }
  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  a { text-decoration:none; color:inherit; }

  @keyframes rp-rise  { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes rp-spin  { to{transform:rotate(360deg)} }
  @keyframes rp-check { 0%{transform:scale(0)} 70%{transform:scale(1.2)} 100%{transform:scale(1)} }
  @keyframes rp-shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-6px)} 40%,80%{transform:translateX(6px)} }
  .rp-reveal { opacity:0; animation:rp-rise 0.5s ease forwards; }
  .rp-spin   { animation:rp-spin 0.8s linear infinite; }
  .rp-check  { animation:rp-check 0.5s cubic-bezier(0.175,0.885,0.32,1.275) forwards; }
  .rp-shake  { animation:rp-shake 0.4s ease; }

  .rp-input {
    background:transparent; border:none; border-bottom:1.5px solid var(--border);
    font-family:'DM Sans'; font-size:0.92rem; color:var(--ink);
    padding:11px 36px 11px 32px; width:100%; outline:none;
    transition:border-color 0.25s;
  }
  .rp-input:focus { border-color:var(--rust); }
  .rp-input::placeholder { color:var(--muted); }

  .rp-btn {
    background:var(--ink); color:#fff; border:none; cursor:pointer;
    font-family:'DM Sans'; font-size:0.78rem; font-weight:700;
    letter-spacing:0.14em; text-transform:uppercase;
    padding:14px 32px; width:100%;
    display:flex; align-items:center; justify-content:center; gap:8px;
    transition:background 0.2s, transform 0.15s;
  }
  .rp-btn:hover:not(:disabled) { background:var(--rust); }
  .rp-btn:active:not(:disabled) { transform:scale(0.98); }
  .rp-btn:disabled { opacity:0.6; cursor:not-allowed; }

  .rp-strength-bar {
    height:4px; border-radius:2px; transition:width 0.4s ease, background 0.4s ease;
  }
`;

const getStrength = pw => {
  if (!pw) return { score:0, label:'', color:'var(--border)' };
  let s = 0;
  if (pw.length >= 6)  s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  if (s <= 1) return { score:s, label:'Weak',   color:'#ef4444', width:'20%' };
  if (s <= 2) return { score:s, label:'Fair',   color:'#f59e0b', width:'45%' };
  if (s <= 3) return { score:s, label:'Good',   color:'#c9973a', width:'65%' };
  if (s <= 4) return { score:s, label:'Strong', color:'#22c55e', width:'85%' };
  return { score:s, label:'Very Strong', color:'#16a34a', width:'100%' };
};

const ResetPassword = () => {
  const { token }  = useParams();
  const navigate   = useNavigate();
  const [form,     setForm]     = useState({ password:'', confirmPassword:'' });
  const [showPw,   setShowPw]   = useState({ pw:false, confirm:false });
  const [loading,  setLoading]  = useState(false);
  const [done,     setDone]     = useState(false);
  const [error,    setError]    = useState('');
  const [countdown,setCountdown]= useState(5);

  const strength = getStrength(form.password);

  // Auto-redirect after success
  useEffect(() => {
    if (!done) return;
    const interval = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { navigate('/login'); return 0; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [done]);

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');

    if (!form.password || !form.confirmPassword) {
      setError('Please fill in both fields.'); return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.'); return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.'); return;
    }

    setLoading(true);
    try {
      await authAPI.resetPassword(token, {
        password:        form.password,
        confirmPassword: form.confirmPassword,
      });
      setDone(true);
    } catch (err) {
      const msg = err.response?.data?.message || 'Reset failed. The link may have expired.';
      setError(msg);
    }
    setLoading(false);
  };

  return (
    <>
      <style>{CSS}</style>
      <div style={{ minHeight:'100vh', background:'var(--cream)', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem' }}>
        <div style={{ width:'100%', maxWidth:440 }}>

          {/* Logo */}
          <div className="rp-reveal" style={{ textAlign:'center', marginBottom:'2.5rem' }}>
            <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:3 }}>
              <span style={{ fontFamily:"'Bebas Neue'", fontSize:'2.2rem', color:'var(--rust)', letterSpacing:'0.06em' }}>Fact</span>
              <span style={{ fontFamily:"'Bebas Neue'", fontSize:'2.2rem', color:'var(--ink)', letterSpacing:'0.06em' }}>Pulse</span>
            </Link>
          </div>

          <div className="rp-reveal" style={{ background:'var(--white)', border:'1px solid var(--border)', borderTop:'4px solid var(--rust)', padding:'2.5rem', animationDelay:'0.05s' }}>

            {!done ? (
              <>
                <div style={{ marginBottom:'2rem' }}>
                  <h1 style={{ fontFamily:"'Bebas Neue'", fontSize:'2rem', letterSpacing:'0.05em', color:'var(--ink)', marginBottom:8 }}>
                    Set New Password
                  </h1>
                  <p style={{ fontFamily:"'DM Sans'", fontSize:'0.86rem', color:'var(--muted)', lineHeight:1.6 }}>
                    Create a strong new password for your FactPulse account.
                  </p>
                </div>

                {error && (
                  <div style={{ display:'flex', alignItems:'center', gap:8, background:'rgba(220,38,38,0.08)', border:'1px solid rgba(220,38,38,0.2)', padding:'10px 14px', marginBottom:'1.5rem' }}>
                    <AlertCircle size={15} color="#dc2626"/>
                    <span style={{ fontFamily:"'DM Sans'", fontSize:'0.8rem', color:'#dc2626' }}>{error}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>

                  {/* New Password */}
                  <div>
                    <label style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--muted)', display:'block', marginBottom:6 }}>New Password</label>
                    <div style={{ position:'relative' }}>
                      <Lock size={13} style={{ position:'absolute', left:4, top:'50%', transform:'translateY(-50%)', color:'var(--muted)' }}/>
                      <input type={showPw.pw ? 'text' : 'password'} className="rp-input"
                        value={form.password}
                        onChange={e => { setForm(f=>({...f,password:e.target.value})); setError(''); }}
                        placeholder="Min. 6 characters" autoFocus/>
                      <button type="button" onClick={() => setShowPw(s=>({...s,pw:!s.pw}))}
                        style={{ position:'absolute', right:4, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'var(--muted)' }}>
                        {showPw.pw ? <EyeOff size={14}/> : <Eye size={14}/>}
                      </button>
                    </div>

                    {/* Strength meter */}
                    {form.password && (
                      <div style={{ marginTop:8 }}>
                        <div style={{ height:4, background:'var(--border)', overflow:'hidden', borderRadius:2, marginBottom:5 }}>
                          <div className="rp-strength-bar" style={{ width:strength.width, background:strength.color, height:'100%' }}/>
                        </div>
                        <span style={{ fontFamily:"'DM Sans'", fontSize:'0.65rem', fontWeight:700, color:strength.color, letterSpacing:'0.1em', textTransform:'uppercase' }}>
                          {strength.label}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--muted)', display:'block', marginBottom:6 }}>Confirm Password</label>
                    <div style={{ position:'relative' }}>
                      <Lock size={13} style={{ position:'absolute', left:4, top:'50%', transform:'translateY(-50%)', color:'var(--muted)' }}/>
                      <input type={showPw.confirm ? 'text' : 'password'} className="rp-input"
                        value={form.confirmPassword}
                        onChange={e => { setForm(f=>({...f,confirmPassword:e.target.value})); setError(''); }}
                        placeholder="Repeat your password"/>
                      <button type="button" onClick={() => setShowPw(s=>({...s,confirm:!s.confirm}))}
                        style={{ position:'absolute', right:4, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'var(--muted)' }}>
                        {showPw.confirm ? <EyeOff size={14}/> : <Eye size={14}/>}
                      </button>
                    </div>
                    {form.confirmPassword && form.password !== form.confirmPassword && (
                      <p style={{ fontFamily:"'DM Sans'", fontSize:'0.7rem', color:'#dc2626', marginTop:5 }}>Passwords don't match</p>
                    )}
                    {form.confirmPassword && form.password === form.confirmPassword && form.password.length >= 6 && (
                      <p style={{ fontFamily:"'DM Sans'", fontSize:'0.7rem', color:'#16a34a', marginTop:5, display:'flex', alignItems:'center', gap:4 }}>
                        <CheckCircle size={11}/> Passwords match
                      </p>
                    )}
                  </div>

                  {/* Requirements */}
                  <div style={{ background:'var(--cream)', border:'1px solid var(--border)', padding:'12px 14px' }}>
                    {[
                      { label:'At least 6 characters', ok: form.password.length >= 6 },
                      { label:'Contains a number',     ok: /[0-9]/.test(form.password) },
                      { label:'Contains uppercase',    ok: /[A-Z]/.test(form.password) },
                    ].map(({ label, ok }) => (
                      <div key={label} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                        <div style={{ width:14, height:14, borderRadius:'50%', background: ok ? '#16a34a' : 'var(--border)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'background 0.2s' }}>
                          {ok && <svg width="8" height="8" viewBox="0 0 10 10"><polyline points="1,5 4,8 9,2" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                        </div>
                        <span style={{ fontFamily:"'DM Sans'", fontSize:'0.72rem', color: ok ? '#16a34a' : 'var(--muted)', transition:'color 0.2s' }}>{label}</span>
                      </div>
                    ))}
                  </div>

                  <button type="submit" className="rp-btn" disabled={loading || form.password !== form.confirmPassword || form.password.length < 6}>
                    {loading
                      ? <><Loader2 size={15} className="rp-spin"/> Updating Password...</>
                      : <><Lock size={14}/> Reset Password</>
                    }
                  </button>
                </form>

                <div style={{ marginTop:'1.5rem', textAlign:'center' }}>
                  <Link to="/forgot-password" style={{ fontFamily:"'DM Sans'", fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--muted)', display:'inline-flex', alignItems:'center', gap:5 }}>
                    <ArrowLeft size={12}/> Request New Link
                  </Link>
                </div>
              </>
            ) : (
              /* ── SUCCESS STATE ── */
              <div style={{ textAlign:'center' }}>
                <div className="rp-check" style={{ display:'inline-flex', width:80, height:80, background:'rgba(22,163,74,0.1)', border:'2px solid rgba(22,163,74,0.3)', borderRadius:'50%', alignItems:'center', justifyContent:'center', marginBottom:'1.5rem' }}>
                  <CheckCircle size={40} color="#16a34a"/>
                </div>
                <h2 style={{ fontFamily:"'Bebas Neue'", fontSize:'2rem', letterSpacing:'0.05em', color:'var(--ink)', marginBottom:10 }}>Password Reset!</h2>
                <p style={{ fontFamily:"'DM Sans'", fontSize:'0.86rem', color:'var(--muted)', lineHeight:1.7, marginBottom:'2rem' }}>
                  Your password has been changed successfully. A confirmation email has been sent to your inbox.
                </p>

                <div style={{ background:'var(--cream)', border:'1px solid var(--border)', padding:'1rem', marginBottom:'1.5rem' }}>
                  <p style={{ fontFamily:"'DM Sans'", fontSize:'0.8rem', color:'var(--muted)' }}>
                    Redirecting to Sign In in <strong style={{ color:'var(--rust)', fontSize:'1rem' }}>{countdown}</strong> seconds...
                  </p>
                  {/* Progress bar */}
                  <div style={{ height:3, background:'var(--border)', marginTop:8, overflow:'hidden' }}>
                    <div style={{
                      height:'100%', background:'var(--rust)',
                      width:`${(countdown/5)*100}%`,
                      transition:'width 1s linear',
                    }}/>
                  </div>
                </div>

                <Link to="/login" style={{ display:'block', background:'var(--ink)', color:'#fff', fontFamily:"'DM Sans'", fontSize:'0.78rem', fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', padding:'14px', textAlign:'center', transition:'background 0.2s' }}
                  onMouseEnter={e => e.target.style.background='var(--rust)'}
                  onMouseLeave={e => e.target.style.background='var(--ink)'}>
                  Sign In Now →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ResetPassword;