import { petArtwork } from './pet-art.js?v=25';
import { animateCat, catScene } from './cat-scenes.js?v=25';
import { animateOwl, owlScene } from './owl-scenes.js?v=25';
import { animateToad, toadScene } from './toad-scenes.js?v=26';

export const petQuestion = 24;
export const quizPet = house => house.answers[petQuestion] ?? house.submitted?.[petQuestion];
const visitTime = 4600;
const durations = { peek: 4400, crest: 3200, hunt: 2100, drop: 3400, watch: 3900, bump: 3300 };
const scenes = { cat: catScene, owl: owlScene, toad: toadScene };
const desktopQuery = '(min-width: 961px) and (hover: hover) and (pointer: fine)';
let timer;
let visitor;

function peekSpot(card, hero, heading, mobile, kind) {
  const box = card.getBoundingClientRect();
  const top = Math.max(0, hero.bottom);
  const count = heading.querySelector('p').getBoundingClientRect();
  const title = heading.querySelector('h2').getBoundingClientRect();
  const leftEdge = Math.max(box.left + 12, title.right + 5, mobile && count.left < box.right ? count.right + 5 : 0);
  const rightEdge = mobile ? box.right - 8 : Math.min(box.right - 12, count.left - 5);
  const edge = { owl: 54, cat: 76, toad: 53 }[kind];
  const size = Math.min(mobile ? 90 : 108, (box.top - top - 4) * 120 / edge, rightEdge - leftEdge);
  if (size < 65 || box.top + 12 > window.innerHeight) return;
  return {
    host: card, scene: 'peek', size, top: -size * edge / 120 - card.clientTop,
    left: leftEdge - box.left + Math.random() * (rightEdge - leftEdge - size),
  };
}

function wandSpot(frame, kind) {
  const host = frame.parentElement;
  const box = host.getBoundingClientRect();
  if (box.top < 0 || box.bottom > window.innerHeight) return;
  const bounds = frame.getBoundingClientRect();
  const style = getComputedStyle(frame.querySelector('img'));
  const matrix = new DOMMatrixReadOnly(style.transform);
  const dx = (Number(frame.style.getPropertyValue('--tip-x')) - .5) * parseFloat(style.width);
  const dy = (Number(frame.style.getPropertyValue('--tip-y')) - .5) * parseFloat(style.height);
  const tipX = bounds.left - box.left + bounds.width / 2 + matrix.a * dx + matrix.c * dy;
  const tipY = bounds.top - box.top + bounds.height / 2 + matrix.b * dx + matrix.d * dy;
  const left = 2;
  const bottom = 1;
  const pulse = frame.getAnimations?.({ subtree: true }).find(animation => animation.animationName === 'wand-pulse');
  const pulseTime = pulse?.currentTime ?? 0;
  if (kind === 'toad') {
    const size = Math.min(98, box.width * .32, (box.height - 2) * 1.2);
    // Aim for the next pulse maximum after at least 1.5 seconds of watching.
    const strike = 1500 + (2100 - pulseTime % 2400 + 2400) % 2400;
    return { host, scene: 'tongue', left, bottom, size, facing: 1, strike, duration: strike + 1100,
      targetX: (tipX - left) * 120 / size, targetY: 100 + (tipY - box.height + bottom) * 120 / size };
  }
  if (kind === 'owl') {
    const size = Math.min(90, box.width * .29, box.height - 2);
    return {
      host, scene: 'watch', left, bottom, size, facing: 1, pulseTime, tipX, tipY,
      eyeX: left + size / 2, eyeY: box.height - bottom - size * 79 / 120,
    };
  }
  const size = Math.min(112, box.width * .37, box.height * 1.6);
  return {
    host, scene: 'hunt', left, bottom, size, facing: 1, pulseTime,
    // The extended forepaw ends at (187, 40) in the 208 by 124 viewBox.
    jumpX: tipX - left - size * 187 / 208,
    jumpY: tipY - (box.height - bottom - size * (124 - 40) / 208),
  };
}

