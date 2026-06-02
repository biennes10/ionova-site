import { useState, useEffect } from 'react';

export default function IonavaLanding() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{
      background: '#000000',
      color: '#FFFFFF',
      fontFamily: "'Sohne', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      overflow: 'hidden',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #0A0E27; }
        
        .hero-text { 
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.1;
          color: #FFFFFF;
        }
        
        .fade-in {
          animation: fadeInUp 0.8s ease forwards;
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .glow {
          box-shadow: 0 0 40px rgba(0, 217, 255, 0.2);
        }
        
        a { 
          color: inherit;
          text-decoration: none;
        }
        
        button {
          border: none;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s ease;
        }
        
        .btn-primary {
          background: #00D9FF;
          color: #0A0E27;
          padding: 14px 32px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 16px;
          letter-spacing: -0.01em;
        }
        
        .btn-primary:hover {
          background: #00B8D4;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 217, 255, 0.3);
        }
        
        .btn-secondary {
          background: transparent;
          color: #F0F0F0;
          padding: 14px 32px;
          border: 1px solid #F0F0F0;
          border-radius: 8px;
          font-weight: 500;
        }
        
        .btn-secondary:hover {
          background: #F0F0F0;
          color: #0A0E27;
        }
        
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #000000;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #00D9FF;
          border-radius: 4px;
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '24px 48px',
        position: 'fixed',
        width: '100%',
        top: 0,
        background: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
        zIndex: 1000,
        borderBottom: '1px solid rgba(0, 217, 255, 0.1)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 10,
            height: 10,
            background: '#00D9FF',
            borderRadius: '2px',
            transform: 'rotate(45deg)',
          }} />
          <span style={{
            fontSize: '20px',
            fontWeight: 700,
            letterSpacing: '-0.01em',
            fontFamily: "'Space Grotesk', sans-serif",
          }}>
            Ionova
          </span>
        </div>
        <button className="btn-primary">Partenaires</button>
      </nav>

      {/* HERO */}
      <section style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 48px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Glow background effect */}
        <div style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(0, 217, 255, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }} className="fade-in">
          <h1 className="hero-text" style={{
            fontSize: '88px',
            marginBottom: '24px',
            fontWeight: 700,
          }}>
            Trouvez votre<br />
            <span style={{ color: '#00D9FF' }}>voiture électrique</span>
          </h1>

          <p style={{
            fontSize: '18px',
            color: '#B0B0B0',
            marginBottom: '48px',
            maxWidth: '600px',
            margin: '0 auto 48px',
            fontWeight: 300,
            lineHeight: 1.6,
          }}>
            Le premier comparateur spécialisé en véhicules électriques d'occasion. Un prix juste, une batterie saine, des vraies économies.
          </p>

          <div style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
          }}>
            <button className="btn-primary">Découvrir</button>
            <button className="btn-secondary">En savoir plus</button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute',
          bottom: '48px',
          opacity: 0.5,
          animation: 'bounce 2s infinite',
        }} className="fade-in">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00D9FF" strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>

        <style>{`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(8px); }
          }
        `}</style>
      </section>

      {/* PROBLEM SECTION */}
      <section style={{
        padding: '120px 48px',
        textAlign: 'center',
        maxWidth: '900px',
        margin: '0 auto',
      }}>
        <h2 className="hero-text" style={{
          fontSize: '52px',
          marginBottom: '48px',
          fontWeight: 600,
        }}>
          L'électrique, pas si simple
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '48px',
          marginBottom: '80px',
        }}>
          {[
            { icon: '🔋', label: 'État de la batterie', desc: 'Inconnu sur 90% des annonces' },
            { icon: '💰', label: 'Prix confus', desc: 'Grandes variations sans explication' },
            { icon: '📍', label: 'Sources éparpillées', desc: 'Des dizaines de sites différents' },
          ].map((item, i) => (
            <div key={i} style={{ opacity: 0 }} className="fade-in" style={{
              animation: `fadeInUp 0.8s ease forwards`,
              animationDelay: `${i * 0.2}s`,
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>{item.icon}</div>
              <h3 style={{
                fontSize: '18px',
                fontWeight: 600,
                marginBottom: '12px',
                color: '#F0F0F0',
              }}>
                {item.label}
              </h3>
              <p style={{
                fontSize: '15px',
                color: '#B0B0B0',
                fontWeight: 300,
              }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUTION SECTION */}
      <section style={{
        padding: '120px 48px',
        background: 'linear-gradient(180deg, #000000 0%, rgba(0, 217, 255, 0.08) 100%)',
        textAlign: 'center',
      }}>
        <h2 className="hero-text" style={{
          fontSize: '52px',
          marginBottom: '48px',
          fontWeight: 600,
          maxWidth: '900px',
          margin: '0 auto 48px',
        }}>
          Ionova, la clarté totale
        </h2>

        <p style={{
          fontSize: '18px',
          color: '#B0B0B0',
          maxWidth: '700px',
          margin: '0 auto 80px',
          fontWeight: 300,
          lineHeight: 1.8,
        }}>
          Un seul comparateur pour toutes les annonces. Données transparentes sur la batterie. Prix certifiés et comparables. Achetez en confiance.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '48px',
          maxWidth: '900px',
          margin: '0 auto',
        }}>
          {[
            { num: '1', title: 'Recherche unifiée', desc: 'Tous les sites, un seul endroit' },
            { num: '2', title: 'Santé batterie', desc: 'État réel de votre batterie' },
            { num: '3', title: 'Comparaison rapide', desc: 'Côte à côte, les vraies différences' },
            { num: '4', title: 'Prix transparent', desc: 'Historique et évolution' },
          ].map((item, i) => (
            <div key={i} style={{
              textAlign: 'left',
              padding: '48px',
              background: 'rgba(0, 217, 255, 0.05)',
              border: '1px solid rgba(0, 217, 255, 0.1)',
              borderRadius: '12px',
              opacity: 0,
              animation: `fadeInUp 0.8s ease forwards`,
              animationDelay: `${i * 0.15}s`,
            }}>
              <div style={{
                fontSize: '32px',
                fontWeight: 700,
                color: '#00D9FF',
                marginBottom: '12px',
              }}>
                {item.num}
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '15px', color: '#B0B0B0', fontWeight: 300 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={{
        padding: '120px 48px',
        textAlign: 'center',
      }}>
        <h2 className="hero-text" style={{
          fontSize: '52px',
          marginBottom: '24px',
          fontWeight: 600,
        }}>
          Vous êtes partenaire ?
        </h2>

        <p style={{
          fontSize: '18px',
          color: '#B0B0B0',
          marginBottom: '48px',
          fontWeight: 300,
        }}>
          Rejoignez Ionova et accédez à des acheteurs qualifiés
        </p>

        <button className="btn-primary" style={{ padding: '16px 48px', fontSize: '18px' }}>
          Contacter nos partenaires
        </button>

        <div style={{
          marginTop: '80px',
          paddingTop: '80px',
          borderTop: '1px solid rgba(0, 217, 255, 0.1)',
          fontSize: '14px',
          color: '#666',
        }}>
          <p style={{ marginBottom: '16px' }}>En cours de développement • France 2025</p>
          <p>
            <a href="mailto:hello@ionova.fr" style={{ color: '#00D9FF' }}>hello@ionova.fr</a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: '48px',
        textAlign: 'center',
        borderTop: '1px solid rgba(0, 217, 255, 0.1)',
        fontSize: '14px',
        color: '#666',
      }}>
        © 2025 Ionova. Tous droits réservés.
      </footer>
    </div>
  );
}
