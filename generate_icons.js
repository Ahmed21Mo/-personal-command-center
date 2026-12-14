const fs = require('fs');

function createIcon(size) {
    return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${size} ${size}' width='${size}' height='${size}'>
  <defs>
    <linearGradient id='bgGrad' x1='0%' y1='0%' x2='100%' y2='100%'>
      <stop offset='0%' stop-color='#0f172a' />
      <stop offset='50%' stop-color='#059669' />
      <stop offset='100%' stop-color='#064e3b' />
    </linearGradient>
    <linearGradient id='shieldGrad' x1='0%' y1='0%' x2='0%' y2='100%'>
      <stop offset='0%' stop-color='#10b981' stop-opacity='0.35' />
      <stop offset='100%' stop-color='#047857' stop-opacity='0.65' />
    </linearGradient>
    <filter id='shadow' x='-20%' y='-20%' width='140%' height='140%'>
      <feDropShadow dx='0' dy='${size * 0.02}' stdDeviation='${size * 0.03}' flood-color='#000000' flood-opacity='0.4'/>
    </filter>
  </defs>

  <rect width='${size}' height='${size}' rx='${size * 0.22}' fill='url(#bgGrad)' />

  <path d='M0 ${size*0.25} H${size} M0 ${size*0.5} H${size} M0 ${size*0.75} H${size} M${size*0.25} 0 V${size} M${size*0.5} 0 V${size} M${size*0.75} 0 V${size}' stroke='#ffffff' stroke-opacity='0.05' stroke-width='2' />

  <g filter='url(#shadow)'>
    <path d='M ${size*0.5} ${size*0.12} L ${size*0.82} ${size*0.25} V ${size*0.52} C ${size*0.82} ${size*0.72} ${size*0.65} ${size*0.86} ${size*0.5} ${size*0.92} C ${size*0.35} ${size*0.86} ${size*0.18} ${size*0.72} ${size*0.18} ${size*0.52} V ${size*0.25} Z' fill='url(#shieldGrad)' stroke='#34d399' stroke-width='${size * 0.028}' stroke-linejoin='round' />
  </g>

  <text x='${size*0.5}' y='${size*0.59}' font-family='Courier New, monospace' font-size='${size*0.28}' font-weight='900' fill='#ffffff' text-anchor='middle'>&lt;/&gt;</text>

  <circle cx='${size*0.5}' cy='${size*0.30}' r='${size*0.075}' fill='#fbbf24' />
  <text x='${size*0.5}' y='${size*0.335}' font-family='sans-serif' font-size='${size*0.09}' font-weight='bold' fill='#78350f' text-anchor='middle'>★</text>
</svg>`;
}

fs.writeFileSync('icon-192.svg', createIcon(192));
fs.writeFileSync('icon-512.svg', createIcon(512));
console.log('SVG icons generated successfully');
