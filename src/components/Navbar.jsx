import { Link, useLocation } from 'react-router-dom';
import { Layout, Menu, X, Sun, Moon } from 'lucide-react';
import { useState } from 'react';

const Navbar = ({ theme, onToggleTheme }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Apps', path: '/apps' },
    { name: 'About', path: '/about' },
    { name: 'Support', path: '/support' },
  ];

  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      height: '70px',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
      }}>
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontWeight: 800,
          fontSize: '1.5rem',
          fontFamily: 'var(--font-heading)'
        }}>
          <Layout size={28} className="text-primary" stroke="#6366f1" />
          <span>One Thing <span style={{ color: 'var(--primary)' }}>Apps</span></span>
        </Link>

        {/* Desktop Menu */}
        <ul className="navbar-desktop-menu" style={{ gap: '30px' }}>
          {links.map((link) => (
            <li key={link.name}>
              <Link 
                to={link.path}
                style={{
                  fontWeight: 500,
                  fontSize: '1rem',
                  color: location.pathname === link.path ? 'var(--primary)' : 'var(--text-main)',
                  position: 'relative',
                  padding: '5px 0'
                }}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '2px',
                    background: 'var(--primary)',
                    borderRadius: '2px'
                  }} />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-main)',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '999px'
            }}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="navbar-mobile-button"
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-main)',
              cursor: 'pointer',
              padding: '8px'
            }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="navbar-mobile-menu" style={{
          position: 'absolute',
          top: '70px',
          left: 0,
          right: 0,
          background: 'var(--bg-dark)',
          borderTop: '1px solid var(--glass-border)',
          padding: '20px 0'
        }}>
          <div className="container">
            <ul style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>
              {links.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    style={{
                      fontWeight: 500,
                      fontSize: '1.1rem',
                      color: location.pathname === link.path ? 'var(--primary)' : 'var(--text-main)',
                      display: 'block',
                      padding: '10px 0'
                    }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
