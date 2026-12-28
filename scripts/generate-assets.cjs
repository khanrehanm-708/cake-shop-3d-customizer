const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, '..', 'public', 'cake-assets');

function writeSvg(subfolder, filename, content) {
  const filePath = path.join(baseDir, subfolder, filename);
  fs.writeFileSync(filePath, content.trim(), 'utf8');
  console.log(`Generated: ${subfolder}/${filename}`);
}

// 1. CAKE SHAPES
writeSvg('cake-shapes', 'round.svg', `
<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="12" stdDeviation="10" flood-opacity="0.15"/>
    </filter>
    <linearGradient id="cakeSide" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff0f3"/>
      <stop offset="50%" stop-color="#ffb7c5"/>
      <stop offset="100%" stop-color="#e68a9c"/>
    </linearGradient>
    <linearGradient id="cakeTop" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#ffe4e8"/>
    </linearGradient>
    <linearGradient id="stand" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </linearGradient>
  </defs>

  <!-- Cake Stand -->
  <ellipse cx="250" cy="420" rx="190" ry="25" fill="rgba(0,0,0,0.08)" />
  <ellipse cx="250" cy="410" rx="180" ry="20" fill="url(#stand)" stroke="#cbd5e1" stroke-width="3" />
  <path d="M 220 410 L 220 450 Q 250 460 280 450 L 280 410 Z" fill="url(#stand)" stroke="#cbd5e1" stroke-width="2"/>
  <ellipse cx="250" cy="450" rx="60" ry="12" fill="url(#stand)" stroke="#cbd5e1" stroke-width="2"/>

  <!-- Cake Body Round -->
  <g filter="url(#shadow)">
    <!-- Base Cylinder Side -->
    <path d="M 90 240 L 90 370 Q 250 430 410 370 L 410 240 Z" fill="url(#cakeSide)"/>
    <!-- Top Face -->
    <ellipse cx="250" cy="240" rx="160" ry="60" fill="url(#cakeTop)" stroke="#ffa6b9" stroke-width="3"/>
  </g>
</svg>
`);

writeSvg('cake-shapes', 'square.svg', `
<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="12" stdDeviation="10" flood-opacity="0.15"/>
    </filter>
    <linearGradient id="sqFront" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffc0cb"/>
      <stop offset="100%" stop-color="#e68a9c"/>
    </linearGradient>
    <linearGradient id="sqSide" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffb7c5"/>
      <stop offset="100%" stop-color="#c96b7d"/>
    </linearGradient>
    <linearGradient id="sqTop" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#ffd5dc"/>
    </linearGradient>
  </defs>

  <!-- Cake Stand -->
  <ellipse cx="250" cy="420" rx="190" ry="25" fill="rgba(0,0,0,0.08)"/>
  <polygon points="100,410 250,440 400,410 250,380" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>

  <!-- Square Isometric Cake Body -->
  <g filter="url(#shadow)">
    <!-- Front Left Face -->
    <polygon points="110,230 250,300 250,390 110,320" fill="url(#sqFront)"/>
    <!-- Front Right Face -->
    <polygon points="250,300 390,230 390,320 250,390" fill="url(#sqSide)"/>
    <!-- Top Face -->
    <polygon points="110,230 250,160 390,230 250,300" fill="url(#sqTop)" stroke="#ffa6b9" stroke-width="2"/>
  </g>
</svg>
`);

writeSvg('cake-shapes', 'heart.svg', `
<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="shadow">
      <feDropShadow dx="0" dy="12" stdDeviation="10" flood-opacity="0.15"/>
    </filter>
    <linearGradient id="heartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffb6c1"/>
      <stop offset="100%" stop-color="#db7093"/>
    </linearGradient>
  </defs>

  <ellipse cx="250" cy="410" rx="180" ry="25" fill="rgba(0,0,0,0.08)" />

  <g filter="url(#shadow)">
    <!-- Heart Side Extrusion -->
    <path d="M 250 380 C 120 310 100 220 180 170 C 220 145 250 180 250 180 C 250 180 280 145 320 170 C 400 220 380 310 250 380 Z" fill="#c96b7d" transform="translate(0, 30)"/>

    <!-- Heart Top Face -->
    <path d="M 250 370 C 120 300 100 200 180 150 C 220 125 250 160 250 160 C 250 160 280 125 320 150 C 400 200 380 300 250 370 Z" fill="url(#heartGrad)" stroke="#ffffff" stroke-width="4"/>
  </g>
</svg>
`);

