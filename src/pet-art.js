export const cats = [
  ['#ac9480', '#463532', '#f3e5cf', '#aad36d'],
  ['#f2dfbe', '#402e30', '#fff0d6', '#78d9ff'],
  ['#ef9947', '#a3431e', '#fff0cc', '#9cda97'],
  ['#393644', '#141320', '#716a76', '#ffd459'],
  ['#fff8e9', '#afa8ac', '#fffef5', '#71c9de'],
];

export const owls = [
  ['#998e80', '#403537', '#ead6b8', '#735038'],
  ['#a18874', '#3d3031', '#f4dcbc', '#f8d340'],
  ['#995b32', '#401f18', '#edbd82', '#f1a232'],
  ['#fffdf3', '#777681', '#fffffa', '#f5bc1e'],
  ['#cc955b', '#744229', '#fff1d4', '#442318'],
];

export const toads = [
  ['#9a8055', '#503a29', '#fae0a9', '#ec9e48'],
  ['#808a45', '#343b24', '#ffe782', '#c8db6c'],
  ['#c45333', '#502434', '#ffd071', '#ffb825'],
  ['#252136', '#131325', '#ffbb37', '#ff8b38'],
  ['#85bb53', '#255b41', '#ffffb4', '#ff6b34'],
];

export function pair(shape) {
  return `${shape}<g transform="translate(120 0) scale(-1 1)">${shape}</g>`;
}

function eye(x, y, radius, iris, pupil, reflection = false) {
  return `<g transform="translate(${x} ${y})"><g class="pet-eye">
    <circle r="${radius + 1.5}" fill="#24191c"/>
    <circle r="${radius}" fill="${iris}"/>
    <g class="pet-pupil">
      <ellipse rx="${pupil}" ry="${radius - .45}" fill="#110f1b"/>
      <circle cx="-2.6" cy="-3.3" r="1.85" fill="#fffff6"/>
      ${reflection ? `<g class="owl-glint">
        <circle r="5.6" opacity=".32"/><circle r="3.3"/><circle r="1.25" fill="#fff"/>
      </g>` : ''}
    </g>
  </g></g>`;
}

export function catFace(index) {
  const [, dark, light, iris] = cats[index];
  const stripes = index === 0 || index === 2;
  const mask = index === 1;
  const chin = index === 3 ? '#44404c' : light;
  return `<g class="pet-head">
        <path d="M31 32Q28 16 31 5Q42 8 49 18Q60 15 71 18Q79 8 89 5Q92 16 89 32C103 81 17 81 31 32Z" fill="url(#pet-coat)" stroke="${dark}" stroke-width="2.3" stroke-linejoin="round"/>
        ${pair(`<path d="M34 11L46 21L34 28Z" fill="${mask ? dark : '#c98780'}"/>`)}
        ${mask ? `<path d="M60 26C35 15 21 52 60 65C99 52 85 15 60 26Z" fill="${dark}"/>` : ''}
        ${stripes ? `<path d="M56 17L60 32L64 17M45 20L52 29L51 18M75 20L68 29L69 18M31 43L42 48L32 49M89 43L78 48L88 49" fill="${dark}"/>` : ''}
        ${eye(46, 39, 7.6, iris, 3.2)}${eye(74, 39, 7.6, iris, 3.2)}
        <path d="M60 49C45 42 42 60 60 58C78 60 75 42 60 49" fill="${mask ? '#89685c' : chin}"/>
        <path d="M56 48Q60 45 64 48L60 52Z" fill="#b46b6d"/>
        <path d="M54 54Q57 56 60 52Q63 56 66 54" fill="none" stroke="#38222b" stroke-width="1.5"/>
        ${pair('<path d="M45 51L19 48M46 54L22 59" stroke="#fff1d4" stroke-width="1.35"/>')}
      </g>`;
}

