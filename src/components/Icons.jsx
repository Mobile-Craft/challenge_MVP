const stroke = {
  fill: 'none',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export const IconBack = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" {...stroke} strokeWidth="1.9" stroke="#fff">
    <path d="M12.5 4 6.5 10l6 6" />
  </svg>
);

export const IconCheck = ({ color = '#0E7C9B' }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" {...stroke} strokeWidth="1.8" stroke={color} style={{ flex: 'none', marginTop: 1 }}>
    <circle cx="10" cy="10" r="7.5" />
    <path d="M6.8 10.2l2.2 2.2 4.2-4.6" />
  </svg>
);

export const IconAtm = ({ size = 26, color = '#0E7C9B' }) => (
  <svg width={size} height={size} viewBox="0 0 26 26" {...stroke} stroke={color}>
    <rect x="2.5" y="6" width="21" height="14" rx="2.5" />
    <circle cx="13" cy="13" r="3" />
    <path d="M6 13h.01M20 13h.01" />
  </svg>
);

export const IconShield = ({ size = 26, color = '#F07E13' }) => (
  <svg width={size} height={size} viewBox="0 0 26 26" {...stroke} stroke={color}>
    <path d="M13 2.8 21.5 6v6.4c0 5-3.6 8.9-8.5 10.8C8.1 21.3 4.5 17.4 4.5 12.4V6L13 2.8Z" />
    <path d="M9.8 13.2 12 15.4l4.4-4.8" />
  </svg>
);

export const IconList = ({ size = 26, color = '#1B3A6B' }) => (
  <svg width={size} height={size} viewBox="0 0 26 26" {...stroke} stroke={color}>
    <rect x="4.5" y="3.5" width="17" height="19" rx="2.5" />
    <path d="M8.5 9h9M8.5 13h9M8.5 17h5.5" />
  </svg>
);

export const IconDoc = ({ color = '#0E7C9B' }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" {...stroke} stroke={color} style={{ flex: 'none' }}>
    <path d="M13 2.5H6a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 6 19.5h10a1.5 1.5 0 0 0 1.5-1.5V7L13 2.5Z" />
    <path d="M12.8 2.7V7h4.5" />
  </svg>
);

export const IconCard = ({ color = '#0E7C9B' }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" {...stroke} stroke={color} style={{ flex: 'none' }}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" />
    <path d="M2.5 10h19" />
  </svg>
);

export const IconTransfer = ({ color = '#0B2A66', w = 30, h = 24 }) => (
  <svg width={w} height={h} viewBox="0 0 30 24" {...stroke} stroke={color}>
    <path d="M5 8.5h20l-4-4" />
    <path d="M25 15.5H5l4 4" />
  </svg>
);

export const IconTransferSm = ({ color = '#F07E13' }) => (
  <svg width="26" height="26" viewBox="0 0 26 26" {...stroke} stroke={color}>
    <path d="M4 9.5h18l-4-4" />
    <path d="M22 16.5H4l4 4" />
  </svg>
);

export const IconPay = ({ color = '#0B2A66' }) => (
  <svg width="30" height="24" viewBox="0 0 30 24" {...stroke} stroke={color}>
    <rect x="7" y="4.5" width="16" height="15" rx="2" />
    <path d="M15 7.5v9" />
    <path d="M17.2 9.6c0-.9-1-1.4-2.2-1.4s-2.2.5-2.2 1.3c0 2 4.4.9 4.4 2.9 0 .9-1 1.4-2.2 1.4s-2.2-.5-2.2-1.4" />
  </svg>
);

export const IconWithdraw = ({ color = '#0B2A66' }) => (
  <svg width="30" height="24" viewBox="0 0 30 24" {...stroke} stroke={color}>
    <circle cx="15" cy="12" r="8.5" />
    <path d="M12.5 8.5l3.5 3.5-3.5 3.5M16.5 8.5l3.5 3.5-3.5 3.5" />
  </svg>
);

export const IconProducts = ({ color = '#0B2A66' }) => (
  <svg width="30" height="24" viewBox="0 0 30 24" {...stroke} stroke={color}>
    <path d="M15 3v7M11.5 6.5h7" />
    <path d="M6 16c2.5 0 4-1.5 6.5-1.5H16c1 0 1.6.6 1.6 1.3 0 .7-.6 1.2-1.6 1.2h-2.6" />
    <path d="M17.5 16.8 23 14.6c.9-.3 1.7.2 1.9.9.2.7-.2 1.4-1 1.8l-6.4 3c-1.2.6-2 .7-3.3.7H6" />
  </svg>
);