writeSvg('cake-shapes', 'rectangle.svg', `
<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="shadow">
      <feDropShadow dx="0" dy="12" stdDeviation="10" flood-opacity="0.15"/>
    </filter>
    <linearGradient id="rectTop" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#ffccd5"/>
    </linearGradient>
  </defs>

  <polygon points="70,410 250,445 430,410 250,375" fill="rgba(0,0,0,0.08)"/>

  <g filter="url(#shadow)">
    <polygon points="80,250 250,310 250,380 80,320" fill="#e68a9c"/>
    <polygon points="250,310 420,250 420,320 250,380" fill="#c96b7d"/>
    <polygon points="80,250 250,190 420,250 250,310" fill="url(#rectTop)" stroke="#ffa6b9" stroke-width="2"/>
  </g>
</svg>
`);

// 2. CAKE BASES / TIERS
writeSvg('cake-bases', '1-tier.svg', `
<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="250" cy="400" rx="160" ry="20" fill="rgba(0,0,0,0.1)"/>
  <path d="M 110 250 L 110 370 Q 250 420 390 370 L 390 250 Z" fill="#ffb7c5"/>
  <ellipse cx="250" cy="250" rx="140" ry="50" fill="#ffffff" stroke="#ffa6b9" stroke-width="3"/>
</svg>
`);

writeSvg('cake-bases', '2-tier.svg', `
<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
  <!-- Bottom Tier -->
  <ellipse cx="250" cy="420" rx="170" ry="22" fill="rgba(0,0,0,0.1)"/>
  <path d="M 100 290 L 100 390 Q 250 440 400 390 L 400 290 Z" fill="#f4acb7"/>
  <ellipse cx="250" cy="290" rx="150" ry="50" fill="#ffe5ec"/>

  <!-- Top Tier -->
  <path d="M 150 170 L 150 270 Q 250 315 350 270 L 350 170 Z" fill="#ffcad4"/>
  <ellipse cx="250" cy="170" rx="100" ry="35" fill="#ffffff" stroke="#ffb7c5" stroke-width="3"/>
</svg>
`);

writeSvg('cake-bases', '3-tier.svg', `
<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
  <!-- Bottom Tier -->
  <path d="M 90 320 L 90 400 Q 250 445 410 400 L 410 320 Z" fill="#e8aeb7"/>
  <ellipse cx="250" cy="320" rx="160" ry="45" fill="#f4acb7"/>

  <!-- Middle Tier -->
  <path d="M 130 220 L 130 300 Q 250 340 370 300 L 370 220 Z" fill="#f4acb7"/>
  <ellipse cx="250" cy="220" rx="120" ry="35" fill="#ffcad4"/>

  <!-- Top Tier -->
  <path d="M 170 130 L 170 200 Q 250 230 330 200 L 330 130 Z" fill="#ffcad4"/>
  <ellipse cx="250" cy="130" rx="80" ry="25" fill="#ffffff" stroke="#ffb7c5" stroke-width="2"/>
</svg>
`);

// 3. FROSTING
writeSvg('frosting', 'cream-drip.svg', `
<svg viewBox="0 0 500 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M 80 30
           Q 100 120 120 30
           Q 150 150 180 30
           Q 210 90 230 30
           Q 270 160 300 30
           Q 340 110 360 30
           Q 390 140 420 30
           L 420 0 L 80 0 Z"
        fill="#ffffff" opacity="0.95" filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.1))"/>
</svg>
`);

