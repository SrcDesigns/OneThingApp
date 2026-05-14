import { Link } from 'react-router-dom';
import { ArrowRight, Box } from 'lucide-react';
import { motion } from 'framer-motion';


const AppCard = ({ app }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass"
      style={{
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <div style={{
        height: 'min(220px, 25vh)',
        background: 'linear-gradient(45deg, var(--bg-card), var(--glass-bg))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {app.screenshots && app.screenshots[0] ? (
          <img 
            src={app.screenshots[0]} 
            // src={first_img} 
            alt={app.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6, cursor: 'pointer' }}
          />
        ) : (
          <Box size={60} color="var(--primary)" opacity={0.2} />
        )}
        <div style={{
          position: 'absolute',
          top: '14px',
          left: '14px',
          background: 'var(--primary)',
          color: 'white',
          padding: '4px 12px',
          borderRadius: 'var(--radius-full)',
          fontSize: '0.75rem',
          fontWeight: 600
        }}>
          {app.category}
        </div>
      </div>

      <div style={{ padding: '20px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ marginBottom: '10px', fontSize: 'clamp(1.1rem, 1.7vw, 1.4rem)', lineHeight: 1.2 }}>{app.name}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.85rem, 1.4vw, 0.95rem)', marginBottom: '18px', flexGrow: 1 }}>
          {app.description}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>v{app.version}</span>
          <Link 
            to={`/app/${app.id}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              color: 'var(--primary)',
              fontWeight: 600,
              fontSize: '0.9rem'
            }}
          >
            Details <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default AppCard;
