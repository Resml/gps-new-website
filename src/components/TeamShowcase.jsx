import React from 'react';
import { motion } from 'framer-motion';
import { SlideInLeft, SlideInRight, ScaleUp } from './MotionWrapper';

const teamPhotos = [
  { id: 1, img: '/images/team/t1.png', alt: 'GPS Spindles Team Member 1' },
  { id: 2, img: '/images/team/t2.png', alt: 'GPS Spindles Team Member 2' },
  { id: 3, img: '/images/team/t3.png', alt: 'GPS Spindles Team Member 3' },
  { id: 4, img: '/images/team/t4.png', alt: 'GPS Spindles Team Member 4' },
  { id: 5, img: '/images/team/t5.png', alt: 'GPS Spindles Team Member 5' },
  { id: 6, img: '/images/team/t6.png', alt: 'GPS Spindles Team Member 6' },
  { id: 7, img: '/images/team/t7.png', alt: 'GPS Spindles Team Member 7' },
  { id: 8, img: '/images/team/t8.png', alt: 'GPS Spindles Team Member 8' },
  { id: 9, img: '/images/team/t9.png', alt: 'GPS Spindles Team Member 9' },
  { id: 10, img: '/images/team/t10.png', alt: 'GPS Spindles Team Member 10' },
];

export default function TeamShowcase({ onNavigate }) {
  return (
    <section className="section" id="team-showcase" style={{ padding: '4.5rem 0', background: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
      <div className="container">
        
        {/* Top 2-Column Header Row */}
        <div className="machin-2col-header" style={{ marginBottom: '3rem' }}>
          <SlideInLeft>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              PUNE WORKSHOP WORKFORCE
            </span>
          </SlideInLeft>
          <SlideInRight>
            <h2 style={{ fontSize: '2.35rem', fontWeight: 700, color: '#0f172a', lineHeight: '1.25', margin: 0, letterSpacing: '-0.02em', borderBottom: 'none', paddingBottom: 0 }}>
              Certified master machinists, cleanroom assemblers, and{' '}
              <span style={{ color: '#1d4ed8', fontWeight: 700 }}>sub-micron metrology specialists restoring your spindles.</span>
            </h2>
          </SlideInRight>
        </div>

        {/* Clean Compact 5x2 Photo Grid */}
        <div style={{ maxWidth: '980px', margin: '0 auto' }}>
          <div className="team-photo-grid">
            {teamPhotos.map((member, idx) => (
              <ScaleUp key={member.id} delay={idx * 0.03}>
                <motion.div
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  style={{
                    borderRadius: '14px',
                    overflow: 'hidden',
                    background: '#e2e8f0',
                    boxShadow: '0 3px 12px rgba(15,23,42,0.06)',
                    border: '1px solid #cbd5e1',
                    aspectRatio: '1 / 1',
                    position: 'relative',
                    cursor: 'pointer'
                  }}
                >
                  <img
                    src={member.img}
                    alt={member.alt}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: member.pos || 'center center',
                      display: 'block'
                    }}
                  />
                </motion.div>
              </ScaleUp>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