writeSvg('frosting', 'chocolate-drip.svg', `
<svg viewBox="0 0 500 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M 80 30
           Q 110 130 130 30
           Q 160 160 190 30
           Q 230 100 250 30
           Q 280 170 310 30
           Q 350 120 370 30
           Q 400 150 420 30
           L 420 0 L 80 0 Z"
        fill="#3d2314" filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.3))"/>
</svg>
`);

// 4. CHOCOLATE DECORATIONS
writeSvg('chocolate-decorations', 'chocolate-heart-plaque.svg', `
<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="shadow">
      <feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity="0.3"/>
    </filter>
    <linearGradient id="choco" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4a2c11"/>
      <stop offset="100%" stop-color="#281506"/>
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffe066"/>
      <stop offset="100%" stop-color="#d4af37"/>
    </linearGradient>
  </defs>

  <g filter="url(#shadow)">
    <path d="M 150 260 C 50 190 20 110 90 60 C 130 30 150 70 150 70 C 150 70 170 30 210 60 C 280 110 250 190 150 260 Z" fill="url(#choco)" stroke="#5c3818" stroke-width="4"/>
    <path d="M 150 245 C 60 180 35 110 98 68 C 132 42 150 76 150 76 C 150 76 168 42 202 68 C 265 110 240 180 150 245 Z" fill="none" stroke="url(#gold)" stroke-width="2" stroke-dasharray="6,4"/>
    <text x="150" y="140" text-anchor="middle" fill="url(#gold)" font-family="'Brush Script MT', 'Playfair Display', cursive" font-size="28" font-weight="bold">Happy</text>
    <text x="150" y="175" text-anchor="middle" fill="url(#gold)" font-family="'Brush Script MT', 'Playfair Display', cursive" font-size="26" font-weight="bold">Birthday</text>
  </g>
</svg>
`);

writeSvg('chocolate-decorations', 'chocolate-balls.svg', `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="ball1" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#8d5b4c"/>
      <stop offset="40%" stop-color="#4a2c11"/>
      <stop offset="100%" stop-color="#1a0a03"/>
    </radialGradient>
    <radialGradient id="ballGold" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fff5cc"/>
      <stop offset="50%" stop-color="#d4af37"/>
      <stop offset="100%" stop-color="#8a6d14"/>
    </radialGradient>
  </defs>

  <g filter="drop-shadow(0px 8px 10px rgba(0,0,0,0.3))">
    <circle cx="70" cy="120" r="45" fill="url(#ball1)"/>
    <circle cx="140" cy="110" r="40" fill="url(#ball1)"/>
    <circle cx="100" cy="70" r="50" fill="url(#ballGold)"/>
  </g>
</svg>
`);

// 5. FRUITS
writeSvg('fruits', 'strawberry-cluster.svg', `
<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="strawGrad" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ff4d6d"/>
      <stop offset="70%" stop-color="#c9184a"/>
      <stop offset="100%" stop-color="#800f2f"/>
    </radialGradient>
    <filter id="shadow">
      <feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity="0.25"/>
    </filter>
  </defs>

  <g filter="url(#shadow)">
    <!-- Strawberry 1 Left -->
    <g transform="translate(70, 110) rotate(-20)">
      <path d="M 50 10 C 80 10 90 40 85 80 C 80 110 50 130 50 130 C 50 130 20 110 15 80 C 10 40 20 10 50 10 Z" fill="url(#strawGrad)"/>
      <!-- Seeds -->
      <circle cx="35" cy="40" r="1.5" fill="#ffea00"/>
      <circle cx="65" cy="45" r="1.5" fill="#ffea00"/>
      <circle cx="50" cy="70" r="1.5" fill="#ffea00"/>
      <circle cx="35" cy="90" r="1.5" fill="#ffea00"/>
      <!-- Leaves -->
      <path d="M 50 10 Q 30 -10 15 5 Q 35 15 50 10 Q 65 15 85 5 Q 70 -10 50 10 Z" fill="#2b9348"/>
    </g>

    <!-- Strawberry 2 Main Right -->
    <g transform="translate(140, 80) rotate(15)">
      <path d="M 60 10 C 100 10 110 50 100 100 C 90 140 60 160 60 160 C 60 160 30 140 20 100 C 10 50 20 10 60 10 Z" fill="url(#strawGrad)"/>
      <circle cx="45" cy="50" r="2" fill="#ffea00"/>
      <circle cx="75" cy="55" r="2" fill="#ffea00"/>
      <circle cx="60" cy="85" r="2" fill="#ffea00"/>
      <circle cx="40" cy="115" r="2" fill="#ffea00"/>
      <circle cx="80" cy="110" r="2" fill="#ffea00"/>
      <path d="M 60 10 Q 35 -15 15 5 Q 40 20 60 10 Q 80 20 105 5 Q 85 -15 60 10 Z" fill="#38b000"/>
    </g>
  </g>
</svg>
`);

