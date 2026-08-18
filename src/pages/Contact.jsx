import React from 'react';
import QuoteForm from '../components/QuoteForm';
import PromoBannerCard from '../components/PromoBannerCard';

export default function Contact({ selectedSpindle, setSelectedSpindle, onNavigate }) {
  return (
    <div className="page-fade-enter-active">
      {/* ══ 1. CONTACT HERO SECTION ════════════════════════ */}
      <section style={{ padding: '4rem 0', background: '#f8fafc' }}>
        <div className="container">
          
          {/* Top 2-Column Header Row */}
          <div className="about-hero-header" style={{ alignItems: 'center' }}>
            {/* Left: Eyebrow + Huge Title */}
            <div>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'block', marginBottom: '1.25rem' }}>
                CONTACT DESK
              </span>
              <h1 style={{ fontSize: 'clamp(3rem, 6vw, 4.2rem)', fontWeight: 700, color: '#111827', lineHeight: '1.1', margin: 0, letterSpacing: '-0.02em' }}>
                Submit Rebuild Inquiry.
              </h1>
            </div>

            {/* Right: Subheadline Paragraph */}
            <div>
              <p style={{ color: '#374151', fontSize: '1.05rem', lineHeight: '1.6', margin: 0, maxWidth: '420px', fontWeight: 500 }}>
                Provide your technical spindle parameters and symptoms below. Our engineering desk will review and respond with a comprehensive breakdown within 2 hours.
              </p>
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: '3.5rem 0' }} />

          {/* Metrics Row */}
          <div className="hero-metrics-4col">
            <div className="hero-metric-item">
              <div className="metric-val">2 Hours</div>
              <div className="metric-lbl">Response Time</div>
            </div>
            <div className="hero-metric-item">
              <div className="metric-val">24/7</div>
              <div className="metric-lbl">Emergency Support</div>
            </div>
            <div className="hero-metric-item">
              <div className="metric-val">Free</div>
              <div className="metric-lbl">Pickup (Pune Area)</div>
            </div>
            <div className="hero-metric-item">
              <div className="metric-val">Direct</div>
              <div className="metric-lbl">Engineer Access</div>
            </div>
          </div>

        </div>
      </section>

      {/* Info & Form */}
      <section style={{ padding: '5rem 0', background: '#ffffff', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>
            {/* Support Data */}
            <div>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'block', marginBottom: '1rem' }}>
                CORPORATE COMMUNICATION
              </span>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', lineHeight: '1.2', margin: '0 0 1.25rem 0', letterSpacing: '-0.02em', borderBottom: 'none', paddingBottom: 0 }}>
                Spindle Rebuild Support Desk
              </h2>
              <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: '1.65', margin: '0 0 2.5rem 0' }}>
                Our engineers provide diagnostics, technical assistance, and logistics coordination. Please locate direct hotline and mailing details below:
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {/* Contact Cards - Redesigned */}
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem', transition: 'box-shadow 0.2s ease', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(15,23,42,0.05)'} onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}>
                  <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '8px' }}>Manufacturing Desk (Anil Vakude)</h3>
                  <p style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}><a href="tel:+919764252188" style={{ color: 'inherit', textDecoration: 'none' }}>+91 97642 52188</a></p>
                  <p style={{ fontSize: '0.9rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>For manufacturing, custom spindle orders and new enquiries.</p>
                </div>
                
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem', transition: 'box-shadow 0.2s ease', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(15,23,42,0.05)'} onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}>
                  <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '8px' }}>Reconditioning Desk (Sachin Kuchekar)</h3>
                  <p style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}><a href="tel:+919764032929" style={{ color: 'inherit', textDecoration: 'none' }}>+91 97640 32929</a></p>
                  <p style={{ fontSize: '0.9rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>For urgent spindle repair &amp; emergency breakdown support. WhatsApp available 24×7.</p>
                </div>

                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '12px' }}>Email &amp; Tax Info</h3>
                  <p style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}><a href="mailto:anilvakude@gpsspindles.com" style={{ color: 'inherit', textDecoration: 'none' }}>anilvakude@gpsspindles.com</a></p>
                  <p style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: '12px' }}><a href="mailto:sachinkuchekar@gpsspindles.com" style={{ color: 'inherit', textDecoration: 'none' }}>sachinkuchekar@gpsspindles.com</a></p>
                  <div style={{ height: '1px', background: '#e2e8f0', margin: '12px 0' }} />
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}><strong>GST No:</strong> 27AATFG1527D1ZF</p>
                </div>

                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '8px' }}>Workshop Address</h3>
                  <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0f172a', marginBottom: '8px', lineHeight: 1.6 }}>15/A/2, Shop No.3, GKD Industrial Estate,<br />Near Savli Dhaba, Nanded Phata, Sinhgad Road,<br />Pune – 411041, Maharashtra, India.</p>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>Free pickup available for Pune area clients. Drop-in welcome.</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              <div style={{ background: '#ffffff', padding: '2.5rem', borderRadius: '16px', boxShadow: '0 10px 40px -10px rgba(15,23,42,0.08)', border: '1px solid #e2e8f0', position: 'sticky', top: '120px' }}>
                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.5rem 0' }}>Request a Quote</h3>
                  <p style={{ fontSize: '0.95rem', color: '#64748b', margin: 0 }}>Fill out the form below and we will get back to you shortly.</p>
                </div>
                <QuoteForm 
                  selectedSpindle={selectedSpindle} 
                  setSelectedSpindle={setSelectedSpindle} 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <PromoBannerCard onNavigate={onNavigate} />
    </div>
  );
}
