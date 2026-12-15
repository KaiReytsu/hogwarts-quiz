import { coatGradient, pair, toad, toads } from './pet-art.js?v=25';
import { animateFrames, ease } from './pet-motion.js';

function gaze(iris) {
  return pair(`<g transform="translate(36 31)">
    <circle r="16" fill="#21121d"/>
    <circle r="14.5" fill="${iris}"/>
    <g class="toad-rings" clip-path="url(#toad-iris)">
      <circle r="15" fill="#ffc149"/>
      <g fill="none" stroke="#812622" stroke-width="2.3">
        <circle/><circle/><circle/><circle/>
      </g>
    </g>
    <ellipse class="toad-pupil" rx="8" ry="7" fill="#210f19"/>
    <circle cx="-5" cy="-6" r="2" fill="#fffbd7"/>
  </g>`);
}

const tongue = `<g class="tongue-stroke" fill="none" stroke-linecap="round">
  <path stroke="#67203c" stroke-width="8"/>
  <path stroke="#fa7082" stroke-width="5.6"/>
  <path stroke="#ffd4cc" stroke-width="1.3" transform="translate(0 -1.5)"/>
  <ellipse rx="7" ry="4.6" fill="#ff8791" stroke="#872943" stroke-width="1.7"/>
</g>`;

