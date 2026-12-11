const fs = require('fs');
const path = require('path');

const partnersDir = path.join(__dirname, '..', 'public', 'images', 'partners');
fs.mkdirSync(partnersDir, { recursive: true });

const logos = {
  // Row 1: Solar, Security, Power & Networking Global Partners
  'huawei.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
    <g transform="translate(14, 8)">
      <path d="M24 38 C24 22, 18 10, 18 10 C18 10, 12 22, 12 38 Z" fill="#CF0A2C"/>
      <path d="M25 38 C32 24, 30 12, 30 12 C30 12, 22 18, 19 34 Z" fill="#CF0A2C" opacity="0.9"/>
      <path d="M11 38 C4 24, 6 12, 6 12 C6 12, 14 18, 17 34 Z" fill="#CF0A2C" opacity="0.9"/>
      <path d="M26 39 C37 32, 38 20, 38 20 C38 20, 27 22, 21 35 Z" fill="#CF0A2C" opacity="0.8"/>
      <path d="M10 39 C-1 32, -2 20, -2 20 C-2 20, 9 22, 15 35 Z" fill="#CF0A2C" opacity="0.8"/>
    </g>
    <text x="64" y="42" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="25" fill="#CF0A2C" letter-spacing="3">HUAWEI</text>
  </svg>`,

  'goodwe.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
    <circle cx="32" cy="32" r="18" fill="#D9232A"/>
    <path d="M24 32 L30 38 L41 25" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="60" y="41" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="26" fill="#D9232A" letter-spacing="1.5">GOODWE</text>
  </svg>`,

  'jinkosolar.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
    <g transform="translate(14, 14)">
      <path d="M4 30 C4 14, 18 4, 28 4 C28 18, 18 30, 4 30 Z" fill="#16A34A"/>
      <circle cx="22" cy="10" r="4" fill="#EF4444"/>
    </g>
    <text x="52" y="41" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="24" fill="#0F172A" letter-spacing="0.5">Jinko<tspan fill="#16A34A">Solar</tspan></text>
  </svg>`,

  'saj.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 64" fill="none">
    <rect x="16" y="14" width="36" height="36" rx="10" fill="#0284C7"/>
    <path d="M26 24 L42 40 M26 40 L42 24" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
    <text x="64" y="42" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="28" fill="#0284C7" letter-spacing="3">SAJ</text>
  </svg>`,

  'hikvision.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
    <rect x="12" y="18" width="8" height="28" rx="2" fill="#D9241B"/>
    <text x="28" y="42" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="27" fill="#D9241B" letter-spacing="1">HIK<tspan fill="#1E293B">VISION</tspan></text>
  </svg>`,

  'dahua.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
    <circle cx="30" cy="30" r="14" stroke="#E30613" stroke-width="4.5" fill="none"/>
    <circle cx="30" cy="30" r="5" fill="#E30613"/>
    <text x="54" y="37" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="27" fill="#E30613" letter-spacing="1">DAHUA</text>
    <text x="56" y="51" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="10" fill="#475569" letter-spacing="3">TECHNOLOGY</text>
  </svg>`,

  'tplink.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 64" fill="none">
    <g transform="translate(14, 16)">
      <circle cx="16" cy="16" r="13" stroke="#00B4C5" stroke-width="4.5" fill="none" stroke-dasharray="22 10"/>
      <circle cx="16" cy="16" r="5.5" fill="#00B4C5"/>
    </g>
    <text x="56" y="41" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="26" fill="#0F172A" letter-spacing="0.5">tp-link</text>
  </svg>`,

  'knox.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 64" fill="none">
    <rect x="14" y="14" width="36" height="36" rx="9" fill="#F59E0B"/>
    <path d="M24 23 L40 41 M40 23 L24 41" stroke="#0F172A" stroke-width="4" stroke-linecap="round"/>
    <text x="60" y="42" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="27" fill="#0F172A" letter-spacing="2.5">KNOX</text>
  </svg>`,

  // Row 2: Global Electronics, HVAC & Home Appliance Brands
  'samsung.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
    <ellipse cx="120" cy="32" rx="104" ry="22" fill="#1428A0"/>
    <text x="120" y="40" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="24" fill="#FFFFFF" letter-spacing="4">SAMSUNG</text>
  </svg>`,

  'lg.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 64" fill="none">
    <circle cx="38" cy="32" r="22" fill="#A50034"/>
    <path d="M31 20 v22 h14" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="32" cy="28" r="3" fill="#FFFFFF"/>
    <text x="74" y="43" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="32" fill="#A50034" letter-spacing="2">LG</text>
  </svg>`,

  'panasonic.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
    <text x="120" y="41" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="27" fill="#004098" letter-spacing="1.5">Panasonic</text>
  </svg>`,

  'daikin.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 64" fill="none">
    <polygon points="18,44 34,18 46,44" fill="#0097E0"/>
    <text x="56" y="42" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="27" fill="#0072BC" letter-spacing="2">DAIKIN</text>
  </svg>`,

  'mitsubishi.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 64" fill="none">
    <g transform="translate(14, 12)">
      <polygon points="18,4 25,16 18,28 11,16" fill="#E60012"/>
      <polygon points="18,28 32,28 38,38 24,38" fill="#E60012"/>
      <polygon points="18,28 4,28 -2,38 12,38" fill="#E60012"/>
    </g>
    <text x="60" y="34" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="20" fill="#0F172A" letter-spacing="1">MITSUBISHI</text>
    <text x="60" y="50" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="13" fill="#E60012" letter-spacing="3">ELECTRIC</text>
  </svg>`,

  'haier.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 64" fill="none">
    <text x="100" y="43" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="32" fill="#005BAA" letter-spacing="1.5">Haier</text>
  </svg>`,

  'gree.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 64" fill="none">
    <rect x="18" y="12" width="164" height="40" rx="8" fill="#004B93"/>
    <text x="100" y="41" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="28" fill="#FFFFFF" letter-spacing="3">GREE</text>
  </svg>`,

  'kenwood.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
    <text x="120" y="42" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="27" fill="#0F172A" letter-spacing="2">KENWOOD</text>
    <rect x="38" y="48" width="164" height="4" rx="2" fill="#E11D48"/>
  </svg>`,

  'dawlance.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
    <rect x="12" y="16" width="12" height="32" rx="3" fill="#E11D48"/>
    <text x="34" y="42" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="27" fill="#0F172A" letter-spacing="1">Dawlance</text>
  </svg>`,

  'pel.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 64" fill="none">
    <rect x="24" y="12" width="132" height="40" rx="8" fill="#0369A1"/>
    <text x="90" y="42" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="30" fill="#FFFFFF" letter-spacing="4">PEL</text>
  </svg>`,
};

for (const [file, content] of Object.entries(logos)) {
  fs.writeFileSync(path.join(partnersDir, file), content.trim());
}

console.log(`Generated ${Object.keys(logos).length} international partner/brand SVG logos.`);