function spots(app, kind, mobile) {
  const options = [];
  const owl = kind === 'owl';
  function add(host, left, bottom, size) {
    const rect = host.getBoundingClientRect();
    const feet = rect.bottom - bottom;
    if (size < 42 || feet > window.innerHeight + 4 || feet - size < -4) return;
    options.push({ host, left, bottom, size });
  }

  const hero = app.querySelector('.hero');
  const box = hero.getBoundingClientRect();
  const heading = hero.querySelector('h1').getBoundingClientRect();
  const description = hero.querySelector('p').getBoundingClientRect();
  const size = Math.min(115, Math.max(70, box.width * .115));
  const start = Math.max(heading.right, description.right) - box.left + 12;
  const end = box.width - size - 16;
  if (start <= end) {
    add(hero, end, 2, size);
    if (end - start > size) add(hero, start + (end - start) * .28, 2, size);
  } else {
    const topSize = Math.min(size, heading.top - box.top - 14);
    for (const left of [14, box.width - topSize - 14]) {
      add(hero, left, box.height - topSize - 6, topSize);
    }
  }

  if (kind) {
    const sorted = document.documentElement.dataset.theme !== 'hogwarts';
    if (sorted && kind === 'toad') {
      const above = mobile && box.width - start - 16 < 140;
      const minLeft = above ? 14 : start;
      const span = box.width - minLeft - 16;
      const clearance = above ? Math.min(heading.top - box.top - 12, size * 1.8) : box.height - 2;
      const width = Math.min(103, size, span / 2.5, clearance / 1.4);
      const bottom = above ? box.height - clearance - 6 : 2;
      const feet = box.bottom - bottom;
      if (width >= 45 && feet <= window.innerHeight && feet - Math.min(clearance, width * 1.8) >= 0) {
        const distance = Math.min(width * 2.5, span - width);
        const facing = Math.random() < .5 ? 1 : -1;
        const origin = minLeft + Math.random() * (span - width - distance);
        const hopHeight = Math.min(94, (clearance / width - 1) * 120);
        options.push({ host: hero, scene: 'hops', size: width, bottom, facing, hopHeight,
          left: origin + (facing === 1 ? 0 : distance), distance: distance * 120 / width });
      }
    } else if (sorted) {
      const above = mobile && box.width - start - 16 < 128;
      const aspect = owl ? 288 / 120 : 208 / 124;
      const width = above
        ? Math.min(owl ? 208 : 166, box.width * (owl ? .68 : .5), (heading.top - box.top - 12) * aspect)
        : Math.min(owl ? 264 : 196, box.width - start - 16);
      const bottom = above ? box.height - 6 - width / aspect : 1;
      const feet = box.bottom - bottom;
      if (width >= (above ? 96 : 128) && feet <= window.innerHeight && feet - width / aspect >= 0) {
        const minLeft = above ? 14 : start;
        const left = minLeft + Math.random() * (box.width - minLeft - width - 16);
        options.push({ host: hero, scene: owl ? 'spread' : 'stretch', size: width, bottom, left,
          facing: left + width / 2 < box.width / 2 ? 1 : -1 });
      }
    }
    const section = app.querySelector('.section-heading');
    const cards = mobile ? '[data-quiz-id="house"]' : '[data-quiz-id="wand"], [data-quiz-id="patronus"]';
    for (const card of app.querySelectorAll(cards)) {
      const peek = peekSpot(card, box, section, mobile, kind);
      if (peek) options.push(peek);
    }
    const wand = app.querySelector('.wand-card .wand-illustration.lit');
    const byWand = wand && wandSpot(wand, kind);
    if (byWand) options.push(byWand);
  }

  for (const picture of app.querySelectorAll('.card-picture')) {
    if (picture.querySelector('.patronus-art')) continue;
    if (kind && !picture.closest('[data-quiz-id="house"]')) continue;
    const { width, height, top, bottom } = picture.getBoundingClientRect();
    const middle = picture.querySelector('.house-crest, .sigil-box');
    const keepClear = middle?.getBoundingClientRect().width ?? 136;
    if (owl) {
      const size = Math.min(91, height * .78, (width - keepClear) / 2 - 7);
      if (size >= 46 && top >= 0 && bottom <= window.innerHeight) {
        for (const left of [0, width - size]) {
          options.push({ host: picture, scene: 'drop', size, height: height - 4, bottom: 1, left });
        }
      }
      continue;
    }
    const crest = kind && picture.querySelector('.house-crest');
    if (crest && kind === 'toad') {
      const gap = (width - keepClear) / 2;
      const size = Math.min(85, gap - 5, height * .59);
      if (size >= 45 && top >= 0 && bottom <= window.innerHeight) {
        const distance = (gap + keepClear * .16) * 120 / size - 94;
        const lift = height * 60 / size - 40;
        for (const facing of [1, -1]) {
          options.push({ host: picture, scene: 'bump', size, bottom: 1, facing, distance, lift,
            left: facing === 1 ? 0 : width - size });
        }
      }
      continue;
    }
    const side = Math.min(crest ? 96 : 74, height - 4, (width - keepClear) / 2 - 7);
    if (crest) {
      const bottom = Math.max(0, height / 2 - side * .7);
      const left = (width - keepClear) / 2 - side - 5;
      const feet = picture.getBoundingClientRect().bottom - bottom;
      if (side >= 46 && feet <= window.innerHeight && feet - side >= 0) {
        options.push({ host: picture, scene: 'crest', size: side, bottom, left, facing: 1 },
          { host: picture, scene: 'crest', size: side, bottom, left: width - side - left, facing: -1 });
      }
      continue;
    }
    add(picture, 0, 0, side);
    add(picture, width - side, 0, side);
  }
  return options;
}