function cat(index, [coat, dark, light]) {
  const stripes = index === 0 || index === 2;
  const mask = index === 1;
  const chin = index === 3 ? '#44404c' : light;
  const tail = 'M63 101C88 114 109 96 101 78S97 52 106 48';
  return `<g fill="none" stroke-linecap="round" class="pet-tail">
      <path d="${tail}" stroke="${dark}" stroke-width="14"/>
      <path d="${tail}" stroke="${mask ? '#634946' : coat}" stroke-width="10"/>
      ${stripes ? `<path d="${tail}" stroke="${dark}" stroke-width="10" stroke-linecap="butt" stroke-dasharray="5 9"/>` : ''}
    </g>
    <g transform="translate(-10 0)">
      <path d="M43 53Q38 64 36 83C19 96 31 110 43 109H80C97 108 95 92 84 81L77 52Z" fill="url(#pet-coat)" stroke="${dark}" stroke-width="2"/>
      <path d="M43 58Q48 85 60 94Q74 80 77 58Z" fill="${chin}" opacity=".79"/>
      ${pair(`<path d="M43 78L47 99Q39 101 42 110H57L58 89" fill="${coat}" stroke="${dark}" stroke-width="1.8"/>
        <path d="M42 106Q43 101 49 101T57 106L56 110H42Z" fill="${mask ? dark : chin}"/>`)}
      ${catFace(index)}
    </g>`;
}

export function owl(index, [coat, dark, light, iris], scene, wings, feet) {
  const barn = index === 4;
  const scops = index === 1;
  const snowy = index === 3;
  const facialDisc = barn
    ? 'M60 71C48 63 22 48 30 28Q40 11 60 26Q80 11 90 28C98 48 72 63 60 71Z'
    : 'M60 64C13 72 19 12 48 22L60 28L72 22C101 12 107 72 60 64Z';
  const head = `<g class="pet-head">
      ${scops ? `<path d="M29 37L21 1Q36 9 47 20H73Q84 9 99 1L91 37Z" fill="${dark}"/>` : ''}
      <ellipse cx="60" cy="40" rx="39" ry="32" fill="url(#pet-coat)" stroke="${dark}" stroke-width="2"/>
      <path d="${facialDisc}" fill="${light}" stroke="${barn ? dark : coat}" stroke-width="2"/>
      ${pair(`<circle cx="44" cy="41" r="15" fill="${dark}" opacity="${barn || snowy ? .1 : .6}"/>`)}
      <g${scene === 'peek' ? ' clip-path="url(#owl-lids)"' : ''}>
        ${eye(44, 41, barn ? 8.5 : 10.5, iris, barn ? 7.5 : 7, scene === 'watch')}
        ${eye(76, 41, barn ? 8.5 : 10.5, iris, barn ? 7.5 : 7, scene === 'watch')}
      </g>
      ${scene === 'peek' ? `<path class="owl-brow" fill="none" stroke="${dark}" stroke-width="3" stroke-linecap="round"/>` : ''}
      <path d="M54 50Q60 43 66 50L60 61Z" fill="${snowy ? '#373143' : '#db902f'}" stroke="#694126" stroke-width="1.2"/>
      ${barn ? '' : pair(`<path d="M29 22Q46 18 59 38Q43 26 29 22Z" fill="${scops ? dark : light}"/>
        <path d="M44 13l4 4m4-6 3 6" opacity=".8" stroke="${snowy ? dark : light}" stroke-width="2"/>`)}
    </g>`;
  if (scene === 'peek') return head;
  const folded = `<path d="M36 52Q13 68 27 104Q41 91 45 65" fill="url(#pet-coat)" stroke="${dark}" stroke-width="2"/>
    <path d="M29 76L34 70L34 79M30 88L35 82" stroke="${light}" fill="none" stroke-width="2"/>`;
  const talon = '<path d="M43 110Q44 100 48 108Q52 100 54 110" fill="none" stroke="#df9c48" stroke-width="5" stroke-linecap="round"/>';
  return `<ellipse cx="60" cy="74" rx="33" ry="36" fill="url(#pet-coat)"/>
    <ellipse cx="60" cy="79" rx="24" ry="28" fill="${light}"/>
    ${pair(wings ?? folded)}
    <path d="M48 75l4 4 4-4m8 0 4 4 4-4M55 86l5 4 5-4M47 91l4 4 3-4m12 0 4 4 3-4" stroke="${dark}" opacity="${snowy ? .45 : .65}" stroke-width="2.6" fill="none"/>
    ${pair(feet ?? talon)}
    ${head}`;
}

