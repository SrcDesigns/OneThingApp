import { useState } from 'react';
import { motion } from 'framer-motion';
import appsData from '../data/apps';
import AppCard from '../components/AppCard';

const Apps = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(appsData.map(app => app.category))];

  const filteredApps = filter === 'All' 
    ? appsData 
    : appsData.filter(app => app.category === filter);

  return (
    <div style={{ paddingTop: 'clamp(80px, 10vw, 120px)', paddingBottom: 'clamp(70px, 9vw, 100px)' }}>
      <div className="container">
        <header style={{ marginBottom: '60px', textAlign: 'center' }}>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: 800 }}
          >
            Our <span style={{ color: 'var(--primary)' }}>Application</span> Suite
          </motion.h1>
          <p className="section-subtitle">
            Every app we build passes our "Single Purpose" test. High performance, 
            zero clutter, and a design that feels like home.
          </p>
        </header>

        {/* Filters */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '15px', 
          marginBottom: '50px',
          flexWrap: 'wrap'
        }} className="responsive-filters">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="glass"
              style={{
                padding: '10px 24px',
                borderRadius: 'var(--radius-full)',
                cursor: 'pointer',
                border: filter === cat ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                background: filter === cat ? 'rgba(99, 102, 241, 0.1)' : 'var(--glass-bg)',
                color: filter === cat ? 'var(--primary)' : 'var(--text-main)',
                transition: 'all 0.3s ease',
                fontWeight: 600
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="responsive-grid-3"
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '40px' 
          }}
        >
          {filteredApps.map(app => (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key={app.id}
            >
              <AppCard app={app} />
            </motion.div>
          ))}
        </motion.div>
        
        {filteredApps.length === 0 && (
          <div style={{ textAlign: 'center', padding: '100px 0', color: 'var(--text-muted)' }}>
            No apps found in this category.
          </div>
        )}
      </div>
    </div>
  );
};

export default Apps;
