import { animateFrames, ease } from './pet-motion.js';
import { coatGradient, owl, owls } from './pet-art.js?v=25';

const feet = `<g class="owl-foot" stroke-linecap="round">
  <path d="M47 98L45 108" stroke="#a65c29" stroke-width="8"/>
  <path d="M45 107L38 110M45 107L45 114M45 107L51 111" stroke="#ffc260" stroke-width="5"/>
</g>`;

function wing([coat, dark, light]) {
  const feathers = Array.from({ length: 7 }, (_, i) =>
    `<path class="flight-feather" fill="${i % 2 ? coat : dark}" stroke="${dark}" stroke-width="1.5"/>`
  ).join('');
  return `<g id="owl-wing" stroke-linejoin="round">
    ${feathers}
    <path class="wing-cover" fill="url(#pet-coat)" stroke="${dark}" stroke-width="2"/>
    <path class="wing-band" stroke="${light}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  </g>`;
}

export function owlScene(choice, scene) {
  const index = choice - 5;
  const colors = owls[index];
  const spread = scene === 'spread';
  const landing = scene === 'drop';
  const peek = scene === 'peek';
  const view = spread ? '-84 0 288 120' : peek ? '0 0 120 54' : '0 0 120 120';
  const bird = owl(index, colors, scene, spread ? '<use href="#owl-wing"/>' : undefined, landing ? feet : undefined);
  const tail = `<path d="M41 88L37 111Q43 117 50 114Q60 121 70 114Q79 117 83 111L79 88Z" fill="${colors[1]}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" aria-hidden="true">
    ${coatGradient(colors)}
    <defs>
      ${spread ? wing(colors) : ''}
      ${peek ? '<clipPath id="owl-lids"><path/></clipPath>' : ''}
    </defs>
    ${peek ? '' : '<ellipse class="owl-shadow" cx="60" cy="112" rx="43" ry="5" fill="#060510" opacity=".42"/>'}
    <g class="owl-body">${landing ? tail : ''}${bird}</g>
  </svg>`;
}

function peekFrame(svg) {
  const head = svg.querySelector('.owl-body');
  const opening = svg.querySelector('#owl-lids path');
  const brow = svg.querySelector('.owl-brow');
  return t => {
    const rise = ease(t, 0, .35) - ease(t, .73, 1);
    const squint = ease(t, .38, .49) - ease(t, .77, .87);
    head.setAttribute('transform', `translate(0 ${56 * (1 - rise)})`);
    const upper = `M29 ${26 + 8 * squint} L60 ${26 + 18 * squint} L91 ${26 + 8 * squint}`;
    opening.setAttribute('d', `${upper} V${56 - 10 * squint} H29Z`);
    brow.setAttribute('d', upper);
    brow.setAttribute('opacity', squint);
  };
}

function landingFrame(svg, spot) {
  const distance = spot.height * 120 / spot.size;
  const body = svg.querySelector('.owl-body');
  const head = svg.querySelector('.pet-head');
  const legs = svg.querySelectorAll('.owl-foot');
  const shadow = svg.querySelector('.owl-shadow');
  return t => {
    const fall = Math.min(t / .24, 1) ** 2;
    const bounce = Math.sin(Math.PI * Math.max(0, Math.min(1, (t - .28) / .12)));
    const squash = ease(t, .23, .28) - ease(t, .28, .36);
    const shake = Math.sin(2 * Math.PI * 3 * (t - .4) / .39) * ease(t, .39, .44) * (1 - ease(t, .57, .79));
    const y = 114 - (1 - fall) * distance - bounce * 10;
    body.setAttribute('transform', `translate(60 ${y}) scale(${1 + squash * .09} ${1 - squash * .19}) translate(-60 -114)`);
    for (const leg of legs) leg.setAttribute('transform', `rotate(${52 * ease(t, .18, .29)} 47 97)`);
    head.setAttribute('transform', `translate(${3 * shake} 0) rotate(${shake * 18} 60 49)`);
    shadow.setAttribute('opacity', .42 * fall);
  };
}

function spreadFrame(svg) {
  const feathers = svg.querySelectorAll('.flight-feather');
  const cover = svg.querySelector('.wing-cover');
  const band = svg.querySelector('.wing-band');
  const head = svg.querySelector('.pet-head');
  return t => {
    const reach = ease(t, .16, .43) - ease(t, .62, .86);
    const fan = ease(t, .22, .47) - ease(t, .59, .81);
    const lift = 14 * Math.sin(Math.PI * reach);
    const elbow = `${28 - 57 * reach} ${63 - 53 * reach - lift}`;
    const wrist = `${25 - 69 * reach} ${84 - 40 * reach - lift}`;
    feathers.forEach((feather, i) => {
      const x = 26 + i * 1.8 - reach * 80 + fan * (i * i * 1.55 - 20);
      const y = 104 - i * 3 - reach * 57 + fan * (i * 14 - 34) - lift;
      const width = 3 + fan * 7;
      feather.setAttribute('d', `M36 58 Q${elbow} ${x} ${y - width} Q${x - width} ${y + 6} ${x + width} ${y} L39 75Z`);
    });
    cover.setAttribute('d', `M41 55 Q${elbow} ${wrist} Q${35 - 40 * reach} ${98 - 21 * reach} 43 70Z`);
    band.setAttribute('d', `M${29 - 57 * reach} ${78 - 36 * reach - lift} Q${31 - 24 * reach} ${85 - 19 * reach} 38 69`);
    head.setAttribute('transform', `translate(0 ${-4 * reach})`);
  };
}

function watchFrame(svg, spot) {
  const head = svg.querySelector('.pet-head');
  const pupils = svg.querySelectorAll('.pet-pupil');
  const angle = Math.atan2(spot.tipY - spot.eyeY, spot.tipX - spot.eyeX);
  const x = 2.4 * Math.cos(angle);
  const y = 2.4 * Math.sin(angle);
  for (const pupil of pupils) pupil.setAttribute('transform', `translate(${x} ${y})`);
  return t => {
    const turn = ease(t, .07, .27);
    const tilt = 8 * Math.sin((t - .18) * 2 * Math.PI);
    head.setAttribute('transform', `translate(${8 * turn} ${-3 * turn}) rotate(${tilt * turn} 60 52)`);
  };
}

export function animateOwl(pet, spot, duration) {
  const svg = pet.querySelector('svg');
  const frames = { peek: peekFrame, spread: spreadFrame, watch: watchFrame, drop: landingFrame };
  const draw = frames[spot.scene](svg, spot);
  animateFrames(svg, duration, draw);
}