export function toad(index, [coat, dark, light, iris], eyes) {
  const dragon = index === 2;
  const harlequin = index === 3;
  const tree = index === 4;
  return `${pair(`<path class="toad-leg" d="M42 60C12 41 2 78 22 83L12 87H43Z" fill="url(#pet-coat)" stroke="${dark}" stroke-width="2.5"/>`)}
    <ellipse cx="60" cy="58" rx="38" ry="28" fill="url(#pet-coat)"/>
    <ellipse cx="60" cy="66" rx="27" ry="18" fill="${light}"/>
    ${pair(`<g class="toad-arm"><path d="M33 59L40 82M39 81L29 87M39 81L38 89M39 81L46 87" stroke="${harlequin ? light : coat}" stroke-width="6" stroke-linecap="round"/>
      ${tree ? '<g fill="#e39737"><circle cx="29" cy="87" r="5"/><circle cx="38" cy="89" r="5"/><circle cx="46" cy="87" r="5"/></g>' : ''}</g>`)}
    <g class="pet-head">
      ${dragon ? `<path d="M23 45L15 25L30 31L26 4L46 23L60 8L74 23L94 4L90 31L105 25L97 45Z" fill="${light}" stroke="${dark}" stroke-width="2"/>` : ''}
      <path d="M21 39C16 12 41 4 51 24Q60 21 69 24C79 4 104 12 99 39C121 74 -1 74 21 39Z" fill="url(#pet-coat)" stroke="${dark}" stroke-width="2.5"/>
      ${index === 1 ? `<path d="M57 24L60 46L63 24Z" fill="${light}"/>` : ''}
      ${harlequin ? `<path d="M20 39L32 49L52 23M100 39L88 49L68 23" stroke="${light}" stroke-width="6" fill="none"/>` : ''}
      ${eyes ?? eye(36, 31, 11, iris, tree ? 3 : 7) + eye(84, 31, 11, iris, tree ? 3 : 7)}
      <path class="toad-mouth" d="M30 49Q60 62 90 49" fill="none" stroke="${harlequin ? light : '#382124'}" stroke-width="2.5" stroke-linecap="round"/>
      ${pair(`<circle cx="55" cy="43" r="1.7" fill="#302023"/><path d="M23 42h1m-2 6h1m12 18h1" stroke="${harlequin ? light : dark}" stroke-width="4" stroke-linecap="round"/>`)}
    </g>`;
}

export function coatGradient(colors) {
  return `<defs>
      <radialGradient id="pet-coat" cx=".38" cy=".2" r=".85">
        <stop stop-color="${colors[0]}"/><stop offset=".55" stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/>
      </radialGradient>
    </defs>`;
}

export function petArtwork(choice) {
  const index = choice % 5;
  const [kind, palette, draw] = [['cat', cats, cat], ['owl', owls, owl], ['toad', toads, toad]][Math.floor(choice / 5)];
  const colors = palette[index];
  const height = kind === 'toad' ? 100 : 120;
  const image = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 ${height}" aria-hidden="true">
    ${coatGradient(colors)}
    <ellipse cx="60" cy="${height - 10}" rx="46" ry="6" fill="#08050d" opacity=".42"/>
    ${draw(index, colors)}
  </svg>`;
  return { kind, image };
}
