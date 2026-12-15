import { cats, catFace, coatGradient } from './pet-art.js?v=25';

const poses = {
  stand: {
    body: 'M49 57 C58 28 93 51 129 36 Q149 45 138 66 C110 91 89 65 67 83 Q39 89 49 57Z',
    hind: 'M58 62 Q71 70 58 88 L55 108',
    fore: 'M125 57 Q122 81 126 92 L129 108',
    head: '141 43', angle: 0,
  },
  stretch: {
    body: 'M49 54 C65 7 92 69 141 72 Q156 80 143 100 C95 104 92 57 67 76 Q40 83 49 54Z',
    hind: 'M58 59 Q69 73 57 86 L55 108',
    fore: 'M133 89 Q151 102 168 104 L188 108',
    head: '148 80', angle: 17,
  },
  stalk: {
    body: 'M49 81 C59 53 102 69 130 68 Q143 73 143 95 C116 105 85 95 67 105 Q43 106 49 81Z',
    hind: 'M60 82 Q85 89 55 102 L66 108',
    fore: 'M124 87 Q114 104 129 105 L151 108',
    head: '149 77', angle: -10,
  },
  leap: {
    body: 'M42 86 C55 64 86 43 114 29 Q133 35 128 53 C106 74 68 87 59 99 Q37 107 42 86Z',
    hind: 'M57 83 Q52 99 32 102 L13 111',
    fore: 'M113 53 Q143 54 164 47 L187 40',
    head: '131 41', angle: -10,
  },
};

function profileHead(index) {
  const [coat, dark, light, iris] = cats[index];
  const muzzle = index === 1 ? '#89685c' : index === 3 ? '#514c59' : light;
  const tipped = index === 1 ? dark : coat;
  return `<g stroke-linejoin="round">
    <path d="M-5-13L9-35 16-9" fill="${tipped}" stroke="${dark}" stroke-width="2"/>
    <path d="M-23-6L-27-34Q-15-31-5-18Q18-21 22-4L31 5Q29 19 10 22Q-27 28-23-6Z"
      fill="url(#pet-coat)" stroke="${dark}" stroke-width="2"/>
    <path d="M-22-27L-10-17-20-10Z" fill="${index === 1 ? dark : '#cf8c82'}"/>
    ${index === 1 ? `<path d="M-4-7Q13-21 22-4L31 5Q25 23 10 20Z" fill="${dark}"/>` : ''}
    ${index === 0 || index === 2 ? `<path d="M-23 0L-8 5-22 6M-21 9L-8 12-18 15M-3-18L4-9 3-18M6-18L13-10 12-17" fill="${dark}"/>` : ''}
    <path d="M5 10Q11 4 28 6Q29 21 9 20Z" fill="${muzzle}"/>
    <g transform="translate(11 -2)"><g class="pet-eye">
      <ellipse rx="7.5" ry="8" fill="${iris}" stroke="#201826" stroke-width="2"/>
      <ellipse class="cat-pupil" cx="3" cy="-1" rx="3.1" ry="6.8" fill="#12101a"/>
      <circle cx="4" cy="-4" r="1.8" fill="#fffdf3"/>
    </g></g>
    <path d="M25 4L32 5 29 10Z" fill="#af676b"/>
    <path d="M11 10L-6 7M11 13L-7 16" stroke="#fff1d4" stroke-width="1.4"/>
  </g>`;
}

function tail(index, curve) {
  const [coat, dark] = cats[index];
  return `<g class="cat-swish" stroke-linecap="round" fill="none">
    <path d="${curve}" stroke="${dark}" stroke-width="14"/>
    <path d="${curve}" stroke="${index === 1 ? '#634946' : coat}" stroke-width="10"/>
    ${index === 0 || index === 2 ? `<path d="${curve}" stroke="${dark}" stroke-width="10" stroke-linecap="butt" stroke-dasharray="5 9"/>` : ''}
  </g>`;
}

function seated(index) {
  const [coat, dark, light] = cats[index];
  const bib = index === 3 ? '#514c59' : light;
  return `<ellipse cx="70" cy="111" rx="46" ry="6" fill="#07050c" opacity=".45"/>
    <g transform="translate(52 99)">${tail(index, 'M0 0C-51 9-27-27-35-42')}</g>
    <path d="M37 99Q28 78 54 63L71 38 102 48Q94 77 103 104L55 108Z" fill="url(#pet-coat)" stroke="${dark}" stroke-width="2"/>
    <path d="M70 53L96 52Q92 76 85 87Z" fill="${bib}"/>
    <path d="M80 76L79 105H87M96 72L97 105H105" fill="none" stroke="${dark}" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M80 75L79 105H87M96 72L97 105H105" fill="none" stroke="${coat}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M63 101C79 77 45 60 36 83Q25 114 65 110H74Q74 101 63 101" fill="url(#pet-coat)" stroke="${dark}" stroke-width="2"/>
    <g transform="translate(84 40) rotate(-17) scale(1.13)">${profileHead(index)}</g>`;
}

