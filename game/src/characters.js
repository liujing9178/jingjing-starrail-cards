// Original hand-drawn SVG characters: Jingjing the whale girl and her three
// opponents. No external images anywhere in the game.
export function jingjingSVG(mood = 'smile') {
  const mouth = mood === 'hurt' ? 'M92 108 q8 -6 16 0' : mood === 'win' ? 'M90 104 q10 10 20 0' : 'M92 105 q8 7 16 0';
  const eyes = mood === 'win'
    ? '<path d="M74 92 q6 -7 12 0" stroke="#26304d" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M114 92 q6 -7 12 0" stroke="#26304d" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
    : '<ellipse cx="80" cy="92" rx="5" ry="7" fill="#26304d"/><ellipse cx="120" cy="92" rx="5" ry="7" fill="#26304d"/><circle cx="82" cy="89" r="1.8" fill="#fff"/><circle cx="122" cy="89" r="1.8" fill="#fff"/>';
  return `<svg viewBox="0 0 200 230" role="img" aria-label="Jingjing">
  <path d="M150 178 q44 6 40 -34 q26 18 10 44 q-14 22 -50 8z" fill="#7d9be8"/>
  <path d="M150 178 q44 6 40 -34 q10 7 13 18 q-18 22 -53 16z" fill="#a9c2f5"/>
  <path d="M38 74 q-30 -26 -34 4 q22 16 40 8z" fill="#2c3a6e"/>
  <path d="M162 74 q30 -26 34 4 q-22 16 -40 8z" fill="#2c3a6e"/>
  <path d="M40 78 q-20 -14 -26 0 q16 8 28 4z" fill="#b9c8e8"/>
  <path d="M160 78 q20 -14 26 0 q-16 8 -28 4z" fill="#b9c8e8"/>
  <circle cx="34" cy="66" r="7" fill="#8fd0ff"/><circle cx="166" cy="66" r="7" fill="#8fd0ff"/>
  <path d="M52 58 q-14 74 4 112 l18 0 q-8 -60 -2 -104z" fill="#8fa8ec"/>
  <path d="M148 58 q14 74 -4 112 l-18 0 q8 -60 2 -104z" fill="#8fa8ec"/>
  <path d="M62 140 h76 l14 66 q-52 14 -104 0z" fill="#2c3a6e"/>
  <path d="M74 146 h52 l8 52 q-34 10 -68 0z" fill="#fdf6ec"/>
  <path d="M84 168 q16 -10 32 0 q-4 14 -16 14 q-12 0 -16 -14z" fill="#7d9be8"/>
  <circle cx="94" cy="170" r="2" fill="#26304d"/>
  <path d="M88 140 l12 10 12 -10 -4 16 h-16z" fill="#1d2748"/>
  <circle cx="100" cy="150" r="5" fill="#ffd166"/>
  <ellipse cx="100" cy="92" rx="42" ry="40" fill="#ffe9dd"/>
  <path d="M56 88 q-4 -44 44 -46 q48 2 44 46 q-10 -26 -26 -30 q4 10 2 16 q-14 -18 -34 -16 q-20 2 -30 30z" fill="#93aef0"/>
  <path d="M58 62 q42 -26 84 0 l-4 10 q-38 -20 -76 0z" fill="#fdf6ec"/>
  <circle cx="66" cy="56" r="5" fill="#fff"/><circle cx="84" cy="50" r="5" fill="#fff"/><circle cx="102" cy="48" r="5" fill="#fff"/><circle cx="120" cy="50" r="5" fill="#fff"/><circle cx="136" cy="56" r="5" fill="#fff"/>
  ${eyes}
  <ellipse cx="70" cy="104" rx="8" ry="5" fill="#ffb3c2" opacity=".8"/>
  <ellipse cx="130" cy="104" rx="8" ry="5" fill="#ffb3c2" opacity=".8"/>
  <path d="${mouth}" stroke="#b5526a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M60 150 q-22 10 -26 34" stroke="#ffe9dd" stroke-width="13" fill="none" stroke-linecap="round"/>
  <path d="M140 150 q24 -6 30 -30" stroke="#ffe9dd" stroke-width="13" fill="none" stroke-linecap="round"/>
  <rect x="158" y="92" width="30" height="44" rx="5" transform="rotate(14 173 114)" fill="#ffd166" stroke="#fff" stroke-width="3"/>
  <text x="173" y="120" font-size="20" text-anchor="middle" fill="#8a5a00">★</text>
  <path d="M78 206 v14 M122 206 v14" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
  <ellipse cx="74" cy="224" rx="13" ry="6" fill="#26304d"/><ellipse cx="126" cy="224" rx="13" ry="6" fill="#26304d"/>
</svg>`;
}

