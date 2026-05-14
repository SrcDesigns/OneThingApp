import { motion } from 'framer-motion';
import { HelpCircle, Shield, FileText, ExternalLink } from 'lucide-react';

const Support = () => {
  return (
    <div style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div className="container">
        <header style={{ marginBottom: '80px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Help & <span style={{ color: 'var(--primary)' }}>Legal</span></h1>
          <p className="section-subtitle">Proper documentation for our simple tools.</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }} className="responsive-grid-2">
          {/* Help & Support */}
          <div className="glass" style={{ padding: '50px', borderRadius: 'var(--radius-lg)' }}>
            <HelpCircle size={40} color="var(--primary)" style={{ marginBottom: '20px' }} />
            <h2 style={{ marginBottom: '20px' }}>Support</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
              Need help with one of our apps? Encountered a bug? Our support team is here to assist you.
            </p>
            <a href="mailto:support@srcdesigns.com" className="btn btn-outline" style={{ display: 'inline-flex', gap: '10px' }}>
              Email Support <ExternalLink size={16} />
            </a>
          </div>

          {/* Privacy Policy */}
          <div className="glass" style={{ padding: '50px', borderRadius: 'var(--radius-lg)' }}>
            <Shield size={40} color="var(--accent)" style={{ marginBottom: '20px' }} />
            <h2 style={{ marginBottom: '20px' }}>Privacy Policy</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
              We take your privacy seriously. None of our "Single Purpose" apps collect or sell your personal data.
            </p>
            <button className="btn btn-outline">Read Privacy Policy</button>
          </div>

          {/* Terms & Conditions */}
          <div className="glass" style={{ padding: '50px', borderRadius: 'var(--radius-lg)' }}>
            <FileText size={40} color="var(--primary)" style={{ marginBottom: '20px' }} />
            <h2 style={{ marginBottom: '20px' }}>Terms of Service</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
              Understand the rules and regulations that apply when you use SRC Designs applications.
            </p>
            <button className="btn btn-outline">Read Terms</button>
          </div>
        </div>

        <section style={{ marginTop: '100px' }}>
          <div className="glass responsive-grid-1" style={{ padding: '60px', borderRadius: 'var(--radius-lg)' }}>
            <h2 style={{ marginBottom: '40px' }}>Frequently Asked Questions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              {[
                { q: "Are SRC Designs apps free?", a: "Most of our basic tools are free with no ads. Some advanced features might require a one-time purchase." },
                { q: "Do you build apps for iOS and Android?", a: "We focus primarily on providing the best experience for the platform that suits the tool best, often supporting both." },
                { q: "How do I request a new feature?", a: "Send us an email! We love hearing how our users want to expand our single-purpose tools." }
              ].map((faq, i) => (
                <div key={i}>
                  <h3 style={{ marginBottom: '10px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                    {faq.q}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', paddingLeft: '18px' }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Support;