export function toadScene(choice, scene) {
  const index = choice - 10;
  const colors = toads[index];
  const peek = scene === 'peek';
  const frog = toad(index, colors, peek ? gaze(colors[3]) : undefined);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 ${peek ? 53 : 100}" aria-hidden="true">
    ${coatGradient(colors)}
    ${peek ? '<defs><clipPath id="toad-iris"><circle r="14.5"/></clipPath></defs>'
      : '<ellipse class="toad-shadow" cx="60" cy="91" rx="46" ry="6" fill="#08050d" opacity=".42"/>'}
    <g class="toad-body">${frog}</g>
    ${scene === 'tongue' ? tongue : ''}
    ${scene === 'bump' ? '<path class="toad-impact" d="M6 -11L13 -23M12 -3L27 -7M10 6L23 14" stroke="#ffe8a5" stroke-width="4" stroke-linecap="round"/>' : ''}
  </svg>`;
}

function peekFrame(svg) {
  const body = svg.querySelector('.toad-body');
  const rings = svg.querySelectorAll('.toad-rings');
  const circles = svg.querySelectorAll('.toad-rings > g > circle');
  const pupils = svg.querySelectorAll('.toad-pupil');
  return t => {
    const rise = ease(t, 0, .24) - ease(t, .79, 1);
    const focus = ease(t, .22, .32) - ease(t, .72, .81);
    const wave = Math.sin(2 * Math.PI * t * 7);
    body.setAttribute('transform', `translate(0 ${56 * (1 - rise)})`);
    pupils.forEach(pupil => {
      pupil.setAttribute('rx', 8 + (3 + wave) * focus);
      pupil.setAttribute('ry', 7 - (3.4 + wave) * focus);
    });
    for (const group of rings) {
      group.setAttribute('opacity', focus);
      group.setAttribute('transform', `rotate(${wave * 16}) scale(1 ${.94 + wave * .06})`);
    }
    circles.forEach((ring, i) => ring.setAttribute('r', 5 * (i % 4 + (t * 9) % 1)));
  };
}

function tongueFrame(svg, { targetX, targetY, strike, duration }) {
  const head = svg.querySelector('.pet-head');
  const mouth = svg.querySelector('.toad-mouth');
  const pupils = svg.querySelectorAll('.pet-pupil');
  const tongue = svg.querySelector('.tongue-stroke');
  const lines = tongue.querySelectorAll('path');
  const tip = tongue.querySelector('ellipse');
  const angle = Math.atan2(targetY - 31, targetX - 60);
  return t => {
    const time = t * duration - strike;
    const look = ease(t, .05, .24) - ease(time, 510, 940);
    const lean = 6 * look - 6 * (ease(time, -650, -360) - ease(time, -360, -150));
    const open = ease(time, -390, -230) - ease(time, 360, 500);
    const reach = ease(time, -250, -60) - ease(time, 80, 380);
    head.setAttribute('transform', `translate(${lean} 0)`);
    for (const pupil of pupils) {
      pupil.setAttribute('transform', `translate(${3.4 * look * Math.cos(angle)} ${2 * look * Math.sin(angle)})`);
    }
    mouth.setAttribute('fill', '#48202c');
    mouth.setAttribute('d', `M30 49Q60 ${62 + 8 * open} 90 49Q60 ${62 - 9 * open} 30 49Z`);
    const x = 70 + lean;
    const endX = x + (targetX - x) * reach;
    const endY = 55 + (targetY - 55) * reach;
    const sag = 42 * reach * (1 - reach);
    const curve = `M${x} 55Q${(x + endX) / 2} ${(55 + endY) / 2 + sag} ${endX} ${endY}`;
    tongue.setAttribute('opacity', Math.min(1, reach * 9));
    for (const line of lines) line.setAttribute('d', curve);
    tip.setAttribute('transform', `translate(${endX} ${endY}) rotate(${angle * 180 / Math.PI})`);
  };
}

function jumpFrame(svg, { scene, distance, lift, hopHeight }) {
  const bump = scene === 'bump';
  const body = svg.querySelector('.toad-body');
  const shadow = svg.querySelector('.toad-shadow');
  const arms = svg.querySelectorAll('.toad-arm');
  const legs = svg.querySelectorAll('.toad-leg');
  const pupils = svg.querySelectorAll('.pet-pupil');
  const impact = svg.querySelector('.toad-impact');
  const progress = (t, start, end) => Math.min(1, Math.max(0, (t - start) / (end - start)));
  return t => {
    const out = progress(t, .2, .38);
    const back = bump ? progress(t, .43, .61) : progress(t, .62, .8);
    const arc = p => 4 * p * (1 - p);
    const air = arc(out) + arc(back);
    const press = (a, b, c) => ease(t, a, b) - ease(t, b, c);
    const hit = bump ? press(.37, .4, .47) : 0;
    const crouch = press(.12, .2, .25) + (bump ? press(.59, .63, .73)
      : press(.36, .4, .47) + press(.54, .62, .67) + press(.78, .82, .9));
    const x = distance * (out - back);
    const y = bump ? lift * (out - back * back) + 35 * arc(out) + 15 * arc(back) : hopHeight * air;
    const turn = bump ? 1 - ease(t, .4, .53) : 1 - 2 * ease(t, .44, .54);
    const tilt = bump ? 18 * arc(out) - 36 * arc(back) : 16 * turn * air;
    const sx = 1 + .15 * crouch - .09 * air - .23 * hit;
    const sy = 1 - .25 * crouch + .12 * air + .12 * hit;
    body.setAttribute('transform', `translate(${60 + x} ${91 - y}) rotate(${tilt}) scale(${sx} ${sy}) translate(-60 -91)`);
    for (const arm of arms) arm.setAttribute('transform', `rotate(${46 * air} 33 59)`);
    for (const leg of legs) leg.setAttribute('transform', `rotate(${-32 * air} 42 60)`);
    for (const pupil of pupils) pupil.setAttribute('transform', `translate(${3 * turn} ${-2 * arc(out)})`);
    shadow.setAttribute('cx', 60 + x);
    shadow.setAttribute('rx', 46 - .2 * y);
    shadow.setAttribute('opacity', Math.max(.08, .42 - .003 * y));
    if (impact) {
      impact.setAttribute('transform', `translate(${94 + distance} ${45 - lift}) scale(${.6 + ease(t, .37, .49)})`);
      impact.setAttribute('opacity', press(.37, .4, .49));
    }
  };
}

export function animateToad(pet, spot, duration) {
  const svg = pet.querySelector('svg');
  const frames = { peek: peekFrame, tongue: tongueFrame, hops: jumpFrame, bump: jumpFrame };
  animateFrames(svg, duration, frames[spot.scene](svg, spot));
}