writeSvg('fruits', 'blueberries.svg', `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="berry" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#6b7fd7"/>
      <stop offset="50%" stop-color="#3c4096"/>
      <stop offset="100%" stop-color="#19194d"/>
    </radialGradient>
  </defs>

  <g filter="drop-shadow(0px 6px 8px rgba(0,0,0,0.25))">
    <g transform="translate(40, 80)">
      <circle cx="40" cy="40" r="35" fill="url(#berry)"/>
      <polygon points="40,12 45,18 35,18" fill="#101030"/>
    </g>
    <g transform="translate(100, 70)">
      <circle cx="40" cy="40" r="38" fill="url(#berry)"/>
      <polygon points="40,10 46,17 34,17" fill="#101030"/>
    </g>
    <g transform="translate(70, 40)">
      <circle cx="35" cy="35" r="32" fill="url(#berry)"/>
      <polygon points="35,10 40,16 30,16" fill="#101030"/>
    </g>
  </g>
</svg>
`);

// 6. SPRINKLES
writeSvg('sprinkles', 'rainbow-sprinkles.svg', `
<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
  <g filter="drop-shadow(0px 2px 3px rgba(0,0,0,0.15))">
    <rect x="50" y="60" width="24" height="8" rx="4" fill="#ff4d6d" transform="rotate(25, 62, 64)"/>
    <rect x="120" y="40" width="24" height="8" rx="4" fill="#ffb703" transform="rotate(-40, 132, 44)"/>
    <rect x="190" y="80" width="24" height="8" rx="4" fill="#06d6a0" transform="rotate(15, 202, 84)"/>
    <rect x="80" y="140" width="24" height="8" rx="4" fill="#118ab2" transform="rotate(-70, 92, 144)"/>
    <rect x="160" y="150" width="24" height="8" rx="4" fill="#7209b7" transform="rotate(45, 172, 154)"/>
    <rect x="220" y="130" width="24" height="8" rx="4" fill="#ff4d6d" transform="rotate(-15, 232, 134)"/>
    <rect x="100" y="210" width="24" height="8" rx="4" fill="#ffb703" transform="rotate(80, 112, 214)"/>
    <rect x="180" y="220" width="24" height="8" rx="4" fill="#06d6a0" transform="rotate(-30, 192, 224)"/>

    <circle cx="90" cy="90" r="4" fill="#ffd166"/>
    <circle cx="150" cy="100" r="5" fill="#ef476f"/>
    <circle cx="210" cy="50" r="4" fill="#118ab2"/>
    <circle cx="130" cy="180" r="5" fill="#06d6a0"/>
    <circle cx="240" cy="190" r="4" fill="#ffc6ff"/>
  </g>
</svg>
`);

// 7. CANDLES & TOPPERS
writeSvg('candles', 'birthday-candle.svg', `
<svg viewBox="0 0 100 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="flame" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="40%" stop-color="#ffea00"/>
      <stop offset="80%" stop-color="#ff5400"/>
      <stop offset="100%" stop-color="transparent"/>
    </radialGradient>
  </defs>

  <g filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.2))">
    <!-- Flame Glow -->
    <ellipse cx="50" cy="45" rx="25" ry="35" fill="url(#flame)"/>
    <!-- Wick -->
    <line x1="50" y1="75" x2="50" y2="90" stroke="#222" stroke-width="3"/>
    <!-- Candle Stick -->
    <rect x="35" y="90" width="30" height="180" rx="4" fill="#ff70a6"/>
    <!-- Stripes -->
    <path d="M 35 110 L 65 130 L 65 145 L 35 125 Z" fill="#ffffff"/>
    <path d="M 35 160 L 65 180 L 65 195 L 35 175 Z" fill="#ffffff"/>
    <path d="M 35 210 L 65 230 L 65 245 L 35 225 Z" fill="#ffffff"/>
  </g>
</svg>
`);

