// src/pages/SavedArticles.jsx
import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { newsData } from '../services/api';
import { Bookmark, BookmarkX, Clock, Eye, ShieldCheck, ArrowUpRight, Search, X } from 'lucide-react';

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
  :root { --ink:#09090b; --cream:#faf8f4; --paper:#f3efe8; --rust:#bf4626; --gold:#c9973a; --muted:#71717a; --border:#e2ddd6; --white:#ffffff; }
  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  a { text-decoration:none; color:inherit; }
  img { display:block; max-width:100%; }

  @keyframes sa-rise { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
  .sa-reveal { opacity:0; animation:sa-rise 0.5s ease forwards; }

  .sa-card {
    background:var(--white); border:1px solid var(--border);
    display:flex; overflow:hidden; position:relative;
    transition:transform 0.25s ease, box-shadow 0.25s ease;
  }
  .sa-card:hover { transform:translateY(-3px); box-shadow:0 16px 36px rgba(0,0,0,0.09); }
  .sa-card::before {
    content:''; position:absolute; left:0; top:0; bottom:0; width:3px;
    background:var(--rust); transform:scaleY(0); transform-origin:bottom;
    transition:transform 0.28s ease;
  }
  .sa-card:hover::before { transform:scaleY(1); }

  .sa-img-wrap { width:200px; flex-shrink:0; overflow:hidden; position:relative; }
  .sa-img-wrap img { width:100%; height:100%; object-fit:cover; transition:transform 0.6s ease; }
  .sa-card:hover .sa-img-wrap img { transform:scale(1.06); }

  .sa-remove {
    position:absolute; top:8px; right:8px; width:30px; height:30px;
    background:rgba(9,9,11,0.75); border:none; cursor:pointer;
    display:flex; align-items:center; justify-content:center;
    color:#fff; opacity:0; transition:opacity 0.2s, background 0.2s;
  }
  .sa-card:hover .sa-remove { opacity:1; }
  .sa-remove:hover { background:var(--rust); }

  .sa-search {
    background:var(--white); border:1px solid var(--border);
    font-family:'DM Sans'; font-size:0.88rem; color:var(--ink);
    padding:11px 16px 11px 42px; outline:none; width:100%;
    transition:border-color 0.2s;
  }
  .sa-search:focus { border-color:var(--rust); }
  .sa-search::placeholder { color:var(--muted); }

  .sa-stamp {
    font-family:'DM Sans'; font-size:0.58rem; font-weight:700;
    letter-spacing:0.14em; text-transform:uppercase;
    background:var(--ink); color:#fff; padding:3px 10px; display:inline-block;
  }
  .sa-stamp.rust { background:var(--rust); }
  .sa-stamp.gold { background:var(--gold); }
`;

const catColor = c => ({ Sports:'rust','Fact Check':'rust',Business:'gold',Technology:'gold' }[c]||'');

const SavedArticles = () => {
  const { user }  = useContext(AuthContext);
  const navigate  = useNavigate();
  const [saved,   setSaved]  = useState([]);
  const [search,  setSearch] = useState('');

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    const ids = JSON.parse(localStorage.getItem('fp_saved') || '[]');
    setSaved(newsData.filter(a => ids.includes(String(a.id))));
  }, [user]);

  const remove = id => {
    const ids  = JSON.parse(localStorage.getItem('fp_saved') || '[]');
    localStorage.setItem('fp_saved', JSON.stringify(ids.filter(i => i !== String(id))));
    setSaved(prev => prev.filter(a => String(a.id) !== String(id)));
  };

  const filtered = saved.filter(a =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <style>{CSS}</style>
      <div style={{ background:'var(--cream)', minHeight:'100vh' }}>
        <Navbar/>
        <main style={{ maxWidth:960, margin:'0 auto', padding:'3rem 1.5rem' }}>

          <div className="sa-reveal" style={{ borderTop:'3px solid var(--ink)', borderBottom:'1px solid var(--border)', padding:'6px 0', display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:'2rem' }}>
            <h1 style={{ fontFamily:"'Bebas Neue'", fontSize:'2.5rem', letterSpacing:'0.05em', color:'var(--ink)' }}>
              <Bookmark size={22} style={{ display:'inline', marginRight:8, color:'var(--rust)', verticalAlign:'middle' }}/>
              Saved Articles
            </h1>
            <span style={{ fontFamily:"'DM Sans'", fontSize:'0.65rem', letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--muted)' }}>{saved.length} saved</span>
          </div>

          {saved.length > 0 && (
            <div className="sa-reveal" style={{ position:'relative', marginBottom:'2rem', animationDelay:'0.05s' }}>
              <Search size={15} style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'var(--muted)' }}/>
              <input type="text" placeholder="Search saved articles..." className="sa-search"
                value={search} onChange={e => setSearch(e.target.value)}/>
              {search && (
                <button onClick={() => setSearch('')} style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'var(--muted)' }}><X size={14}/></button>
              )}
            </div>
          )}

          {saved.length === 0 && (
            <div className="sa-reveal" style={{ textAlign:'center', padding:'5rem 2rem', background:'var(--white)', border:'1px solid var(--border)', animationDelay:'0.1s' }}>
              <Bookmark size={44} style={{ color:'var(--border)', margin:'0 auto 1rem' }}/>
              <h3 style={{ fontFamily:"'Playfair Display'", fontSize:'1.4rem', fontStyle:'italic', marginBottom:8, color:'var(--ink)' }}>No saved articles yet</h3>
              <p style={{ fontFamily:"'DM Sans'", fontSize:'0.85rem', color:'var(--muted)', marginBottom:'1.5rem' }}>Click the bookmark icon on any article to save it here.</p>
              <Link to="/" style={{ background:'var(--ink)', color:'#fff', fontFamily:"'DM Sans'", fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', padding:'11px 24px', display:'inline-flex', alignItems:'center', gap:6 }}>
                Browse News <ArrowUpRight size={13}/>
              </Link>
            </div>
          )}

          {saved.length > 0 && filtered.length === 0 && (
            <div style={{ textAlign:'center', padding:'3rem', background:'var(--white)', border:'1px solid var(--border)' }}>
              <p style={{ fontFamily:"'DM Sans'", fontSize:'0.9rem', color:'var(--muted)', marginBottom:12 }}>No results for "{search}"</p>
              <button onClick={() => setSearch('')} style={{ background:'none', border:'1px solid var(--border)', fontFamily:"'DM Sans'", fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', padding:'8px 18px', cursor:'pointer', color:'var(--ink)' }}>Clear Search</button>
            </div>
          )}

          <div style={{ display:'flex', flexDirection:'column', gap:'1px' }}>
            {filtered.map((article, i) => (
              <div key={article.id} className="sa-card sa-reveal" style={{ animationDelay:`${i*0.06}s` }}>
                <div className="sa-img-wrap">
                  <img src={article.image} alt={article.title}/>
                  <button className="sa-remove" onClick={() => remove(article.id)} title="Remove"><BookmarkX size={14}/></button>
                </div>
                <div style={{ padding:'1.25rem 1.5rem', flex:1, display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
                  <div>
                    <span className={`sa-stamp ${catColor(article.category)}`} style={{ marginBottom:10, display:'inline-block' }}>{article.category}</span>
                    <Link to={`/news/${article.id}`}>
                      <h3 style={{ fontFamily:"'Playfair Display'", fontSize:'1.05rem', fontWeight:700, lineHeight:1.38, color:'var(--ink)', marginBottom:8 }}
                        onMouseEnter={e => { e.target.style.color='var(--rust)'; }}
                        onMouseLeave={e => { e.target.style.color='var(--ink)'; }}>
                        {article.title}
                      </h3>
                    </Link>
                    <p style={{ fontFamily:"'DM Sans'", fontSize:'0.8rem', color:'var(--muted)', lineHeight:1.6, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{article.description}</p>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:12, paddingTop:12, borderTop:'1px solid var(--border)', flexWrap:'wrap', gap:8 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                      <span style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', color:'var(--muted)', display:'flex', alignItems:'center', gap:3 }}><Clock size={9}/>{article.readTime}</span>
                      <span style={{ fontFamily:"'DM Sans'", fontSize:'0.62rem', color:'var(--muted)', display:'flex', alignItems:'center', gap:3 }}><Eye size={9}/>{article.views}</span>
                    </div>
                    <Link to={`/news/${article.id}`} style={{ fontFamily:"'DM Sans'", fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--rust)', display:'inline-flex', alignItems:'center', gap:4 }}>
                      Read <ArrowUpRight size={12}/>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
        <Footer/>
      </div>
    </>
  );
};

export default SavedArticles;