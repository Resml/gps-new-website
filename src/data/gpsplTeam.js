/**
 * Official GPSPL Company & Team Directory
 * Synchronized with codecrfat solutions/assets/clients/gpspl/gpspl-team.js
 * and GPSPL-All-6-Team-Visiting-Cards-3.pdf
 */

export const GPSPL_COMPANY = {
  shortName: 'GPSPL',
  legalName: 'GENERAL PRECISION SPINDLES PRIVATE LIMITED',
  displayName: 'General Precision Spindles Pvt. Ltd.',
  tagline: 'Experience the Fastest Spindle Repair in India',
  gst: 'GST No.: 27AANCG5651R1ZP',
  gstNumber: '27AANCG5651R1ZP',
  website: 'www.gpsspindles.com',
  websiteUrl: 'https://www.gpsspindles.com',
  address:
    '15/A/2, Shop No. 3, GKD Industrial Estate, Nanded Phata, Sinhagad Road, Pune – 411041, Maharashtra, India.',
  addressLines: [
    '15/A/2, Shop No. 3, GKD Industrial Estate,',
    'Nanded Phata, Sinhagad Road, Pune – 411041, Maharashtra, India.',
  ],
  mapsUrl:
    'https://maps.google.com/?q=15/A/2,+GKD+Industrial+Estate,+Nanded+Phata,+Sinhagad+Road,+Pune+411041',
  cardBaseUrl: 'https://www.gpsspindles.com/card/',
};

export const GPSPL_TEAM = [
  {
    slug: 'sachin',
    name: 'Sachin Kuchekar',
    role: 'Managing Director',
    desk: 'Reconditioning & 24×7 Emergency Breakdown Desk',
    phone: '+91 97640 32929',
    rawPhone: '+919764032929',
    waPhone: '919764032929',
    email: 'sachinkuchekar@gpsspindles.com',
    photo: '/images/sachin.png',
    qrImg: '/images/qr/sachin.png',
  },
  {
    slug: 'anil-vakude',
    name: 'Anil Vakude',
    role: 'Managing Director',
    desk: 'Manufacturing & Custom Spindle Engineering Desk',
    phone: '+91 97642 52188',
    rawPhone: '+919764252188',
    waPhone: '919764252188',
    email: 'anilvakude@gpsspindles.com',
    photo: '/images/anil.png',
    qrImg: '/images/qr/anil-vakude.png',
  },
  {
    slug: 'mandar',
    name: 'Mandar Pandhare',
    role: 'Director - Sales & Marketing',
    desk: 'Corporate Accounts & OEM Partnerships',
    phone: '+91 88055 96596',
    rawPhone: '+918805596596',
    waPhone: '918805596596',
    email: 'mandar.p@gpsspindles.com',
    photo: null,
    qrImg: '/images/qr/mandar.png',
  },
  {
    slug: 'anil-pawar',
    name: 'Anil Pawar',
    role: 'Sales & Marketing Engineer',
    desk: 'Technical Inquiries & Field Sales',
    phone: '+91 86696 96520',
    rawPhone: '+918669696520',
    waPhone: '918669696520',
    email: 'marketing@gpsspindles.com',
    photo: null,
    qrImg: '/images/qr/anil-pawar.png',
  },
  {
    slug: 'nawab',
    name: 'Nawab Sayyad',
    role: 'Process Engineer',
    desk: 'Spindle Rebuild SOP & Sales Coordination',
    phone: '+91 97666 06797',
    rawPhone: '+919766606797',
    waPhone: '919766606797',
    email: 'sales@gpsspindles.com',
    photo: null,
    qrImg: '/images/qr/nawab.png',
  },
  {
    slug: 'shailesh',
    name: 'Shailesh Bapardekar',
    role: 'Assembly Supervisor',
    desk: 'ISO Class 7 Cleanroom Assembly & Bearing Preload',
    phone: '+91 72768 19767',
    rawPhone: '+917276819767',
    waPhone: '917276819767',
    email: 'sales@gpsspindles.com',
    photo: null,
    qrImg: '/images/qr/shailesh.png',
  },
];

export function normalizeDigits(phoneStr) {
  const digits = String(phoneStr || '').replace(/[^\d]/g, '');
  if (!digits) return '';
  return digits.startsWith('91') && digits.length >= 12 ? digits : `91${digits.slice(-10)}`;
}

export function resolveMemberFromSearch(searchStr) {
  const params = new URLSearchParams(searchStr || '');
  const slugParam = (params.get('m') || '').trim().toLowerCase();

  // Handle legacy aliases gracefully (e.g. member-1..member-6 or first name)
  let baseMember =
    GPSPL_TEAM.find((t) => t.slug === slugParam) ||
    (slugParam === 'anil' ? GPSPL_TEAM[1] : null);

  if (!baseMember && slugParam.startsWith('member-')) {
    const idx = parseInt(slugParam.replace('member-', ''), 10) - 1;
    if (idx >= 0 && idx < GPSPL_TEAM.length) {
      baseMember = GPSPL_TEAM[idx];
    }
  }

  const hasCustomParams = params.has('n') || params.has('p') || params.has('e') || params.has('r');
  if (!baseMember && !hasCustomParams) {
    return null; // No specific member requested -> show company + all 6 team cards hub
  }

  const fallback = baseMember || GPSPL_TEAM[0];
  const name = params.has('n') ? params.get('n').trim() : fallback.name;
  const role = params.has('r') ? params.get('r').trim() : fallback.role;
  const phone = params.has('p') ? params.get('p').trim() : fallback.phone;
  const email = params.has('e') ? params.get('e').trim() : fallback.email;
  const waPhone = normalizeDigits(phone) || fallback.waPhone;
  const rawPhone = waPhone ? `+${waPhone}` : fallback.rawPhone;

  return {
    ...fallback,
    name: name || fallback.name,
    role,
    phone: phone || fallback.phone,
    rawPhone,
    waPhone,
    email,
  };
}

export function buildVCardContent(member) {
  const m = member || GPSPL_TEAM[0];
  const parts = String(m.name || '').trim().split(/\s+/);
  const first = parts[0] || '';
  const last = parts.slice(1).join(' ');
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${last};${first};;;`,
    `FN:${m.name}`,
    `ORG:${GPSPL_COMPANY.displayName} (${GPSPL_COMPANY.shortName})`,
  ];
  if (m.role) lines.push(`TITLE:${m.role}`);
  if (m.rawPhone) lines.push(`TEL;TYPE=CELL,VOICE:${m.rawPhone}`);
  if (m.email) lines.push(`EMAIL;TYPE=WORK,INTERNET:${m.email}`);
  lines.push(`URL:${GPSPL_COMPANY.websiteUrl}`);
  lines.push(
    'ADR;TYPE=WORK:;;15/A/2 Shop No. 3 GKD Industrial Estate, Nanded Phata, Sinhagad Road;Pune;Maharashtra;411041;India'
  );
  lines.push(`NOTE:${GPSPL_COMPANY.tagline} | ${GPSPL_COMPANY.gst}`);
  lines.push('END:VCARD');
  return lines.join('\r\n');
}