export function opponentSVG(id, mood = 'smile') {
  if (id === 'mochi') return `<svg viewBox="0 0 200 230" role="img" aria-label="Mochi">
  <path d="M150 190 q40 -4 34 -44" stroke="#f2a65a" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path d="M58 62 l-8 -34 34 18zM142 62 l8 -34 -34 18z" fill="#f6b26b"/>
  <path d="M60 56 l-4 -20 20 10zM140 56 l4 -20 -20 10z" fill="#ffd9c2"/>
  <ellipse cx="100" cy="150" rx="56" ry="58" fill="#f6b26b"/>
  <ellipse cx="100" cy="168" rx="34" ry="36" fill="#fff3e2"/>
  <circle cx="100" cy="92" r="48" fill="#f9c784"/>
  <path d="M66 58 q6 10 2 20 M100 48 v18 M134 58 q-6 10 -2 20" stroke="#e08a3c" stroke-width="6" fill="none" stroke-linecap="round"/>
  <ellipse cx="80" cy="92" rx="6" ry="9" fill="#26304d"/><ellipse cx="120" cy="92" rx="6" ry="9" fill="#26304d"/>
  <path d="M94 106 h12 l-6 7z" fill="#e56b8c"/>
  <path d="M100 113 q-4 8 -14 4 M100 113 q4 8 14 4" stroke="#8a5a2b" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M40 100 h26 M42 114 l24 -4 M160 100 h-26 M158 114 l-24 -4" stroke="#c9a27a" stroke-width="3" stroke-linecap="round"/>
  <path d="M72 138 h56 l-6 30 h-44z" fill="#4f9d8f"/>
  <text x="100" y="160" font-size="17" text-anchor="middle" fill="#fff">★ 糖</text>
  <ellipse cx="66" cy="206" rx="18" ry="9" fill="#f6b26b"/><ellipse cx="134" cy="206" rx="18" ry="9" fill="#f6b26b"/>
</svg>`;
  if (id === 'conductor') return `<svg viewBox="0 0 200 230" role="img" aria-label="Conductor">
  <ellipse cx="100" cy="148" rx="58" ry="66" fill="#5b4a8a"/>
  <ellipse cx="100" cy="164" rx="36" ry="44" fill="#efe7ff"/>
  <path d="M64 128 q36 22 72 0 l-4 18 q-32 16 -64 0z" fill="#ffd166"/>
  <circle cx="100" cy="88" r="50" fill="#7a68b0"/>
  <ellipse cx="80" cy="88" rx="19" ry="21" fill="#fff"/><ellipse cx="120" cy="88" rx="19" ry="21" fill="#fff"/>
  <circle cx="80" cy="90" r="8" fill="#26304d"/><circle cx="120" cy="90" r="8" fill="#26304d"/>
  <circle cx="83" cy="87" r="2.5" fill="#fff"/><circle cx="123" cy="87" r="2.5" fill="#fff"/>
  <path d="M92 106 h16 l-8 12z" fill="#ffb703"/>
  <path d="M48 52 q52 -30 104 0 l4 16 q-56 -20 -112 0z" fill="#2c3a6e"/>
  <rect x="72" y="18" width="56" height="30" rx="8" fill="#2c3a6e"/>
  <circle cx="100" cy="33" r="10" fill="#ffd166"/><text x="100" y="39" font-size="13" text-anchor="middle" fill="#8a5a00">★</text>
  <path d="M46 138 q-24 22 -18 52 M154 138 q24 22 18 52" stroke="#5b4a8a" stroke-width="20" fill="none" stroke-linecap="round"/>
  <rect x="150" y="168" width="34" height="24" rx="4" transform="rotate(-12 167 180)" fill="#fdf6ec" stroke="#ffd166" stroke-width="3"/>
  <text x="167" y="186" font-size="14" text-anchor="middle" fill="#8a5a00">🎫</text>
  <path d="M76 212 h20 M104 212 h20" stroke="#ffb703" stroke-width="7" stroke-linecap="round"/>
</svg>`;
  return `<svg viewBox="0 0 200 230" role="img" aria-label="Warden">
  <path d="M100 14 q10 26 34 34 q-24 8 -34 34 q-10 -26 -34 -34 q24 -8 34 -34z" fill="#ffd166"/>
  <path d="M40 120 q-30 60 14 92 q-34 -6 -40 -40 q-4 -30 26 -52z" fill="#31517d"/>
  <path d="M160 120 q30 60 -14 92 q34 -6 40 -40 q4 -30 -26 -52z" fill="#31517d"/>
  <path d="M64 138 h72 l16 72 q-52 16 -104 0z" fill="#1d2f52"/>
  <path d="M64 138 h72 l4 20 q-40 12 -80 0z" fill="#ffd166"/>
  <ellipse cx="100" cy="96" rx="40" ry="42" fill="#dbeafe"/>
  <path d="M58 92 q0 -46 42 -48 q42 2 42 48 q-14 -30 -42 -30 q-28 0 -42 30z" fill="#31517d"/>
  <path d="M58 92 q-8 44 6 70 l14 0 q-10 -38 -8 -66zM142 92 q8 44 -6 70 l-14 0 q10 -38 8 -66z" fill="#31517d"/>
  <ellipse cx="84" cy="98" rx="5" ry="7" fill="#123"/><ellipse cx="116" cy="98" rx="5" ry="7" fill="#123"/>
  <path d="M92 116 q8 6 16 0" stroke="#31517d" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="100" cy="76" r="7" fill="#ffd166"/>
  <path d="M100 158 l6 14 15 2 -11 10 3 15 -13 -8 -13 8 3 -15 -11 -10 15 -2z" fill="#ffd166"/>
  <path d="M58 156 q-26 8 -34 34 M142 156 q26 8 34 34" stroke="#dbeafe" stroke-width="12" fill="none" stroke-linecap="round"/>
</svg>`;
}

export function cardBackSVG() {
  return `<svg viewBox="0 0 100 140" aria-hidden="true">
  <rect x="3" y="3" width="94" height="134" rx="12" fill="#2c3a6e"/>
  <rect x="10" y="10" width="80" height="120" rx="9" fill="none" stroke="#ffd166" stroke-width="2.5"/>
  <path d="M50 34 q6 20 26 26 q-20 6 -26 26 q-6 -20 -26 -26 q20 -6 26 -26z" fill="#ffd166"/>
  <circle cx="28" cy="30" r="3" fill="#a9c2f5"/><circle cx="74" cy="104" r="3" fill="#a9c2f5"/>
  <circle cx="70" cy="28" r="2.4" fill="#ffb3c2"/><circle cx="30" cy="108" r="2.4" fill="#8fd0ff"/>
  <path d="M24 118 q26 -14 52 0" stroke="#7d9be8" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>`;
}