function chooseSpot(available, previous) {
  const otherHosts = available.filter(spot => spot.host !== previous?.host);
  const alternatives = available.filter(spot => spot.host !== previous?.host || spot.left !== previous.left);
  const pool = otherHosts.length ? otherHosts : alternatives.length ? alternatives : available;
  return pool[Math.floor(Math.random() * pool.length)];
}

function chooseScene(options, seen, previous) {
  const key = spot => spot.scene === 'peek' ? spot.host.dataset.quizId : spot.scene ?? 'sit';
  let pool = options.filter(spot => !seen.has(key(spot)));
  if (!pool.length) {
    seen.clear();
    pool = options;
  }
  const zone = spot => spot.host.closest('.quiz-card') ?? spot.host;
  const elsewhere = previous && pool.filter(spot => zone(spot) !== zone(previous));
  if (elsewhere?.length) pool = elsewhere;
  const spot = pool[Math.floor(Math.random() * pool.length)];
  seen.add(key(spot));
  return spot;
}

export function updatePet(app, house, labels) {
  clearTimeout(timer);
  visitor?.remove();
  visitor = null;
  if (!app.querySelector('.hero')) return;
  const choice = house.manualPet ?? quizPet(house);
  const artwork = Number.isInteger(choice) ? petArtwork(choice) : null;
  app.querySelector('.section-heading')?.classList.toggle('with-peeking-pet', Boolean(artwork));
  if (!artwork) return;

  const { kind, image } = artwork;
  const pet = document.createElement('span');
  pet.setAttribute('role', 'img');
  pet.setAttribute('aria-label', labels[petQuestion][1][choice]);
  visitor = pet;
  const seen = new Set();
  let previous;

  function visit() {
    const blocked = document.hidden || document.querySelector('dialog[open], .settings[open], .hero.entering');
    const desktop = window.matchMedia?.(desktopQuery).matches;
    const animated = window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches;
    const available = blocked ? [] : spots(app, animated ? kind : null, !desktop);
    if (!available.length) {
      timer = setTimeout(visit, 1200);
      return;
    }
    const spot = animated ? chooseScene(available, seen, previous) : chooseSpot(available, previous);
    previous = spot;
    const { host, left, bottom, size, scene } = spot;
    const duration = spot.duration ?? durations[scene] ?? visitTime;
    pet.className = `pet-visitor pet-${kind}${scene ? ' ' + kind + '-' + scene : ''}`;
    pet.innerHTML = scene ? scenes[kind](choice, scene) : image;
    pet.style.left = `${left}px`;
    pet.style.top = spot.top == null ? 'auto' : `${spot.top}px`;
    pet.style.bottom = bottom == null ? 'auto' : `${bottom}px`;
    pet.style.width = `${size}px`;
    pet.style.height = spot.height == null ? 'auto' : `${spot.height}px`;
    pet.style.setProperty('--visit-time', `${duration}ms`);
    pet.style.setProperty('--facing', spot.facing ?? (left < host.clientWidth / 2 ? -1 : 1));
    if (spot.pulseTime != null) {
      pet.style.setProperty('--pulse-delay', `-${spot.pulseTime}ms`);
    }
    if (scene === 'hunt') {
      pet.style.setProperty('--jump-x', `${spot.jumpX}px`);
      pet.style.setProperty('--jump-y', `${spot.jumpY}px`);
    }
    host.append(pet);
    if (scene && kind === 'owl') animateOwl(pet, spot, duration);
    else if (scene && kind === 'toad') animateToad(pet, spot, duration);
    else if (scene) animateCat(pet, scene, duration);
    timer = setTimeout(() => {
      pet.remove();
      timer = setTimeout(visit, animated ? 4100 + Math.random() * 3400 : 7000 + Math.random() * 6000);
    }, duration);
  }

  timer = setTimeout(visit, 1500);
}
