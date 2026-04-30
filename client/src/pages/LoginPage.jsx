// src/pages/LoginPage.jsx
import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
  User, Mail, Lock, Eye, EyeOff, ShieldCheck,
  ArrowRight, CheckCircle, AlertCircle
} from 'lucide-react';

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,700;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
  :root { --ink:#09090b; --cream:#faf8f4; --rust:#bf4626; --gold:#c9973a; --muted:#71717a; --border:#e2ddd6; --white:#ffffff; }
  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  body { font-family:'DM Sans',sans-serif; }
  a { text-decoration:none; color:inherit; }

  @keyframes lp-rise { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
  @keyframes lp-spin { to{transform:rotate(360deg)} }
  .lp-spin { animation:lp-spin 0.8s linear infinite; }

  .lp-input {
    background:transparent; border:none; border-bottom:1.5px solid var(--border);
    font-family:'DM Sans'; font-size:0.92rem; color:var(--ink);
    padding:11px 4px 11px 32px; width:100%; outline:none;
    transition:border-color 0.25s;
  }
  .lp-input:focus { border-color:var(--rust); }
  .lp-input::placeholder { color:var(--muted); }

  .lp-btn {
    background:var(--ink); color:#fff; border:none; cursor:pointer;
    font-family:'DM Sans'; font-size:0.78rem; font-weight:700;
    letter-spacing:0.14em; text-transform:uppercase;
    padding:14px 32px; width:100%;
    display:flex; align-items:center; justify-content:center; gap:8px;
    transition:background 0.2s, transform 0.15s;
  }
  .lp-btn:hover:not(:disabled) { background:var(--rust); }
  .lp-btn:active:not(:disabled) { transform:scale(0.98); }
  .lp-btn:disabled { opacity:0.65; cursor:not-allowed; }

  .lp-tab {
    flex:1; padding:11px; background:none; border:none; border-bottom:2px solid transparent;
    cursor:pointer; font-family:'DM Sans'; font-size:0.74rem; font-weight:700;
    letter-spacing:0.12em; text-transform:uppercase; color:var(--muted);
    transition:color 0.2s, border-color 0.2s; margin-bottom:-1px;
  }
  .lp-tab.active { color:var(--rust); border-bottom-color:var(--rust); }

  .lp-social-btn {
    flex:1; padding:11px; border:1.5px solid var(--border); background:#fff;
    cursor:pointer; font-family:'DM Sans'; font-size:0.8rem; font-weight:600;
    color:var(--ink); display:flex; align-items:center; justify-content:center; gap:8px;
    transition:border-color 0.2s;
  }
  .lp-social-btn:hover { border-color:var(--ink); }

  .lp-label {
    font-family:'DM Sans'; font-size:0.62rem; font-weight:700;
    letter-spacing:0.14em; text-transform:uppercase; color:var(--muted);
    display:block; margin-bottom:6px;
  }

  /* ── Remember Me checkbox ── */
  .lp-checkbox-wrap {
    display:flex; align-items:center; gap:10; cursor:pointer;
  }
  .lp-checkbox {
    width:17px; height:17px; border:1.5px solid var(--border);
    background:#fff; display:flex; align-items:center; justify-content:center;
    flex-shrink:0; transition:background 0.2s, border-color 0.2s; cursor:pointer;
  }
  .lp-checkbox.checked { background:var(--ink); border-color:var(--ink); }
  .lp-checkbox svg { display:none; }
  .lp-checkbox.checked svg { display:block; }
`;

const FEATURES = [
  'Ad-free, verified reading experience',
  'AI-powered fact check on every article',
  'Save & bookmark unlimited articles',
  'Breaking news push notifications',
  'Daily verified morning newsletter',
];

const LoginPage = () => {
  const { login, register, user } = useContext(AuthContext);
  const navigate  = useNavigate();
  const location  = useLocation();
  const from      = location.state?.from?.pathname || '/';

  const [tab,        setTab]       = useState('login');
  const [showPw,     setShowPw]    = useState(false);
  const [loading,    setLoading]   = useState(false);
  const [alert,      setAlert]     = useState(null);
  const [rememberMe, setRememberMe]= useState(false);
  const [form,       setForm]      = useState({ name:'', email:'', password:'' });

  useEffect(() => { if (user) navigate(from, { replace:true }); }, [user]);

  // Pre-fill email if remembered
  useEffect(() => {
    const remembered = localStorage.getItem('fp_remembered_email');
    if (remembered) {
      setForm(f => ({ ...f, email: remembered }));
      setRememberMe(true);
    }
  }, []);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setAlert(null);
    if (!form.email || !form.password) { setAlert({ type:'error', msg:'Please fill in all fields.' }); return; }
    if (tab === 'register' && !form.name) { setAlert({ type:'error', msg:'Please enter your name.' }); return; }
    if (tab === 'register' && form.password.length < 6) { setAlert({ type:'error', msg:'Password must be at least 6 characters.' }); return; }

    setLoading(true);

    const result = tab === 'login'
      ? await login(form.email, form.password, rememberMe)
      : await register(form.name, form.email, form.password);

    setLoading(false);

    if (result.success) {
      // Save email if Remember Me checked
      if (rememberMe && tab === 'login') {
        localStorage.setItem('fp_remembered_email', form.email);
      } else {
        localStorage.removeItem('fp_remembered_email');
      }
      setAlert({ type:'success', msg: tab === 'login' ? 'Welcome back!' : 'Account created!' });
      setTimeout(() => navigate(from, { replace:true }), 700);
    } else {
      setAlert({ type:'error', msg: result.message });
    }
  };

  return (
    <>
      <style>{CSS}</style>
      <div style={{ minHeight:'100vh', background:'var(--cream)', display:'grid', gridTemplateColumns:'1fr 1fr' }}>

        {/* LEFT PANEL */}
        <div style={{ background:'var(--ink)', padding:'3rem', display:'flex', flexDirection:'column', position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', bottom:'-2rem', right:'-1rem', fontFamily:"'Bebas Neue'", fontSize:'14rem', color:'rgba(255,255,255,0.03)', lineHeight:1, userSelect:'none', pointerEvents:'none' }}>FP</div>

          <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:4, marginBottom:'3rem' }}>
            <span style={{ fontFamily:"'Bebas Neue'", fontSize:'2rem', color:'var(--rust)', letterSpacing:'0.06em' }}>Fact</span>
            <span style={{ fontFamily:"'Bebas Neue'", fontSize:'2rem', color:'#fff', letterSpacing:'0.06em' }}>Pulse</span>
            <span style={{ background:'var(--rust)', color:'#fff', fontFamily:"'DM Sans'", fontSize:'0.5rem', fontWeight:700, letterSpacing:'0.12em', padding:'2px 6px', marginLeft:4, alignSelf:'flex-start', marginTop:5 }}>LIVE</span>
          </Link>

          <div style={{ flex:1 }}>
            <h1 style={{ fontFamily:"'Playfair Display'", fontSize:'clamp(1.8rem,3vw,2.6rem)', fontWeight:700, fontStyle:'italic', color:'#fff', lineHeight:1.2, marginBottom:'1rem' }}>
              Truth, every single day.
            </h1>
            <p style={{ fontFamily:"'DM Sans'", fontSize:'0.88rem', color:'rgba(255,255,255,0.45)', lineHeight:1.7, marginBottom:'2.5rem' }}>
              Join 147,000+ readers who start their day with verified, spin-free news from India's most trusted fact-checking platform.
            </p>
            {FEATURES.map((f,i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:10, padding:'7px 0', fontFamily:"'DM Sans'", fontSize:'0.8rem', color:'rgba(255,255,255,0.55)' }}>
                <ShieldCheck size={13} color="var(--gold)"/> {f}
              </div>
            ))}
          </div>

          <div style={{ borderTop:'1px solid rgba(255,255,255,0.08)', paddingTop:'1.5rem', display:'flex', gap:'2rem' }}>
            {[['147K+','Readers'],['12.8K','Articles'],['98%','Verified'],['4.8★','Rating']].map(([val,lbl]) => (
              <div key={lbl}>
                <p style={{ fontFamily:"'Bebas Neue'", fontSize:'1.5rem', color:'#fff', lineHeight:1 }}>{val}</p>
                <p style={{ fontFamily:"'DM Sans'", fontSize:'0.6rem', color:'rgba(255,255,255,0.3)', letterSpacing:'0.12em', textTransform:'uppercase', marginTop:2 }}>{lbl}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'3rem 2rem' }}>
          <div style={{ width:'100%', maxWidth:420 }}>

            <div style={{ borderBottom:'1px solid var(--border)', display:'flex', marginBottom:'2rem' }}>
              {['login','register'].map(t => (
                <button key={t} className={`lp-tab${tab===t?' active':''}`}
                  onClick={() => { setTab(t); setAlert(null); setForm({name:'',email:'',password:''}); }}>
                  {t === 'login' ? 'Sign In' : 'Create Account'}
                </button>
              ))}
            </div>

            {alert && (
              <div style={{ display:'flex', alignItems:'center', gap:8, background: alert.type==='error' ? 'rgba(220,38,38,0.08)' : 'rgba(22,163,74,0.08)', border:`1px solid ${alert.type==='error'?'rgba(220,38,38,0.25)':'rgba(22,163,74,0.25)'}`, padding:'10px 14px', marginBottom:'1.5rem' }}>
                {alert.type==='error' ? <AlertCircle size={15} color="#dc2626"/> : <CheckCircle size={15} color="#16a34a"/>}
                <span style={{ fontFamily:"'DM Sans'", fontSize:'0.8rem', color: alert.type==='error'?'#dc2626':'#16a34a' }}>{alert.msg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>

              {tab === 'register' && (
                <div>
                  <label className="lp-label">Full Name</label>
                  <div style={{ position:'relative' }}>
                    <User size={13} style={{ position:'absolute', left:4, top:'50%', transform:'translateY(-50%)', color:'var(--muted)' }}/>
                    <input name="name" type="text" className="lp-input" value={form.name} onChange={handleChange} placeholder="Your full name" autoComplete="name"/>
                  </div>
                </div>
              )}

              <div>
                <label className="lp-label">Email Address</label>
                <div style={{ position:'relative' }}>
                  <Mail size={13} style={{ position:'absolute', left:4, top:'50%', transform:'translateY(-50%)', color:'var(--muted)' }}/>
                  <input name="email" type="email" className="lp-input" value={form.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" required/>
                </div>
              </div>

              <div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:6 }}>
                  <label className="lp-label" style={{ marginBottom:0 }}>Password</label>
                  {tab === 'login' && (
                    <Link to="/forgot-password" style={{ fontFamily:"'DM Sans'", fontSize:'0.68rem', fontWeight:700, color:'var(--rust)', letterSpacing:'0.06em' }}>
                      Forgot password?
                    </Link>
                  )}
                </div>
                <div style={{ position:'relative' }}>
                  <Lock size={13} style={{ position:'absolute', left:4, top:'50%', transform:'translateY(-50%)', color:'var(--muted)' }}/>
                  <input name="password" type={showPw?'text':'password'} className="lp-input" style={{ paddingRight:36 }}
                    value={form.password} onChange={handleChange} placeholder="••••••••"
                    autoComplete={tab==='login'?'current-password':'new-password'} required/>
                  <button type="button" onClick={() => setShowPw(v=>!v)}
                    style={{ position:'absolute', right:4, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'var(--muted)' }}>
                    {showPw ? <EyeOff size={14}/> : <Eye size={14}/>}
                  </button>
                </div>
                {tab==='register' && <p style={{ fontFamily:"'DM Sans'", fontSize:'0.68rem', color:'var(--muted)', marginTop:6 }}>Minimum 6 characters</p>}
              </div>

              {/* ── REMEMBER ME (only on login tab) ── */}
              {tab === 'login' && (
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <button
                    type="button"
                    onClick={() => setRememberMe(v => !v)}
                    style={{ display:'flex', alignItems:'center', gap:10, background:'none', border:'none', cursor:'pointer', padding:0 }}
                  >
                    {/* Custom checkbox */}
                    <div className={`lp-checkbox${rememberMe?' checked':''}`}>
                      <svg width="10" height="10" viewBox="0 0 10 10">
                        <polyline points="1,5 4,8 9,2" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span style={{ fontFamily:"'DM Sans'", fontSize:'0.8rem', color:'var(--ink)', fontWeight:500 }}>
                      Remember me for 30 days
                    </span>
                  </button>
                </div>
              )}

              <button type="submit" className="lp-btn" disabled={loading}>
                {loading
                  ? <><div style={{ width:15, height:15, border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'#fff', borderRadius:'50%' }} className="lp-spin"/> Please wait...</>
                  : <>{tab==='login'?'Sign In':'Create Account'} <ArrowRight size={15}/></>
                }
              </button>
            </form>

            <div style={{ display:'flex', alignItems:'center', gap:12, margin:'1.5rem 0' }}>
              <div style={{ flex:1, height:1, background:'var(--border)' }}/>
              <span style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--muted)' }}>or</span>
              <div style={{ flex:1, height:1, background:'var(--border)' }}/>
            </div>

            <div style={{ display:'flex', gap:8 }}>
              <button className="lp-social-btn">
                <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Google
              </button>
              <button className="lp-social-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877f2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                Facebook
              </button>
            </div>

            <p style={{ fontFamily:"'DM Sans'", fontSize:'0.75rem', color:'var(--muted)', textAlign:'center', marginTop:'1.5rem' }}>
              {tab==='login' ? "Don't have an account? " : "Already have an account? "}
              <button onClick={() => { setTab(tab==='login'?'register':'login'); setAlert(null); }}
                style={{ background:'none', border:'none', cursor:'pointer', color:'var(--rust)', fontWeight:700, fontFamily:"'DM Sans'", fontSize:'0.75rem' }}>
                {tab==='login' ? 'Create one' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;