import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import {
  GPSPL_COMPANY,
  GPSPL_TEAM,
  resolveMemberFromSearch,
} from '../data/gpsplTeam';

export default function CardScanPage({ onNavigate }) {
  const location = useLocation();

  const activeMember = useMemo(
    () => resolveMemberFromSearch(location.search),
    [location.search]
  );

  const member = activeMember || GPSPL_TEAM[0];
  const emailAddress = member.email || 'sales@gpsspindles.com';
  const waGreeting = encodeURIComponent(
    `Hello ${member.name}, I scanned your GPSPL visiting card and would like to connect.`
  );

  const links = [
    {
      id: 'call',
      label: 'Call',
      href: `tel:${member.rawPhone}`,
      iconBg: '#eff6ff',
      iconColor: '#0165e7',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp Message',
      href: `https://wa.me/${member.waPhone}?text=${waGreeting}`,
      external: true,
      iconBg: '#f0fdf4',
      iconColor: '#16a34a',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      ),
    },
    {
      id: 'mail',
      label: 'Send Mail',
      href: `mailto:${emailAddress}`,
      iconBg: '#eff6ff',
      iconColor: '#0165e7',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
    {
      id: 'website',
      label: 'Visit Website',
      href: '/',
      isWebsiteNav: true,
      iconBg: '#f1f5f9',
      iconColor: '#0f172a',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
  ];

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: 'radial-gradient(circle at 50% 0%, #eff6ff 0%, #f8fafc 52%, #f1f5f9 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2.25rem 1.25rem',
        fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <style>{`
        .gpspl-lt-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 0.85rem 1.05rem;
          text-decoration: none;
          color: #0f172a;
          box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
          transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        .gpspl-lt-btn:hover {
          transform: translateY(-2px);
          border-color: #0165e7;
          box-shadow: 0 10px 24px -6px rgba(1, 101, 231, 0.16);
        }
        .gpspl-lt-btn:active {
          transform: scale(0.985);
        }
      `}</style>

      <div style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        {/* Official GPSPL Logo Badge */}
        <div
          style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '20px',
            padding: '1.15rem 1.35rem',
            marginBottom: '1.35rem',
            boxShadow: '0 8px 24px -8px rgba(15, 23, 42, 0.06)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <img
            src="/images/gpspl-logo-back.png"
            alt="GPSPL — General Precision Spindles Pvt. Ltd."
            style={{ maxWidth: '245px', width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }}
          />
        </div>

        {/* Person Name & Role */}
        <h1
          style={{
            fontSize: '1.5rem',
            fontWeight: 800,
            color: '#0165e7',
            margin: '0 0 0.3rem 0',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}
        >
          {member.name}
        </h1>
        {member.role && (
          <p
            style={{
              fontSize: '0.92rem',
              fontWeight: 600,
              color: '#475569',
              margin: '0 0 1.75rem 0',
            }}
          >
            {member.role}
          </p>
        )}

        {/* 4 Clean Linktree Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {links.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="gpspl-lt-btn"
              onClick={(e) => {
                if (item.isWebsiteNav && onNavigate) {
                  e.preventDefault();
                  onNavigate('home');
                }
              }}
            >
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: item.iconBg,
                  color: item.iconColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </span>

              <span
                style={{
                  fontSize: '0.98rem',
                  fontWeight: 700,
                  color: '#0f172a',
                  letterSpacing: '-0.01em',
                }}
              >
                {item.label}
              </span>

              <span
                aria-hidden="true"
                style={{
                  width: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  color: '#94a3b8',
                  flexShrink: 0,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </span>
            </a>
          ))}
        </div>

        {/* Minimal Footer */}
        <p
          style={{
            marginTop: '2rem',
            marginBottom: 0,
            fontSize: '0.76rem',
            fontWeight: 600,
            color: '#94a3b8',
            letterSpacing: '0.02em',
          }}
        >
          {GPSPL_COMPANY.displayName}
        </p>
      </div>
    </div>
  );
}
