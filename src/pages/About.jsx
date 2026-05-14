import { motion } from 'framer-motion';
import { Mail, Globe, MapPin, Users, Heart, Target } from 'lucide-react';

const About = () => {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 80px' }}>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontSize: '4rem', marginBottom: '2rem' }}
            >
              Building for <span style={{ color: 'var(--primary)' }}>Utility</span>
            </motion.h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
              At SRC Designs, we don't build "platforms" or "ecosystems." We build tools. 
              Simple, digital products designed to do one thing perfectly.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }} className="responsive-grid-2">
            <div className="glass" style={{ padding: '60px', borderRadius: 'var(--radius-lg)' }}>
              <Target size={40} color="var(--primary)" style={{ marginBottom: '20px' }} />
              <h2 style={{ marginBottom: '20px' }}>Our Vision</h2>
              <p style={{ color: 'var(--text-muted)' }}>
                Technology should simplify life, not complicate it. In an era of notification bloat and subscription fatigue, we stand for digital minimalism.
              </p>
            </div>
            <div className="glass" style={{ padding: '60px', borderRadius: 'var(--radius-lg)' }}>
              <Heart size={40} color="var(--accent)" style={{ marginBottom: '20px' }} />
              <h2 style={{ marginBottom: '20px' }}>Our Mission</h2>
              <p style={{ color: 'var(--text-muted)' }}>
                To create high-quality, privacy-focused applications that users love because they work exactly how they expect, every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}>
        <div className="container">
          <h2 className="section-title">Our Process</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '30px',
            marginTop: '50px'
          }} className="responsive-grid-2">
            {[
              { title: 'Discovery', desc: 'Identifying a real, singular recurring problem.' },
              { title: 'Research', desc: 'Understanding the simplest path to a solution.' },
              { title: 'Design', desc: 'Crafting an interface that feels invisible.' },
              { title: 'Build', desc: 'Clean, performant code without the bloat.' },
              { title: 'Launch', desc: 'Delivering value straight to your device.' }
            ].map((step, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '50px', 
                  height: '50px', 
                  background: 'var(--primary)', 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  fontWeight: 800
                }}>{i+1}</div>
                <h3>{step.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '10px' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="glass responsive-grid-1" style={{ padding: '80px', borderRadius: 'var(--radius-lg)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Get in Touch</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>
                Have a question about our apps or an idea for a "single-purpose" tool? We'd love to hear from you.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <Mail color="var(--primary)" /> <span>hello@srcdesigns.com</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <Globe color="var(--primary)" /> <span>www.srcdesigns.com</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <MapPin color="var(--primary)" /> <span>Digital Workspace • Global</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input type="text" placeholder="Your Name" className="glass" style={{ padding: '15px 20px', borderRadius: 'var(--radius-md)', color: 'white' }} />
              <input type="email" placeholder="Your Email" className="glass" style={{ padding: '15px 20px', borderRadius: 'var(--radius-md)', color: 'white' }} />
              <textarea placeholder="Your Message" className="glass" rows="5" style={{ padding: '15px 20px', borderRadius: 'var(--radius-md)', color: 'white' }}></textarea>
              <button className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