// 8. EDIBLE STICKERS
writeSvg('edible-stickers', 'happy-birthday-gold.svg', `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="goldGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff8e7"/>
      <stop offset="30%" stop-color "#ffe066"/>
      <stop offset="70%" stop-color "#d4af37"/>
      <stop offset="100%" stop-color "#8b7500"/>
    </radialGradient>
    <filter id="emboss">
      <feSpecularLighting surfaceScale="5" specularConstant="1" specularExponent="30" lighting-color="#ffffff">
        <fePointLight x="100" y="100" z="200"/>
      </feSpecularLighting>
    </filter>
  </defs>

  <circle cx="100" cy="100" r="95" fill="url(#goldGrad)" stroke="#8b7500" stroke-width="6" filter="url(#emboss)"/>
  <circle cx="100" cy="100" r="88" fill="none" stroke="#fff8e7" stroke-width="3" opacity="0.6"/>

  <text x="100" y="90" text-anchor="middle" fill="#5c4e00" font-family="'Playfair Display', 'Georgia', serif" font-size="22" font-weight="bold">Happy</text>
  <text x="100" y="120" text-anchor="middle" fill="#5c4e00" font-family="'Playfair Display', 'Georgia', serif" font-size="24" font-weight="bold">Birthday</text>

  <g fill="#d4af37">
    <circle cx="100" cy="55" r="3"/>
    <circle cx="100" cy="145" r="3"/>
    <circle cx="55" cy="100" r="3"/>
    <circle cx="145" cy="100" r="3"/>
  </g>
</svg>
`);

writeSvg('edible-stickers', 'congratulations-star.svg', `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff6b9d"/>
      <stop offset="100%" stop-color="#c44569"/>
    </linearGradient>
  </defs>

  <polygon points="100,10 112,45 150,55 118,80 125,120 100,100 75,120 82,80 50,55 88,45" fill="url(#starGrad)" stroke="#ffffff" stroke-width="3"/>
  <text x="100" y="115" text-anchor="middle" fill="#ffffff" font-family="'Playfair Display', 'Georgia', serif" font-size="16" font-weight="bold">Congrats!</text>
</svg>
`);

writeSvg('edible-stickers', 'love-heart.svg', `
<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="heartGrad" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ff8fa3"/>
      <stop offset="100%" stop-color="#e55a7c"/>
    </radialGradient>
  </defs>

  <path d="M 75 110 C 25 75 10 40 35 25 C 47 18 60 18 75 25 C 90 18 103 18 115 25 C 140 40 125 75 75 110 Z" fill="url(#heartGrad)" filter="drop-shadow(0px 4px 6px rgba(229, 90, 124, 0.4))"/>
  <path d="M 75 105 C 35 75 22 45 42 32 C 53 25 63 25 75 32 C 87 25 97 25 108 32 C 128 45 115 75 75 105 Z" fill="#ffcce0" opacity="0.5"/>
  <circle cx="55" cy="50" r="5" fill="#ff6b8a"/>
  <circle cx="95" cy="50" r="5" fill="#ff6b8a"/>
</svg>
`);

// 9. CHOCOLATE BALLS (individual)
writeSvg('chocolate-balls', 'ferrero-gold.svg', `
<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="goldWrap" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#fff8dc"/>
      <stop offset="40%" stop-color="#f5d742"/>
      <stop offset="70%" stop-color="#c9a800"/>
      <stop offset="100%" stop-color="#8b7500"/>
    </radialGradient>
  </defs>

  <circle cx="75" cy="75" r="65" fill="url(#goldWrap)" stroke="#8b7500" stroke-width="3" filter="drop-shadow(0px 6px 10px rgba(0,0,0,0.3))"/>
  <ellipse cx="75" cy="55" rx="35" ry="12" fill="#d4af37" opacity="0.4"/>
  <circle cx="75" cy="75" r="45" fill="none" stroke="#fff8dc" stroke-width="1" opacity="0.5"/>
</svg>
`);

