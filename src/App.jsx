import { useState, useEffect } from "react";

const MARQUES = ["Tesla","Renault","Peugeot","Citroën","BMW","Volkswagen","Hyundai","Kia","Audi","Nissan","Fiat","Opel"];
const MODELES = {
  Tesla:["Model 3","Model Y","Model S","Model X"],
  Renault:["Zoé","Mégane E-Tech","Twingo Electric"],
  Peugeot:["e-208","e-2008","e-308"],
  Citroën:["ë-C3","ë-C4","Berlingo Electric"],
  BMW:["i3","i4","iX3","iX"],
  Volkswagen:["ID.3","ID.4","e-Golf"],
  Hyundai:["Kona Electric","Ioniq 5","Ioniq 6"],
  Kia:["EV6","Niro EV","Soul EV"],
  Audi:["e-tron","Q4 e-tron","e-tron GT"],
  Nissan:["Leaf","Ariya"],
  Fiat:["500e"],
  Opel:["Corsa-e","Mokka-e"],
};

const ANNONCES = [
  { id:1, marque:"Tesla", modele:"Model 3", annee:2020, km:44000, prix:24900, batterie:82, autonomie:430, lieu:"Paris (75)", img:"https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80", source:"AutoScout24", lien:"https://www.autoscout24.fr/lst/tesla/model-3" },
  { id:2, marque:"Peugeot", modele:"e-208 GT Line", annee:2021, km:21000, prix:18900, batterie:91, autonomie:340, lieu:"Lyon (69)", img:"https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&q=80", source:"AutoScout24", lien:"https://www.autoscout24.fr/lst/peugeot/e-208" },
  { id:3, marque:"Renault", modele:"Zoé R110", annee:2019, km:37000, prix:10900, batterie:78, autonomie:280, lieu:"Bordeaux (33)", img:"https://images.unsplash.com/photo-1593941707882-a5bac5d91cfa?w=600&q=80", source:"LaCentrale", lien:"https://www.lacentrale.fr" },
  { id:4, marque:"BMW", modele:"i3 120Ah", annee:2020, km:28000, prix:21500, batterie:88, autonomie:285, lieu:"Marseille (13)", img:"https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80", source:"AutoScout24", lien:"https://www.autoscout24.fr/lst/bmw/i3" },
  { id:5, marque:"Volkswagen", modele:"ID.3 Pro", annee:2021, km:32000, prix:22900, batterie:85, autonomie:420, lieu:"Nantes (44)", img:"https://images.unsplash.com/photo-1617469165786-8007eda3caa7?w=600&q=80", source:"AutoScout24", lien:"https://www.autoscout24.fr/lst/volkswagen/id.3" },
  { id:6, marque:"Hyundai", modele:"Kona Electric", annee:2020, km:41000, prix:19900, batterie:80, autonomie:390, lieu:"Toulouse (31)", img:"https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&q=80", source:"LaCentrale", lien:"https://www.lacentrale.fr" },
];

const SOURCE_COLOR = { AutoScout24:"#f97316", LaCentrale:"#e8372c" };

function BatteryBar({ pct }) {
  const color = pct >= 85 ? "#00C8FF" : pct >= 75 ? "#facc15" : "#f87171";
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
        <span style={{ fontSize:11, color:"#666", textTransform:"uppercase", letterSpacing:0.5 }}>Batterie</span>
        <span style={{ fontSize:11, color, fontWeight:700 }}>{pct}%</span>
      </div>
      <div style={{ height:3, background:"#1E1E1E", borderRadius:4, overflow:"hidden" }}>
        <div style={{ width:`${pct}%`, height:"100%", background:color, borderRadius:4 }}/>
      </div>
    </div>
  );
}

