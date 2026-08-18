import React, { useState, useMemo } from 'react';
import { SlideInLeft, SlideInRight, ScaleUp, FadeUp } from '../components/MotionWrapper';
import PromoBannerCard from '../components/PromoBannerCard';

export default function Capabilities({ onNavigate }) {
  // --- STATE MANAGEMENT ---
  const [activeFacilityTab, setActiveFacilityTab] = useState('grinding');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');

  // --- DATA SOURCES ---
  const facilityZones = {
    grinding: {
      title: 'CNC Cylindrical & Taper Grinding Cell',
      tag: 'Sub-Micron Precision',
      image: '/images/cylindrical_grinding.png',
      description: 'Equipped with Studer CNC multi-wheelhead cylindrical grinders housed inside a climate-controlled inspection bay (68°F ± 0.5°F). We restore spindle tapers, bearing journals, and housing bores to sub-0.0005 mm roundness.',
      specs: [
        { label: 'Max Grinding Diameter', val: 'ø 350 mm (13.7 in)' },
        { label: 'Grinding Length Capacity', val: 'Up to 1,000 mm' },
        { label: 'Roundness Accuracy', val: '< 0.0005 mm (0.5 µm)' },
        { label: 'Surface Finish Rating', val: 'Ra 0.05 µm (Mirror Finish)' }
      ],
      bullets: [
        'Automatic optical laser in-process gauging system',
        'Multi-angle grinding heads for HSK, BT, CAT & ISO tapers',
        'Sub-micron hydrostatic wheel spindle positioning'
      ]
    },
    cleanroom: {
      title: 'ISO Class 7 (Class 10,000) Assembly Cleanroom',
      tag: 'Zero-Contamination Zone',
      image: '/images/clean_room.png',
      description: 'Super-precision ceramic hybrid and steel bearing preloading requires an environment free of airborne particles. Our positive-pressure cleanroom features 99.99% HEPA filtration and climate stabilization.',
      specs: [
        { label: 'Air Cleanliness Class', val: 'ISO Class 7 (Class 10,000)' },
        { label: 'Filtration Efficiency', val: '99.99% @ 0.3 µm HEPA' },
        { label: 'Preload Gauge System', val: 'Digital Load-Cell Preload Bench' },
        { label: 'Assembly Capacity', val: 'Over 1,200 Spindles / Year' }
      ],
      bullets: [
        'Electrostatic discharge (ESD) protected anti-static flooring',
        'Automated precision grease metering (< 0.01g volume control)',
        'Optical bearing contact angle metrology cell'
      ]
    },
    balancing: {
      title: 'High-Speed Schenck Dynamic Balancing Cell',
      tag: 'Ultra-Low Vibration (ISO G0.4)',
      image: '/images/dynamic_balancing_card.png',
      description: 'Operating at rotational speeds up to 100,000 RPM, our Schenck dynamic balancing center corrects residual rotor imbalance down to ISO G0.4 standards, extending bearing life and eliminating thermal resonance.',
      specs: [
        { label: 'Max Rotational Speed', val: '100,000 RPM' },
        { label: 'Balancing Grade Standard', val: 'ISO 1940-1 Grade G0.4' },
        { label: 'Weight Capacity Range', val: '0.1 kg to 250 kg' },
        { label: 'Vibration Resolution', val: '< 0.001 mm/s Peak' }
      ],
      bullets: [
        'Dual-plane dynamic vector balancing software',
        'Real-time FFT vibration spectrum & phase tracking',
        'Non-contact laser encoder pulse synchronization'
      ]
    },
    electrical: {
      title: 'Electrical Rewinding & Encoder Tuning Lab',
      tag: 'VPI Class H Epoxy Rewind',
      image: '/images/vpi_motor_stator_rewinding_og.png',
      description: 'In-house motor winding facility capable of rewinding synchronous and asynchronous motorized spindles from 0.5 kW to 120 kW. Includes Vacuum Pressure Impregnation (VPI) and encoder alignment.',
      specs: [
        { label: 'Motor Power Capacity', val: '0.5 kW to 120 kW' },
        { label: 'Insulation Class Rating', val: 'Class H (180°C Thermal)' },
        { label: 'Encoders Synchronized', val: 'Heidenhain, Fanuc, Lenord+Bauer' },
        { label: 'Surge Test Voltage', val: 'Up to 5.0 kV Digital Test' }
      ],
      bullets: [
        'Vacuum-Pressure Impregnation (VPI) epoxy resin curing oven',
        'Oscilloscope phase-matching for tool change orientation',
        'Thermal thermistor (KTY/PTC) sensor calibration'
      ]
    }
  };

  const allSpecs = [
    { id: 'spec-1', category: 'tapers', asset: 'HSK & BT Taper CNC Precision Grinding', rating: '< 0.0005 mm Roundness', equip: 'Studer S31 CNC Cylindrical Grinder', details: 'Dual wheelhead configuration for HSK-A/E/F, BT30/40/50, and CAT tapers with laser sizing.', image: '/images/tool_tapers_card.png' },
    { id: 'spec-2', category: 'balancing', asset: 'Dynamic Vector Balancing Cell', rating: 'Up to 100,000 RPM (ISO G0.4)', equip: 'Schenck CAB 920 High-Speed Balancer', details: 'Micro-gram mass correction via dual-plane laser phase alignment.', image: '/images/dynamic_balancing_card.png' },
    { id: 'spec-3', category: 'cleanroom', asset: 'Cleanroom Assembly Environment', rating: 'Positive Pressure ISO Class 7', equip: 'HEPA 99.99% Positive Air Filtration', details: 'Laminar flow workstations with anti-static ESD flooring and temperature control.', image: '/images/upgrade-bg-adobe-14.png' },
    { id: 'spec-4', category: 'metrology', asset: 'Drawbar Retention Pull-Force Testing', rating: 'Up to 45.0 kN Force Meter', equip: 'Diebold HSK & BT Clamping Force Gauge', details: 'Direct strain-gauge transducer measuring retention pull-force to prevent tool slippage under heavy CNC cuts.', image: '/images/drawbar_retention_pull_force_testing.png' },
    { id: 'spec-5', category: 'electrical', asset: 'VPI Motor Stator Rewinding', rating: '0.5 kW to 120 kW Capacity', equip: 'Vacuum-Pressure Impregnation Line', details: 'Class H thermal insulation winding with high-voltage surge reflection testing.', image: '/images/vpi_motor_stator_rewinding_og.png' },
    { id: 'spec-6', category: 'encoders', asset: 'Encoder & Sensor Phase Alignment', rating: '0.01° Phase Resolution', equip: 'Digital Oscilloscope & Phase Bench', details: 'Precise zero-point synchronization for Heidenhain ERM, Fanuc coders, and Lenord+Bauer.', image: '/images/drawbar_retention_card.png' },
    { id: 'spec-7', category: 'metrology', asset: 'FFT Vibration Spectrum Analyzer', rating: '0.001 mm/s Peak Resolution', equip: 'SKF Microlog Analyzer GX', details: 'High-frequency spectrum tracking up to 50 kHz sampling bandwidth for bearing resonance.', image: '/images/fft_vibration_analyzer.jpg' },
    { id: 'spec-8', category: 'tapers', asset: 'Internal Bore Hydrostatic Grinding', rating: 'ø 10 mm to ø 250 mm Bore ID', equip: 'Hydrostatic High-Speed Internal Grinder', details: 'High-speed HF grinding quills reaching 90,000 RPM internal wheel speeds.', image: '/images/taper_shaft.png' },
    { id: 'spec-9', category: 'cleanroom', asset: 'Bearing Preload Pneumatic Calibration', rating: '0.01 kN Preload Resolution', equip: 'Digital Load Cell Preload Bench', details: 'Precision axial load verification ensuring zero bearing skidding and maximum rigidity.', image: '/images/upgrade-bg-adobe-13.png' }
  ];

  const filteredSpecs = useMemo(() => {
    return allSpecs.filter((item) => {
      const matchesCategory = activeCategoryFilter === 'all' || item.category === activeCategoryFilter;
      const q = searchQuery.toLowerCase();
      const matchesSearch = !searchQuery ||
        item.asset.toLowerCase().includes(q) ||
        item.rating.toLowerCase().includes(q) ||
        item.equip.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategoryFilter]);

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>

      {/* ══ 1. CAPABILITIES HERO (MATCHING ABOUT/PROCESS DESIGN) ═════════ */}
      <section style={{ padding: '4rem 0', background: '#f8fafc' }}>
        <div className="container">

          {/* Top 2-Column Header Row */}
          <div className="about-hero-header">
            {/* Left: Eyebrow + Huge Title */}
            <div>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.12em', textTransform: 'uppercase', display: 'block', marginBottom: '1.25rem' }}>
                ISO 9001:2015 CERTIFIED FACILITY
              </span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.2rem)', fontWeight: 700, color: '#111827', lineHeight: '1.1', margin: 0, letterSpacing: '-0.02em' }}>
                Technical Capabilities &amp; Metrology Assets.
              </h1>
            </div>

            {/* Right: Subheadline Paragraph + Action Button */}
            <div style={{ paddingTop: '2.5rem' }}>
              <p style={{ color: '#374151', fontSize: '1.05rem', lineHeight: '1.6', margin: '0 0 2rem 0', maxWidth: '420px', fontWeight: 500 }}>
                General Precision Spindles maintains a dedicated Pune facility configured for sub-micron CNC grinding, ISO Class 7 cleanroom assembly, electrical VPI motor rewinding, and 100,000 RPM dynamic balancing.
              </p>
              <div>
                <button
                  onClick={() => onNavigate && onNavigate('contact')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    background: '#1d4ed8',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '0',
                    padding: '0.85rem 1.75rem',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    letterSpacing: '0.05em',
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    transition: 'background 0.2s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = '#1e40af'}
                  onMouseOut={(e) => e.currentTarget.style.background = '#1d4ed8'}
                >
                  BOOK METROLOGY AUDIT
                </button>
              </div>
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: '3.5rem 0' }} />

          {/* 4 Metrics Row */}
          <div className="hero-metrics-4col">
            <div className="hero-metric-item">
              <div className="metric-val">Ra 0.05&micro;m</div>
              <div className="metric-lbl">Optical Surface Finish</div>
            </div>
            <div className="hero-metric-item">
              <div className="metric-val">&lt;0.0005mm</div>
              <div className="metric-lbl">Taper Roundness</div>
            </div>
            <div className="hero-metric-item">
              <div className="metric-val">100k RPM</div>
              <div className="metric-lbl">Dynamic Balancing</div>
            </div>
            <div className="hero-metric-item">
              <div className="metric-val">ISO Class 7</div>
              <div className="metric-lbl">Cleanroom Standard</div>
            </div>
          </div>

        </div>
      </section>

      {/* ══ 1. INTERACTIVE FACILITY INFRASTRUCTURE SHOWCASE ══ */}
      <section className="capabilities-section" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="machin-2col-header">
            <SlideInLeft>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                ENGINEERING FACILITIES
              </span>
            </SlideInLeft>
            <SlideInRight>
              <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.35rem)', fontWeight: 700, color: '#0f172a', lineHeight: '1.25', margin: 0, letterSpacing: '-0.02em', borderBottom: 'none', paddingBottom: 0 }}>
                Explore Our <span style={{ color: '#1d4ed8' }}>Precision Infrastructure</span>
              </h2>
              <p style={{ color: '#475569', fontSize: '0.98rem', lineHeight: '1.6', marginTop: '0.75rem' }}>
                Select a specialized engineering cell below to inspect machine specifications, environmental controls, and sub-micron calibration capacities.
              </p>
            </SlideInRight>
          </div>

          {/* Facility Tab Buttons */}
          <div className="facility-tabs-bar">
            {[
              { id: 'grinding', label: '01. Grinding & Machining' },
              { id: 'cleanroom', label: '02. Class 10,000 Cleanroom' },
              { id: 'balancing', label: '03. Dynamic Balancing' },
              { id: 'electrical', label: '04. Electrical & VPI Rewinding' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFacilityTab(tab.id)}
                className="facility-tab-btn"
                style={{
                  border: activeFacilityTab === tab.id ? '2px solid #1d4ed8' : '1px solid #cbd5e1',
                  background: activeFacilityTab === tab.id ? '#1d4ed8' : '#ffffff',
                  color: activeFacilityTab === tab.id ? '#ffffff' : '#1e293b',
                  boxShadow: activeFacilityTab === tab.id ? '0 4px 14px rgba(29,78,216,0.3)' : '0 2px 6px rgba(15,23,42,0.04)'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Facility Showcase Display Card */}
          {facilityZones[activeFacilityTab] && (
            <ScaleUp key={activeFacilityTab}>
              <div className="facility-showcase-card">
                {/* Photo Left / Top on mobile */}
                <div className="facility-showcase-photo">
                  <img
                    src={facilityZones[activeFacilityTab].image}
                    alt={facilityZones[activeFacilityTab].title}
                  />
                  <div className="facility-showcase-badge">
                    ✓ {facilityZones[activeFacilityTab].tag}
                  </div>
                </div>

                {/* Specs Right / Bottom on mobile */}
                <div className="facility-showcase-content">
                  <div>
                    <h3 className="facility-showcase-title">
                      {facilityZones[activeFacilityTab].title}
                    </h3>
                    <p className="facility-showcase-desc">
                      {facilityZones[activeFacilityTab].description}
                    </p>

                    {/* Specs Grid */}
                    <div className="facility-showcase-specs">
                      {facilityZones[activeFacilityTab].specs.map((sp, i) => (
                        <div key={i}>
                          <span className="facility-spec-label">{sp.label}</span>
                          <span className="facility-spec-val">{sp.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <ul className="facility-showcase-bullets">
                    {facilityZones[activeFacilityTab].bullets.map((b, i) => (
                      <li key={i} className="facility-showcase-bullet">
                        <span style={{ color: '#16a34a', fontWeight: 900, flexShrink: 0 }}>✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScaleUp>
          )}
        </div>
      </section>

      {/* ══ 2. CERTIFIED EQUIPMENT SPECIFICATION MATRIX ═══════ */}
      <section className="capabilities-section" style={{ padding: '5rem 0', background: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div className="machin-2col-header">
            <SlideInLeft>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                TECHNICAL COMPATIBILITY
              </span>
            </SlideInLeft>
            <SlideInRight>
              <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.35rem)', fontWeight: 700, color: '#0f172a', lineHeight: '1.25', margin: 0, letterSpacing: '-0.02em', borderBottom: 'none', paddingBottom: 0 }}>
                Equipment &amp; Asset <span style={{ color: '#1d4ed8' }}>Specification Matrix</span>
              </h2>
              <p style={{ color: '#475569', fontSize: '0.98rem', lineHeight: '1.6', marginTop: '0.75rem' }}>
                Search and filter our verified metrology tools, CNC grinders, cleanroom systems, encoders, and motor rewinding capacities.
              </p>
            </SlideInRight>
          </div>

          {/* Matrix Controls Bar */}
          <div className="capabilities-filter-bar">
            {/* Search Input */}
            <div className="capabilities-search-box">
              <input
                type="text"
                placeholder="Search tapers, encoders, balancing..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem 0.75rem 2.5rem',
                  borderRadius: '12px',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  outline: 'none',
                  background: '#ffffff',
                  boxSizing: 'border-box'
                }}
              />
              <svg width="18" height="18" fill="none" stroke="#64748b" viewBox="0 0 24 24" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Category Filter Pills */}
            <div className="capabilities-filter-pills">
              {[
                { id: 'all', label: `All Assets (${allSpecs.length})` },
                { id: 'tapers', label: 'Tool Tapers' },
                { id: 'balancing', label: 'Balancing' },
                { id: 'cleanroom', label: 'Cleanroom' },
                { id: 'electrical', label: 'Electrical' },
                { id: 'encoders', label: 'Encoders' },
                { id: 'metrology', label: 'Metrology' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategoryFilter(cat.id)}
                  style={{
                    padding: '0.55rem 1.1rem',
                    borderRadius: '10px',
                    border: activeCategoryFilter === cat.id ? '2px solid #1d4ed8' : '1px solid #cbd5e1',
                    background: activeCategoryFilter === cat.id ? '#1d4ed8' : '#ffffff',
                    color: activeCategoryFilter === cat.id ? '#ffffff' : '#334155',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Asset Grid — 2-Column Split Cards */}
          <div className="capabilities-specs-grid">
            {filteredSpecs.map((item, idx) => (
              <ScaleUp key={item.id} delay={idx * 0.1}>
                <div className={`capabilities-spec-card ${!item.image ? 'no-image' : ''}`}>
                  {/* Specs Panel */}
                  <div className="capabilities-spec-card-content">
                    <div>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#1d4ed8', background: 'rgba(29, 78, 216, 0.08)', padding: '4px 10px', borderRadius: '6px', display: 'inline-block', marginBottom: '1rem', textTransform: 'uppercase' }}>
                        {item.rating}
                      </span>
                      <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', lineHeight: '1.3', marginBottom: '0.85rem' }}>
                        {item.asset}
                      </h3>
                      <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>
                        {item.details}
                      </p>
                    </div>

                    <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.85rem', marginTop: '1.5rem' }}>
                      <span style={{ fontSize: '0.74rem', color: '#1d4ed8', fontWeight: 800, display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>MACHINE / EQUIPMENT:</span>
                      <span style={{ fontSize: '0.88rem', color: '#0f172a', fontWeight: 700, display: 'block', marginTop: '2px' }}>{item.equip}</span>
                    </div>
                  </div>

                  {/* 3D Object Image Panel */}
                  {item.image && (
                    <div className="capabilities-spec-card-img-wrap">
                      <img
                        src={item.image}
                        alt={item.asset}
                      />
                    </div>
                  )}
                </div>
              </ScaleUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 3. QUALITY & METROLOGY STANDARDS GRID ════════════ */}
      <section className="capabilities-section" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="machin-2col-header">
            <SlideInLeft>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                QUALITY GUARANTEE
              </span>
            </SlideInLeft>
            <SlideInRight>
              <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.35rem)', fontWeight: 700, color: '#0f172a', lineHeight: '1.25', margin: 0, letterSpacing: '-0.02em', borderBottom: 'none', paddingBottom: 0 }}>
                Certified Metrology &amp; <span style={{ color: '#1d4ed8' }}>Quality Standards</span>
              </h2>
              <p style={{ color: '#475569', fontSize: '0.98rem', lineHeight: '1.6', marginTop: '0.75rem' }}>
                Every rebuilt and custom manufactured spindle operates under rigorous ISO quality systems and digital telemetry logging.
              </p>
            </SlideInRight>
          </div>

          <div className="capabilities-standards-grid">
            <ScaleUp delay={0.1}>
              <div className="capabilities-standard-card">
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(29,78,216,0.1)', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem' }}>ISO 9001:2015 Certification</h4>
                <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>
                  Our complete manufacturing and rebuild lifecycle operates under certified quality management protocols, ensuring repeatable sub-micron precision.
                </p>
              </div>
            </ScaleUp>

            <ScaleUp delay={0.2}>
              <div className="capabilities-standard-card">
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(29,78,216,0.1)', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem' }}>12-Month OEM Warranty</h4>
                <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>
                  We back every spindle with a full 12-month operational warranty, providing OEM-equivalent protection and dynamic run-in reports.
                </p>
              </div>
            </ScaleUp>

            <ScaleUp delay={0.3}>
              <div className="capabilities-standard-card">
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(29,78,216,0.1)', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem' }}>Digital QR Tracking Certificate</h4>
                <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>
                  Every spindle carries a laser-etched QR code linking directly to bearing preloads, drawbar retention force logs, and balancing datasheets.
                </p>
              </div>
            </ScaleUp>
          </div>
        </div>
      </section>

      {/* ══ HIGH-IMPACT PROMO BANNER ══════════════════════════ */}
      <PromoBannerCard onNavigate={onNavigate} />

    </div>
  );
}