writeSvg('chocolate-balls', 'truffle-dark.svg', `
<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="truffleDark" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#4a3728"/>
      <stop offset="50%" stop-color="#2d1b12"/>
      <stop offset="100%" stop-color="#1a0d07"/>
    </radialGradient>
  </defs>

  <circle cx="75" cy="75" r="65" fill="url(#truffleDark)" filter="drop-shadow(0px 6px 10px rgba(0,0,0,0.3))"/>
  <circle cx="60" cy="55" r="8" fill="#3d2b1f" opacity="0.6"/>
  <circle cx="90" cy="60" r="5" fill="#3d2b1f" opacity="0.4"/>
  <circle cx="70" cy="95" r="4" fill="#3d2b1f" opacity="0.3"/>
  <!-- Cocoa dust highlight -->
  <circle cx="75" cy="75" r="45" fill="none" stroke="#5d4e37" stroke-width="0.5" opacity="0.2"/>
</svg>
`);

writeSvg('chocolate-balls', 'truffle-white.svg', `
<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="truffleWhite" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="50%" stop-color "#f5f0e8"/>
      <stop offset="100%" stop-color "#e8dfd4"/>
    </radialGradient>
  </defs>

  <circle cx="75" cy="75" r="65" fill="url(#truffleWhite)" stroke="#d4cfc5" stroke-width="2" filter="drop-shadow(0px 6px 10px rgba(0,0,0,0.2))"/>
  <circle cx="60" cy="55" r="10" fill="#ffffff" opacity="0.5"/>
  <circle cx="90" cy="65" r="6" fill="#ffffff" opacity="0.3"/>
</svg>
`);

// 10. FRUITS (more)
writeSvg('fruits', 'cherries.svg', `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="cherryGrad" cx="30%" cy="25%" r="70%">
      <stop offset="0%" stop-color="#ff3344"/>
      <stop offset="50%" stop-color "#c00"/>
      <stop offset="100%" stop-color "#800010"/>
    </radialGradient>
  </defs>

  <g filter="drop-shadow(0px 6px 10px rgba(192,0,0,0.3))">
    <!-- Cherry 1 -->
    <g transform="translate(50, 60)">
      <circle cx="35" cy="60" r="35" fill="url(#cherryGrad)"/>
      <ellipse cx="35" cy="40" rx="12" ry="6" fill="#ff6b7a"/>
      <path d="M 35 30 Q 35 5 10 0" stroke="#2d5a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>

    <!-- Cherry 2 -->
    <g transform="translate(100, 50)">
      <circle cx="35" cy="60" r="35" fill="url(#cherryGrad)"/>
      <ellipse cx="35" cy="40" rx="12" ry="6" fill="#ff6b7a"/>
      <path d="M 35 30 Q 35 5 60 0" stroke="#2d5a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>

    <!-- Shared stem connection -->
    <path d="M 85 25 Q 100 15 110 25" stroke="#2d5a1a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 100 15 Q 100 5 100 0" stroke="#2d5a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="0" rx="8" ry="4" fill="#2d5a1a"/>
  </g>
</svg>
`);