export default function IonovaLanding() {
  const [marque, setMarque] = useState("");
  const [modele, setModele] = useState("");
  const [prixMax, setPrixMax] = useState(50000);
  const [batterieMin, setBatterieMin] = useState(70);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const batterieColor = batterieMin >= 85 ? "#00C8FF" : batterieMin >= 75 ? "#facc15" : "#f87171";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ background:"#0A0A0A", color:"#FFFFFF", minHeight:"100vh", fontFamily:"'DM Sans', -apple-system, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html, body, #root { width:100%; overflow-x:hidden; background:#0A0A0A; }
        ::-webkit-scrollbar { width:4px; background:#0A0A0A; }
        ::-webkit-scrollbar-thumb { background:#00C8FF44; border-radius:4px; }
        a { text-decoration:none; color:inherit; }
        select option { background:#111; color:#FFF; }

        .slider { -webkit-appearance:none; width:100%; height:4px; border-radius:4px; outline:none; cursor:pointer; }
        .slider::-webkit-slider-thumb { -webkit-appearance:none; width:18px; height:18px; border-radius:50%; background:#00C8FF; cursor:pointer; border:2px solid #111; box-shadow:0 0 8px rgba(0,200,255,0.5); }

        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }

        .card-link { display:block; background:#111; border:1px solid #1A1A1A; border-radius:12px; overflow:hidden; text-decoration:none; color:inherit; transition:transform 0.25s ease, box-shadow 0.25s ease; }
        .card-link:hover { transform:translateY(-4px); box-shadow:0 20px 50px rgba(0,200,255,0.08); }
        .card-img-wrap { position:relative; height:190px; overflow:hidden; }
        .card-img-wrap img { width:100%; height:100%; object-fit:cover; transition:transform 0.5s ease; display:block; }
        .card-link:hover .card-img-wrap img { transform:scale(1.05); }

        .nav-link { color:#CCC; font-size:14px; transition:color 0.15s; }
        .nav-link:hover { color:#FFF; }
        .btn-search { transition:all 0.2s; }
        .btn-search:hover { background:#00A8D8 !important; transform:translateY(-1px); }
        .more-opts { font-size:13px; color:#555; white-space:nowrap; transition:color 0.15s; }
        .more-opts:hover { color:#FFF; }

        /* ── DESKTOP ── */
        .hero-section { position:relative; height:100vh; overflow:hidden; }
        .hero-image-bg { position:absolute; inset:0; background:#0F0F0F; }
        .hero-fade-bottom { position:absolute; bottom:0; left:0; right:0; height:30%; background:linear-gradient(to bottom, transparent 0%, rgba(10,10,10,0.8) 60%, #0A0A0A 100%); pointer-events:none; }
        .hero-title { position:absolute; left:calc(52px + 520px + 40px); right:40px; top:50%; transform:translateY(-50%); text-align:center; display:flex; flex-direction:column; align-items:center; }
        .hero-form { position:absolute; top:50%; transform:translateY(-50%); left:52px; width:520px; background:#0A0A0A; border:1px solid #444; border-radius:12px; padding:32px 32px 28px; box-shadow:0 24px 80px rgba(0,0,0,0.8); z-index:10; }
        .form-grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:14px; }
        .form-grid-2-last { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:24px; }
        .cards-grid { display:grid; grid-template-columns:repeat(3, 1fr); gap:20px; }
        .why-grid { display:grid; grid-template-columns:repeat(3, 1fr); gap:28px; }
        .nav-links-desktop { display:flex; gap:36px; }
        .nav-links-mobile { display:none; }
        .hamburger { display:none; }
        .section-pad { padding:72px 52px; }

        /* ── MOBILE ── */
        @media (max-width: 768px) {
          .hero-section { height:auto; min-height:auto; }
          .hero-image-bg { position:relative; height:0px; display:block; }
          .hero-fade-bottom { display:none; }
          .hero-title { position:relative; left:auto; right:auto; top:auto; transform:none; text-align:center; padding:20px 20px 0; }
          .hero-title h1 { font-size:28px !important; }
          .hero-form { position:relative; top:auto; transform:none; left:auto; width:100%; border-radius:0; border-left:none; border-right:none; padding:24px 20px 20px; box-shadow:none; }
          .form-grid-2 { grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px; }
          .form-grid-2-last { grid-template-columns:1fr 1fr; gap:10px; margin-bottom:16px; }
          .cards-grid { grid-template-columns:1fr; gap:16px; }
          .why-grid { grid-template-columns:1fr; gap:16px; }
          .nav-links-desktop { display:none !important; }
          .hamburger { display:flex !important; cursor:pointer; background:none; border:none; color:#FFF; font-size:22px; }
          .section-pad { padding:48px 20px; }
          .nav-cta { display:none !important; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"0 20px", height:60, position:"fixed", width:"100%", top:0, zIndex:200,
        background: scrolled ? "rgba(8,8,8,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid #1A1A1A" : "none",
        transition:"background 0.4s ease, backdrop-filter 0.4s ease",
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <svg width="22" height="22" viewBox="0 0 22 22">
            <polygon points="11,2 20,7 20,15 11,20 2,15 2,7" fill="none" stroke="#00C8FF" strokeWidth="1.8"/>
            <circle cx="11" cy="11" r="3" fill="#00C8FF"/>
          </svg>
          <span style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:20, fontWeight:700, letterSpacing:1 }}>ionova</span>
        </div>
        <div className="nav-links-desktop">
          {["Annonces","Comparer","Comment ça marche","Blog"].map(item => (
            <a key={item} href="#" className="nav-link">{item}</a>
          ))}
        </div>
        <div style={{ display:"flex", gap:12, alignItems:"center" }}>
          <a href="#" className="nav-link nav-cta" style={{ fontSize:14 }}>Connexion</a>
          <button className="nav-cta" style={{ background:"#00C8FF", color:"#0A0A0A", border:"none", padding:"8px 16px", borderRadius:6, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>
            Alerte
          </button>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>
      </nav>

      {/* MENU MOBILE */}
      {menuOpen && (
        <div style={{
          position:"fixed", top:60, left:0, right:0, zIndex:199,
          background:"rgba(10,10,10,0.98)", borderBottom:"1px solid #1A1A1A",
          padding:"20px",
        }}>
          {["Annonces","Comparer","Comment ça marche","Blog","Connexion"].map(item => (
            <a key={item} href="#" onClick={() => setMenuOpen(false)} style={{
              display:"block", padding:"12px 0", fontSize:16, color:"#CCC",
              borderBottom:"1px solid #1A1A1A",
            }}>{item}</a>
          ))}
        </div>
      )}

      {/* HERO */}
      <div style={{ paddingTop:60 }}>
        <section className="hero-section">

          {/* BG desktop / Image mobile */}
          <div className="hero-image-bg"/>

          <div className="hero-fade-bottom"/>

          {/* TITRE */}
          <div className="hero-title">
            <h1 style={{
              fontFamily:"'Space Grotesk', sans-serif",
              fontSize:"clamp(28px, 4vw, 52px)",
              fontWeight:700, lineHeight:1.2, color:"#FFFFFF",
            }}>
              Le comparateur<br/>
              <span style={{ color:"#00C8FF" }}>VE d'occasion</span><br/>
              qu'il vous faut
            </h1>
            <p style={{ fontSize:14, color:"#666", marginTop:12, fontWeight:300 }}>
              Batterie vérifiée · Prix transparent · Multi-sources
            </p>
          </div>

          {/* FORMULAIRE */}
          <div className="hero-form">
            {/* Onglets */}
            <div style={{ display:"flex", borderBottom:"1px solid #222", marginBottom:20 }}>
              {["Acheter","Vendre"].map((tab, i) => (
                <button key={tab} style={{
                  flex:1, padding:"11px 0", border:"none", background:"transparent",
                  color: i===0 ? "#FFFFFF" : "#555",
                  fontWeight: i===0 ? 600 : 400,
                  fontSize:14, cursor:"pointer", fontFamily:"inherit",
                  borderBottom: i===0 ? "2px solid #00C8FF" : "2px solid transparent",
                  marginBottom:"-1px", transition:"all 0.2s", textAlign:"center",
                }}>{tab}</button>
              ))}
            </div>

            <div className="form-grid-2">
              <div>
                <label style={{ fontSize:10, color:"#555", letterSpacing:1, textTransform:"uppercase", display:"block", marginBottom:5 }}>Marque</label>
                <select value={marque} onChange={e => { setMarque(e.target.value); setModele(""); }} style={{
                  width:"100%", background:"#181818", border:"1px solid #2A2A2A",
                  color: marque ? "#FFF" : "#555", padding:"10px 12px",
                  borderRadius:8, fontSize:13, fontFamily:"inherit", outline:"none",
                }}>
                  <option value="">Toutes les marques</option>
                  {MARQUES.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize:10, color:"#555", letterSpacing:1, textTransform:"uppercase", display:"block", marginBottom:5 }}>Modèle</label>
                <select value={modele} onChange={e => setModele(e.target.value)} disabled={!marque} style={{
                  width:"100%", background:"#181818", border:"1px solid #2A2A2A",
                  color: modele ? "#FFF" : "#555", padding:"10px 12px",
                  borderRadius:8, fontSize:13, fontFamily:"inherit", outline:"none",
                  opacity: marque ? 1 : 0.4,
                }}>
                  <option value="">Tous les modèles</option>
                  {(MODELES[marque] || []).map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
            </div>

            <div className="form-grid-2-last">
              <div>
                <label style={{ fontSize:10, color:"#555", letterSpacing:1, textTransform:"uppercase", display:"block", marginBottom:5 }}>Prix max</label>
                <select value={prixMax} onChange={e => setPrixMax(Number(e.target.value))} style={{
                  width:"100%", background:"#181818", border:"1px solid #2A2A2A",
                  color:"#FFF", padding:"10px 12px",
                  borderRadius:8, fontSize:13, fontFamily:"inherit", outline:"none",
                }}>
                  {[10000,15000,20000,25000,30000,40000,50000].map(p => (
                    <option key={p} value={p}>{p.toLocaleString("fr-FR")} €</option>
                  ))}
                </select>
              </div>
              <div>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                  <label style={{ fontSize:10, color:"#555", letterSpacing:1, textTransform:"uppercase" }}>Batterie min.</label>
                  <span style={{ fontSize:12, fontWeight:700, color:batterieColor }}>{batterieMin}%</span>
                </div>
                <input
                  type="range" min={50} max={100} step={5}
                  value={batterieMin}
                  onChange={e => setBatterieMin(Number(e.target.value))}
                  className="slider"
                  style={{
                    marginTop:9,
                    background:`linear-gradient(to right, ${batterieColor} 0%, ${batterieColor} ${(batterieMin-50)/50*100}%, #2A2A2A ${(batterieMin-50)/50*100}%, #2A2A2A 100%)`,
                  }}
                />
                <div style={{ display:"flex", justifyContent:"space-between", marginTop:3 }}>
                  <span style={{ fontSize:10, color:"#444" }}>50%</span>
                  <span style={{ fontSize:10, color:"#444" }}>100%</span>
                </div>
              </div>
            </div>

            <div style={{ display:"flex", alignItems:"center", gap:16 }}>
              <button className="btn-search" style={{
                flex:1, background:"#00C8FF", color:"#0A0A0A", border:"none",
                padding:"13px", borderRadius:8, fontSize:14, fontWeight:700,
                cursor:"pointer", fontFamily:"inherit", letterSpacing:0.5,
              }}>RECHERCHER</button>
              <a href="#" className="more-opts">Plus d'options →</a>
            </div>
          </div>
        </section>
      </div>

      {/* ANNONCES */}
      <section className="section-pad">
        <div style={{ maxWidth:1300, margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:32 }}>
            <div>
              <p style={{ fontSize:11, color:"#00C8FF", letterSpacing:3, textTransform:"uppercase", marginBottom:8, fontWeight:500 }}>Annonces récentes</p>
              <h2 style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:24, fontWeight:700 }}>Nos recommandations</h2>
            </div>
            <a href="#" style={{ fontSize:14, color:"#00C8FF", fontWeight:500 }}>Voir toutes →</a>
          </div>
          <div className="cards-grid">
            {ANNONCES.map((car, i) => (
              <a key={car.id} href={car.lien} target="_blank" rel="noopener noreferrer"
                className="card-link"
                style={{ animation:`fadeUp 0.5s ease forwards`, animationDelay:`${i*0.08}s`, opacity:0 }}
              >
                <div className="card-img-wrap">
                  <img src={car.img} alt={`${car.marque} ${car.modele}`}/>
                  <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(17,17,17,0.85) 0%, transparent 55%)" }}/>
                  <span style={{ position:"absolute", top:12, left:12, background:SOURCE_COLOR[car.source]+"DD", color:"#FFF", padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:600 }}>{car.source}</span>
                  <div style={{ position:"absolute", bottom:12, left:14 }}>
                    <span style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:22, fontWeight:700 }}>{car.prix.toLocaleString("fr-FR")} €</span>
                  </div>
                </div>
                <div style={{ padding:"14px 16px 18px" }}>
                  <h3 style={{ fontSize:15, fontWeight:600, marginBottom:4 }}>{car.marque} {car.modele}</h3>
                  <p style={{ fontSize:12, color:"#666", marginBottom:12 }}>{car.annee} · {car.km.toLocaleString("fr-FR")} km · {car.lieu}</p>
                  <BatteryBar pct={car.batterie}/>
                  <p style={{ fontSize:11, color:"#555", marginTop:6 }}>Autonomie ~{car.autonomie} km</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* POURQUOI IONOVA */}
      <section className="section-pad" style={{ borderTop:"1px solid #111" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <p style={{ fontSize:11, color:"#00C8FF", letterSpacing:3, textTransform:"uppercase", marginBottom:12, fontWeight:500 }}>Pourquoi Ionova</p>
          <h2 style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:24, fontWeight:700, marginBottom:40 }}>L'électrique sans mauvaises surprises</h2>
          <div className="why-grid">
            {[
              { icon:"🔋", titre:"Batterie vérifiée", desc:"Chaque annonce affiche l'état de santé réel de la batterie. Négociez en connaissance de cause." },
              { icon:"💶", titre:"Prix transparents", desc:"Historique des prix sur chaque annonce. Vous savez si le vendeur a baissé récemment." },
              { icon:"🔍", titre:"Sources multiples", desc:"AutoScout24, LaCentrale et plus. Une seule recherche, toutes les annonces." },
            ].map((item, i) => (
              <div key={i} style={{ padding:"24px", background:"rgba(255,255,255,0.02)", border:"1px solid #1A1A1A", borderRadius:16 }}>
                <div style={{ fontSize:28, marginBottom:12 }}>{item.icon}</div>
                <h3 style={{ fontSize:15, fontWeight:600, marginBottom:8 }}>{item.titre}</h3>
                <p style={{ fontSize:13, color:"#666", lineHeight:1.7, fontWeight:300 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA PARTENAIRES */}
      <section className="section-pad" style={{ textAlign:"center", borderTop:"1px solid #111" }}>
        <div style={{
          maxWidth:480, margin:"0 auto", padding:"40px 28px",
          background:"linear-gradient(135deg, rgba(0,200,255,0.08) 0%, rgba(0,200,255,0.02) 100%)",
          border:"1px solid rgba(0,200,255,0.15)", borderRadius:20,
        }}>
          <p style={{ fontSize:11, color:"#00C8FF", letterSpacing:3, textTransform:"uppercase", marginBottom:12, fontWeight:500 }}>Partenaires</p>
          <h2 style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:24, fontWeight:700, marginBottom:12 }}>Vous vendez des VE d'occasion ?</h2>
          <p style={{ fontSize:14, color:"#666", marginBottom:28, lineHeight:1.7, fontWeight:300 }}>Accédez à des acheteurs qualifiés.<br/>Partenariat affiliation ou flux d'annonces.</p>
          <a href="mailto:hello@ionova.fr" style={{ display:"inline-block", background:"#00C8FF", color:"#0A0A0A", padding:"12px 28px", borderRadius:8, fontSize:14, fontWeight:600 }}>hello@ionova.fr</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding:"24px 20px", borderTop:"1px solid #161616", display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"center", gap:12, background:"#080808" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <svg width="18" height="18" viewBox="0 0 22 22">
            <polygon points="11,2 20,7 20,15 11,20 2,15 2,7" fill="none" stroke="#00C8FF" strokeWidth="1.8"/>
            <circle cx="11" cy="11" r="3" fill="#00C8FF"/>
          </svg>
          <span style={{ fontFamily:"'Space Grotesk', sans-serif", fontSize:15, fontWeight:700, letterSpacing:1 }}>ionova</span>
        </div>
        <p style={{ fontSize:12, color:"#444" }}>© 2025 Ionova · France</p>
        <a href="mailto:hello@ionova.fr" style={{ fontSize:12, color:"#555" }}>hello@ionova.fr</a>
      </footer>
    </div>
  );
}