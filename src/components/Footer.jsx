import { Link } from 'react-router-dom';
import { Mail, Globe, Github, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="glass" style={{ borderTop: '1px solid var(--glass-border)', padding: '60px 0 30px' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }} className="responsive-grid-2">
          <div>
            <h3 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>SRC Designs</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Building simple, focused apps that solve everyday problems through thoughtful design.
            </p>
          </div>
          
          <div>
            <h3 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Sitemap</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><Link to="/" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Home</Link></li>
              <li><Link to="/apps" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>All Apps</Link></li>
              <li><Link to="/about" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>About Us</Link></li>
              <li><Link to="/support" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Support</Link></li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Legal</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><Link to="/support" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Privacy Policy</Link></li>
              <li><Link to="/support" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Connect</h3>
            <div style={{ display: 'flex', gap: '15px' }}>
              <a href="mailto:support@srcdesigns.com" className="btn-outline" style={{ padding: '8px', borderRadius: '50%' }}><Mail size={18} /></a>
              <a href="#" className="btn-outline" style={{ padding: '8px', borderRadius: '50%' }}><Github size={18} /></a>
              <a href="#" className="btn-outline" style={{ padding: '8px', borderRadius: '50%' }}><Twitter size={18} /></a>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--glass-border)',
          paddingTop: '30px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.8rem'
        }}>
          <p>© {new Date().getFullYear()} SRC Designs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
