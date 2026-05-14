import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Download, ExternalLink, ShieldCheck, CheckCircle, X } from 'lucide-react';
import appsData from '../data/apps';
import Button from '../components/Button';
import AppCard from '../components/AppCard';

const AppDetails = () => {
  const { id } = useParams();
  const app = appsData.find(a => a.id === id);
  const [activeScreenshot, setActiveScreenshot] = useState(null);

  useEffect(() => {
    if (activeScreenshot) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [activeScreenshot]);

  if (!app) {
    return (
      <div style={{ paddingTop: '150px', textAlign: 'center' }}>
        <h1>App Not Found</h1>
        <Link to="/apps" style={{ color: 'var(--primary)' }}>Go back to apps</Link>
      </div>
    );
  }

  const relatedApps = appsData.filter(a => a.id !== id).slice(0, 2);

  return (
    <div style={{ paddingTop: 'clamp(80px, 9vw, 100px)' }}>
      {/* Header Info */}
      <section style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '60px' }}>
        <div className="container">
          <Link to="/apps" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', marginBottom: '40px' }}>
            <ChevronLeft size={20} /> Back to Apps
          </Link>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '60px',
            alignItems: 'center'
          }} className="responsive-grid-1">
            <div>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '30px' }}>
                <div className="glass" style={{ width: '80px', height: '80px', borderRadius: ' var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={app.icon} alt="App Icon" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                </div>
                <div>
                  <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.6rem)', lineHeight: 1.2 }}>{app.name}</h1>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Version {app.version} • {app.category}</span>
                </div>
              </div>
              <p style={{ fontSize: 'clamp(1rem, 2.2vw, 1.2rem)', color: 'var(--text-muted)', marginBottom: '40px' }}>
                {app.description}
              </p>
              <div style={{ display: 'flex', gap: '20px' }}>
                <Button icon={ExternalLink}>Play Store</Button>
                <Button variant="outline" icon={Download}>APK Download</Button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '20px 0' }}>
              {app.screenshots.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveScreenshot(s)}
                  style={{
                    border: 'none',
                    padding: 0,
                    background: 'transparent',
                    cursor: 'pointer',
                    flexShrink: 0
                  }}
                  aria-label="Open screenshot"
                >
                  <img
                    src={s}
                    alt="screenshot"
                    style={{
                      height: 'clamp(160px, 35vw, 240px)',
                      borderRadius: 'var(--radius-md)',
                      boxShadow: 'var(--glass-shadow)',
                      objectFit: 'cover',
                      maxWidth: '100%'
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {activeScreenshot && (
        <div
          className="modal-overlay"
          onClick={() => setActiveScreenshot(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              type="button"
              onClick={() => setActiveScreenshot(null)}
              aria-label="Close screenshot"
            >
              <X size={18} />
            </button>
            <img src={activeScreenshot} alt="Screenshot" />
          </div>
        </div>
      )}

      {/* Main Content */}
      <section>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '80px' }} className="responsive-grid-1 app-details-main">
            {/* Left Column */}
            <div>
              <div style={{ marginBottom: '60px' }}>
                <h2 style={{ marginBottom: '20px' }}>What This App Does</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', whiteSpace: 'pre-line' }}>
                  {app.longDescription}
                </p>
              </div>

              <div style={{ marginBottom: '60px' }}>
                <h2 style={{ marginBottom: '30px' }}>How it Works</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }} className="responsive-grid-2">
                  {app.howItWorks.map((step, i) => (
                    <div key={i} className="glass" style={{ padding: '30px', borderRadius: 'var(--radius-md)' }}>
                      <span style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.5rem', marginBottom: '10px', display: 'block' }}>0{i+1}</span>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 style={{ marginBottom: '30px' }}>Key Features</h2>
                <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                  {app.features.map((f, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckCircle size={20} color="var(--accent)" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column */}
            <div>
              <div className="glass" style={{ padding: '40px', borderRadius: 'var(--radius-lg)', marginBottom: '40px' }}>
                <h3 style={{ marginBottom: '20px' }}>App Details</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Developer</span>
                    <span style={{ fontWeight: 600 }}>SRC Designs</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Platform</span>
                    <span style={{ fontWeight: 600 }}>{app.platform}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Updated</span>
                    <span style={{ fontWeight: 600 }}>{app.lastUpdated}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Size</span>
                    <span style={{ fontWeight: 600 }}>{app.size}</span>
                  </div>
                </div>
              </div>

              <div className="glass" style={{ padding: '40px', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                  <ShieldCheck size={24} color="var(--accent)" />
                  <h3 style={{ margin: 0 }}>Privacy First</h3>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
                  This app does not collect personal data. We believe your privacy is non-negotiable.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600 }}>
                  <CheckCircle size={14} /> NO TRACKING
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Apps */}
      <section style={{ borderTop: '1px solid var(--glass-border)', marginTop: '60px' }}>
        <div className="container">
          <h2 style={{ marginBottom: '40px' }}>Other Focused Apps</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {relatedApps.map(a => (
              <AppCard key={a.id} app={a} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AppDetails;