writeSvg('fruits', 'raspberries.svg', `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="raspGrad" cx="40%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#e54c6a"/>
      <stop offset="60%" stop-color "#c73659"/>
      <stop offset="100%" stop-color "#8b1e3e"/>
    </radialGradient>
  </defs>

  <g filter="drop-shadow(0px 6px 10px rgba(199, 54, 89, 0.3))">
    <g transform="translate(40, 80)">
      <circle cx="35" cy="35" r="32" fill="url(#raspGrad)"/>
      <circle cx="20" cy="20" r="5" fill="#e54c6a" opacity="0.6"/>
      <circle cx="50" cy="20" r="5" fill="#e54c6a" opacity="0.6"/>
      <circle cx="35" cy="50" r="5" fill="#e54c6a" opacity="0.6"/>
      <circle cx="25" cy="40" r="4" fill="#e54c6a" opacity="0.4"/>
      <circle cx="45" cy="40" r="4" fill="#e54c6a" opacity="0.4"/>
    </g>
    <g transform="translate(100, 70)">
      <circle cx="35" cy="35" r="35" fill="url(#raspGrad)"/>
      <circle cx="20" cy="20" r="6" fill="#e54c6a" opacity="0.6"/>
      <circle cx="50" cy="20" r="6" fill="#e54c6a" opacity="0.6"/>
      <circle cx="35" cy="50" r="6" fill="#e54c6a" opacity="0.6"/>
      <circle cx="25" cy="40" r="5" fill="#e54c6a" opacity="0.4"/>
      <circle cx="45" cy="40" r="5" fill="#e54c6a" opacity="0.4"/>
    </g>
    <g transform="translate(70, 40)">
      <circle cx="30" cy="30" r="28" fill="url(#raspGrad)"/>
      <circle cx="18" cy="18" r="5" fill="#e54c6a" opacity="0.6"/>
      <circle cx="42" cy="18" r="5" fill="#e54c6a" opacity="0.6"/>
      <circle cx="30" cy="42" r="5" fill="#e54c6a" opacity="0.6"/>
    </g>
  </g>
</svg>
`);

// 11. SPRINKLES (more)
writeSvg('sprinkles', 'chocolate-sprinkles.svg', `
<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
  <g filter="drop-shadow(0px 2px 3px rgba(0,0,0,0.15))">
    <rect x="60" y="70" width="26" height="7" rx="3" fill="#3d2314" transform="rotate(30, 73, 73)"/>
    <rect x="140" y="50" width="26" height="7" rx="3" fill="#4a2c11" transform="rotate(-50, 153, 53)"/>
    <rect x="210" y="90" width="26" height="7" rx="3" fill="#3d2314" transform="rotate(10, 223, 93)"/>
    <rect x="90" y="160" width="26" height="7" rx="3" fill="#4a2c11" transform="rotate(-65, 103, 163)"/>
    <rect x="170" y="170" width="26" height="7" rx="3" fill="#3d2314" transform="rotate(55, 183, 173)"/>
    <rect x="230" y="140" width="26" height="7" rx="3" fill="#4a2c11" transform="rotate(-20, 243, 143)"/>
    <rect x="110" y="220" width="26" height="7" rx="3" fill="#3d2314" transform="rotate(75, 123, 223)"/>
    <rect x="190" y="230" width="26" height="7" rx="3" fill="#4a2c11" transform="rotate(-35, 203, 233)"/>
  </g>
</svg>
`);

writeSvg('sprinkles', 'gold-dust.svg', `
<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
  <g filter="drop-shadow(0px 1px 2px rgba(212, 175, 55, 0.4))">
    <circle cx="60" cy="80" r="3" fill="#d4af37" opacity="0.9"/>
    <circle cx="120" cy="60" r="2" fill="#ffe066" opacity="0.8"/>
    <circle cx="190" cy="100" r="4" fill="#d4af37" opacity="0.9"/>
    <circle cx="80" cy="150" r="2" fill="#ffe066" opacity="0.7"/>
    <circle cx="160" cy="160" r="3" fill="#d4af37" opacity="0.8"/>
    <circle cx="220" cy="130" r="2" fill="#ffe066" opacity="0.8"/>
    <circle cx="100" cy="220" r="3" fill="#d4af37" opacity="0.9"/>
    <circle cx="180" cy="230" r="2" fill="#ffe066" opacity="0.7"/>
    <circle cx="240" cy="190" r="4" fill="#d4af37" opacity="0.8"/>
    <circle cx="40" cy="120" r="2" fill="#ffe066" opacity="0.6"/>
    <circle cx="260" cy="70" r="3" fill="#d4af37" opacity="0.9"/>
    <circle cx="280" cy="200" r="2" fill="#ffe066" opacity="0.7"/>
  </g>
</svg>
`);

