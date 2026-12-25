import React, { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  GPSPL_COMPANY,
  GPSPL_TEAM,
  resolveMemberFromSearch,
  buildVCardContent,
} from '../data/gpsplTeam';

export default function CardScanPage({ onNavigate }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [copiedLabel, setCopiedLabel] = useState('');
  const [showQrModal, setShowQrModal] = useState(false);

  const activeMember = useMemo(
    () => resolveMemberFromSearch(location.search),
    [location.search]
  );

  // Default featured contact when visiting /card/ without ?m=... is Sachin & full 6-team directory
  const primary = activeMember || GPSPL_TEAM[0];

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(''), 2500);
  };

  const handleDownloadVCard = (member) => {
    const vcf = buildVCardContent(member);
    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = member.name.replace(/[^a-zA-Z0-9]+/g, '-');
    a.href = url;
    a.download = `${safeName}-GPSPL.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleShareCard = async (member) => {
    const shareUrl = `${GPSPL_COMPANY.cardBaseUrl}?m=${encodeURIComponent(member.slug)}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${member.name} — ${GPSPL_COMPANY.displayName}`,
          text: `${member.name} (${member.role || 'GPSPL'}) • ${member.phone}`,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share unavailable
      }
    }
    handleCopy(shareUrl, 'Card Link');
  };

  const switchMember = (slug) => {
    navigate(`/card/?m=${encodeURIComponent(slug)}`);
  };

  const waGreeting = encodeURIComponent(
    `Hello ${primary.name}, I scanned your GPSPL visiting card and would like to inquire about spindle services.`
  );

  return (
    <div
      className="page-fade-enter-active"
      style={{
        background: 'linear-gradient(180deg, #f1f5f9 0%, #ffffff 55%, #f8fafc 100%)',
        minHeight: '100vh',
        padding: '2rem 1rem 4rem 1rem',
      }}
    >
      {/* Floating Copy Toast */}
      {copiedLabel && (
        <div
          style={{
            position: 'fixed',
            bottom: '28px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#0f172a',
            color: '#ffffff',
            padding: '0.65rem 1.35rem',
            borderRadius: '999px',
            fontSize: '0.85rem',
            fontWeight: 700,
            boxShadow: '0 12px 28px rgba(15,23,42,0.28)',
            zIndex: 9999,
          }}
        >
          ✓ {copiedLabel} copied
        </div>
      )}

      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        {/* ══ 1. OFFICIAL BRAND HEADER BANNER ══ */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: '22px',
            border: '1px solid #e2e8f0',
            padding: '1.5rem 1.5rem 1.35rem',
            boxShadow: '0 16px 40px -12px rgba(15, 23, 42, 0.08)',
            marginBottom: '1.25rem',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#eff6ff',
              color: '#0165e7',
              border: '1px solid #bfdbfe',
              borderRadius: '999px',
              padding: '4px 12px',
              fontSize: '0.72rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#16a34a',
                display: 'inline-block',
              }}
            />
            Verified GPSPL Digital Visiting Card
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.65rem' }}>
            <img
              src="/images/gpspl-logo-back.png"
              alt="GPSPL — General Precision Spindles Pvt. Ltd."
              style={{ maxWidth: '330px', width: '88%', height: 'auto', objectFit: 'contain' }}
            />
          </div>

          <p
            style={{
              margin: 0,
              fontSize: '0.84rem',
              fontWeight: 600,
              color: '#475569',
              letterSpacing: '0.01em',
            }}
          >
            {GPSPL_COMPANY.tagline}
          </p>
        </div>

        {/* ══ 2. VISITING-CARD-THEMED EXECUTIVE CONTACT CARD ══ */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            border: '2px solid #0165e7',
            padding: '1.85rem 1.65rem',
            boxShadow: '0 22px 50px -12px rgba(1, 101, 231, 0.14)',
            marginBottom: '1.25rem',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Top Person Identity Row matching the physical visiting card */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '1.35rem',
              paddingBottom: '1.25rem',
              borderBottom: '1px solid #e2e8f0',
            }}
          >
            <div style={{ flex: 1, minWidth: '210px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
                <h1
                  style={{
                    fontSize: 'clamp(1.55rem, 5vw, 2rem)',
                    fontWeight: 800,
                    color: '#0165e7',
                    margin: 0,
                    lineHeight: 1.15,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {primary.name}
                </h1>
                {primary.role && (
                  <>
                    <span style={{ color: '#94a3b8', fontWeight: 400, fontSize: '1.25rem' }}>|</span>
                    <span
                      style={{
                        fontSize: '1.02rem',
                        fontWeight: 700,
                        color: '#111827',
                      }}
                    >
                      {primary.role}
                    </span>
                  </>
                )}
              </div>
              {primary.desk && (
                <p
                  style={{
                    margin: '6px 0 0 0',
                    fontSize: '0.84rem',
                    color: '#475569',
                    fontWeight: 600,
                  }}
                >
                  {primary.desk}
                </p>
              )}
            </div>

            {primary.photo ? (
              <img
                src={primary.photo}
                alt={primary.name}
                style={{
                  width: '68px',
                  height: '68px',
                  borderRadius: '16px',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  border: '2px solid #dbeafe',
                  flexShrink: 0,
                }}
              />
            ) : (
              <div
                style={{
                  width: '62px',
                  height: '62px',
                  borderRadius: '16px',
                  background: '#f8fafc',
                  border: '1px solid #dbeafe',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '6px',
                  flexShrink: 0,
                }}
              >
                <img
                  src="/images/gpspl-spindle.png"
                  alt="GPSPL Spindle"
                  style={{ height: '100%', width: 'auto', objectFit: 'contain' }}
                />
              </div>
            )}
          </div>

          {/* Primary Instant Action Grid (Call / WhatsApp / Save Contact / Email) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '0.75rem',
              marginBottom: '1.35rem',
            }}
          >
            {/* 1. Direct Call */}
            <a
              href={`tel:${primary.rawPhone}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: '#0165e7',
                color: '#ffffff',
                textDecoration: 'none',
                padding: '0.9rem 1rem',
                borderRadius: '14px',
                fontWeight: 800,
                fontSize: '0.92rem',
                boxShadow: '0 8px 20px -4px rgba(1, 101, 231, 0.38)',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call Direct
            </a>

            {/* 2. WhatsApp */}
            <a
              href={`https://wa.me/${primary.waPhone}?text=${waGreeting}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: '#16a34a',
                color: '#ffffff',
                textDecoration: 'none',
                padding: '0.9rem 1rem',
                borderRadius: '14px',
                fontWeight: 800,
                fontSize: '0.92rem',
                boxShadow: '0 8px 20px -4px rgba(22, 163, 74, 0.35)',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
              </svg>
              WhatsApp
            </a>

            {/* 3. Save Contact (.vcf) */}
            <button
              type="button"
              onClick={() => handleDownloadVCard(primary)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: '#0f172a',
                color: '#ffffff',
                border: 'none',
                padding: '0.9rem 1rem',
                borderRadius: '14px',
                fontWeight: 800,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
              Save Contact
            </button>

            {/* 4. Send Email (or Request Quote if member has no email) */}
            {primary.email ? (
              <a
                href={`mailto:${primary.email}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: '#f8fafc',
                  color: '#0f172a',
                  border: '1.5px solid #cbd5e1',
                  textDecoration: 'none',
                  padding: '0.9rem 1rem',
                  borderRadius: '14px',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#0165e7" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Send Email
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('contact')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: '#f8fafc',
                  color: '#0f172a',
                  border: '1.5px solid #cbd5e1',
                  padding: '0.9rem 1rem',
                  borderRadius: '14px',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                }}
              >
                Request Quote &rarr;
              </button>
            )}
          </div>

          {/* Contact Lines + QR Mini Preview matching Visiting Card Layout */}
          <div
            style={{
              background: '#f8fafc',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              padding: '1.15rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.92rem' }}>
              <div style={{ fontWeight: 800, color: '#111827' }}>
                <a href={`tel:${primary.rawPhone}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                  {primary.phone}
                </a>
              </div>
              {primary.email && (
                <div style={{ fontWeight: 700, color: '#1e293b', wordBreak: 'break-all' }}>
                  <a href={`mailto:${primary.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                    {primary.email}
                  </a>
                </div>
              )}
              <div
                onClick={() => handleCopy(GPSPL_COMPANY.gstNumber, 'GSTIN')}
                style={{ fontWeight: 700, color: '#334155', fontSize: '0.84rem', cursor: 'pointer' }}
                title="Click to copy GSTIN"
              >
                {GPSPL_COMPANY.gst}{' '}
                <span style={{ color: '#0165e7', fontSize: '0.75rem', fontWeight: 800 }}>[Copy]</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowQrModal(!showQrModal)}
              title="Tap to enlarge QR Scanner"
              style={{
                background: '#ffffff',
                border: '1px solid #dbeafe',
                borderRadius: '12px',
                padding: '6px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '3px',
              }}
            >
              <img
                src={primary.qrImg || '/images/gpspl-website-qr.png'}
                alt={`${primary.name} QR Scanner`}
                style={{ width: '74px', height: '74px', objectFit: 'contain', display: 'block' }}
              />
              <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#0165e7' }}>
                {showQrModal ? 'HIDE QR' : 'SHOW QR'}
              </span>
            </button>
          </div>

          {/* Expandable Full-Size Scannable QR Drawer */}
          {showQrModal && (
            <div
              style={{
                background: '#ffffff',
                border: '1.5px dashed #93c5fd',
                borderRadius: '16px',
                padding: '1.25rem',
                textAlign: 'center',
                marginBottom: '1.25rem',
              }}
            >
              <img
                src={primary.qrImg || '/images/gpspl-website-qr.png'}
                alt={`${primary.name} Full QR Code`}
                style={{ width: '220px', height: '220px', objectFit: 'contain', margin: '0 auto 0.65rem', display: 'block' }}
              />
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
                Scan to open {primary.name}&apos;s GPSPL Card
              </div>
              <button
                type="button"
                onClick={() => handleShareCard(primary)}
                style={{
                  background: '#eff6ff',
                  color: '#0165e7',
                  border: '1px solid #bfdbfe',
                  borderRadius: '999px',
                  padding: '6px 16px',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                Share / Copy Digital Card Link
              </button>
            </div>
          )}

          {/* Company Legal Title + Workshop Address + Maps & Website CTAs */}
          <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.15rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap',
                marginBottom: '6px',
              }}
            >
              <img
                src="/images/gpspl-wordmark.png"
                alt="GPSPL"
                style={{ height: '17px', width: 'auto', objectFit: 'contain' }}
              />
              <span style={{ color: '#0165e7', fontWeight: 800 }}>|</span>
              <strong
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  color: '#0165e7',
                  letterSpacing: '0.02em',
                }}
              >
                {GPSPL_COMPANY.legalName}
              </strong>
            </div>

            <p style={{ fontSize: '0.84rem', color: '#334155', fontWeight: 600, lineHeight: 1.55, margin: '0 0 1rem 0' }}>
              {GPSPL_COMPANY.address}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.65rem' }}>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('home')}
                style={{
                  background: '#eff6ff',
                  color: '#0165e7',
                  border: '1px solid #bfdbfe',
                  borderRadius: '12px',
                  padding: '0.75rem 1rem',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                }}
              >
                Explore Full Website &rarr;
              </button>

              <a
                href={GPSPL_COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: '#f8fafc',
                  color: '#0f172a',
                  border: '1px solid #cbd5e1',
                  borderRadius: '12px',
                  padding: '0.75rem 1rem',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  textDecoration: 'none',
                  textAlign: 'center',
                }}
              >
                Pune Workshop Map ↗
              </a>
            </div>
          </div>
        </div>

        {/* ══ 3. ALL 6 GPSPL TEAM DESKS SWITCHER ══ */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: '20px',
            border: '1px solid #e2e8f0',
            padding: '1.35rem 1.4rem',
            boxShadow: '0 8px 24px rgba(15, 23, 42, 0.04)',
          }}
        >
          <div
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              color: '#0165e7',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '0.85rem',
            }}
          >
            GPSPL Leadership &amp; Engineering Directory
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {GPSPL_TEAM.map((member) => {
              const isSelected = member.slug === primary.slug;
              return (
                <div
                  key={member.slug}
                  onClick={() => switchMember(member.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') switchMember(member.slug);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    padding: '0.7rem 0.9rem',
                    borderRadius: '12px',
                    background: isSelected ? '#eff6ff' : '#f8fafc',
                    border: isSelected ? '1.5px solid #0165e7' : '1px solid #e2e8f0',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 800, color: isSelected ? '#0165e7' : '#0f172a' }}>
                      {member.name}
                    </div>
                    <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#64748b' }}>
                      {member.role} • {member.phone}
                    </div>
                  </div>
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0165e7' }}>
                    {isSelected ? 'Viewing' : 'Open →'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