function peek(index) {
  const [coat, dark] = cats[index];
  const paw = `<path d="M-12 5Q-13-10 0-10T12 5Q9 12 0 10Q-9 12-12 5Z" fill="${index === 1 ? dark : coat}" stroke="${dark}" stroke-width="2"/>
    <path d="M-4 9V3M4 9V3" stroke="${index === 1 ? '#95766b' : dark}" stroke-width="1.8" stroke-linecap="round"/>`;
  return `<clipPath id="cat-edge"><rect width="120" height="76"/></clipPath>
    <g clip-path="url(#cat-edge)"><g class="cat-rise">
      <g transform="translate(-6 5) scale(1.1)">${catFace(index)}</g>
    </g></g>
    <g transform="translate(33 76)"><g class="cat-paw">${paw}</g></g>
    <g transform="translate(87 76)"><g class="cat-paw second">${paw}</g></g>`;
}

function headTransform(pose) {
  return `translate(${pose.head}) rotate(${pose.angle})`;
}

function sideView(index, hunt) {
  const [coat, dark] = cats[index];
  const start = hunt ? poses.stalk : poses.stand;
  const path = (key, attrs) => `<path class="cat-${key}" d="${start[key]}" ${attrs}/>`;
  const leg = (key, far) => `<g stroke-linecap="round" stroke-linejoin="round" fill="none" transform="translate(${far ? '9 -3' : '0 0'})">
    ${path(key, `stroke="${dark}" stroke-width="18"`)}
    ${path(key, `stroke="${far || index === 1 ? dark : coat}" stroke-width="14"`)}
  </g>`;
  return `<ellipse class="cat-ground" cx="107" cy="114" rx="89" ry="5" fill="#08050d" opacity=".4"/>
    <g transform="translate(50 ${hunt ? 83 : 55})">${tail(index, hunt ? 'M0 0Q-39 4-36-30' : 'M0 0C-35-8-6-52-30-42')}</g>
    ${leg('hind', true)}${leg('fore', true)}
    ${path('body', `fill="url(#pet-coat)" stroke="${dark}" stroke-width="2"`)}
    ${leg('hind', false)}${leg('fore', false)}
    <g class="cat-profile-head" transform="${headTransform(start)}">
      ${profileHead(index)}
    </g>`;
}

function interpolate(from, to) {
  const number = /-?\d+(?:\.\d+)?/g;
  const start = from.match(number).map(Number);
  const end = to.match(number).map(Number);
  return amount => {
    let i = 0;
    return from.replace(number, () => {
      const n = i++;
      return String(start[n] + (end[n] - start[n]) * amount);
    });
  };
}

function ease(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export function animateCat(pet, scene, duration) {
  if (scene !== 'stretch' && scene !== 'hunt') return;
  const hunt = scene === 'hunt';
  const [start, end] = hunt ? [poses.stalk, poses.leap] : [poses.stand, poses.stretch];
  const svg = pet.querySelector('svg');
  const head = svg.querySelector('.cat-profile-head');
  const moveHead = interpolate(headTransform(start), headTransform(end));
  const parts = ['body', 'hind', 'fore'].map(key => ({
    paths: svg.querySelectorAll(`.cat-${key}`),
    shape: interpolate(start[key], end[key]),
  }));
  const began = performance.now();
  let previous = 0;
  function frame(now) {
    if (!svg.isConnected) return;
    const time = (now - began) / duration;
    const amount = hunt
      ? ease((time - .76) / .17)
      : ease((time - .16) / .26) - ease((time - .61) / .24);
    if (amount !== previous) {
      for (const { paths, shape } of parts) {
        const d = shape(amount);
        for (const path of paths) path.setAttribute('d', d);
      }
      head.setAttribute('transform', moveHead(amount));
      previous = amount;
    }
    if (time < (hunt ? .93 : .85)) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

export function catScene(index, scene) {
  const view = scene === 'peek' ? '120 90' : scene === 'crest' ? '120 120' : '208 124';
  const art = scene === 'peek' ? peek(index) : scene === 'crest' ? seated(index) : sideView(index, scene === 'hunt');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${view}" aria-hidden="true">
    ${coatGradient(cats[index])}${art}
  </svg>`;
}