// 12. CAKE TOPPERS
writeSvg('cake-toppers', 'happy-birthday-acrylic.svg', `
<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="mirrorGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff8e7"/>
      <stop offset="25%" stop-color "#ffe066"/>
      <stop offset="50%" stop-color "#d4af37"/>
      <stop offset="75%" stop-color "#c9a800"/>
      <stop offset="100%" stop-color "#8b7500"/>
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <g filter="url(#glow)">
    <!-- Topper Stick -->
    <rect x="145" y="180" width="10" height="200" rx="5" fill="url(#mirrorGold)"/>
    <ellipse cx="150" cy="380" rx="15" ry="8" fill="url(#mirrorGold)"/>

    <!-- Happy Birthday Text Plate -->
    <g transform="translate(150, 160)">
      <rect x="-110" y="-30" width="220" height="60" rx="15" fill="url(#mirrorGold)" stroke="#8b7500" stroke-width="3"/>
      <text x="0" y="12" text-anchor="middle" fill="#5c4e00" font-family="'Dancing Script', 'Playfair Display', cursive" font-size="32" font-weight="bold">Happy Birthday</text>
    </g>
  </g>
</svg>
`);

writeSvg('cake-toppers', 'love-topper.svg', `
<svg viewBox="0 0 250 350" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="roseGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffe8ec"/>
      <stop offset="50%" stop-color "#e8b4c0"/>
      <stop offset="100%" stop-color "#d495a5"/>
    </linearGradient>
  </defs>

  <g filter="drop-shadow(0px 4px 8px rgba(212, 149, 165, 0.4))">
    <rect x="120" y="160" width="10" height="170" rx="5" fill="url(#roseGold)"/>
    <ellipse cx="125" cy="330" rx="15" ry="8" fill="url(#roseGold)"/>

    <g transform="translate(125, 140)">
      <path d="M 0 50 C -30 20 -10 -10 0 -10 C 10 -10 30 20 0 50 Z" fill="url(#roseGold)" stroke="#c4788a" stroke-width="3"/>
      <text x="0" y="12" text-anchor="middle" fill="#7d3a4a" font-family="'Dancing Script', 'Playfair Display', cursive" font-size="28" font-weight="bold">Love</text>
    </g>
  </g>
</svg>
`);

// 13. CANDLES (more)
writeSvg('candles', 'sparkler-candle.svg', `
<svg viewBox="0 0 100 300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="goldSpark" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="30%" stop-color "#fff0a0"/>
      <stop offset="70%" stop-color "#d4af37"/>
      <stop offset="100%" stop-color="transparent"/>
    </radialGradient>
  </defs>

  <g filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.2))">
    <!-- Sparkler sparks -->
    <g stroke="url(#goldSpark)" stroke-width="1.5" stroke-linecap="round">
      <line x1="50" y1="50" x2="30" y2="60" opacity="0.9"/>
      <line x1="50" y1="50" x2="70" y2="60" opacity="0.9"/>
      <line x1="50" y1="50" x2="40" y2="75" opacity="0.7"/>
      <line x1="50" y1="50" x2="60" y2="75" opacity="0.7"/>
      <line x1="50" y1="50" x2="25" y2="55" opacity="0.6"/>
      <line x1="50" y1="50" x2="75" y2="55" opacity="0.6"/>
    </g>
    <circle cx="50" cy="50" r="18" fill="url(#goldSpark)" opacity="0.9"/>

    <!-- Wire stem -->
    <line x1="50" y1="70" x2="50" y2="250" stroke="#d4af37" stroke-width="3"/>

    <!-- Handle -->
    <rect x="30" y="250" width="40" height="30" rx="4" fill="#d4af37"/>
    <rect x="35" y="255" width="30" height="20" rx="3" fill="#8b7500"/>
  </g>
</svg>
`);

console.log('Successfully generated all transparent asset files!');
