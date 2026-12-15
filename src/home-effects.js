const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function locateTip(image) {
  const canvas = document.createElement('canvas');
  const width = canvas.width = image.naturalWidth;
  const height = canvas.height = image.naturalHeight;
  const context = canvas.getContext('2d');
  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, width, height).data;
  // All wand images point down and right before the card rotates them.
  for (let y = height - 1; y >= 0; y--) {
    for (let x = width - 1; x >= 0; x--) {
      if (pixels[(y * width + x) * 4 + 3] > 100) {
        return { x: (x + .5) / width, y: (y + .5) / height };
      }
    }
  }
}

const wandObserver = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    wandObserver.unobserve(target);
    target.classList.add('lit');
  }
}, { threshold: 0.5 });

export function lightWand(image) {
  wandObserver?.disconnect();
  if (!image) return;
  image.decode().then(() => {
    if (!image.isConnected) return;
    const frame = image.parentElement;
    const tip = locateTip(image);
    if (!tip) return;
    frame.style.setProperty('--tip-x', tip.x);
    frame.style.setProperty('--tip-y', tip.y);
    if (wandObserver) wandObserver.observe(frame);
    else frame.classList.add('lit');
  }).catch(() => {});
}

// The outlines follow each doorway in normalized image coordinates.
const doors = {
  gryffindor: 'M.337 .044H.46Q.5 -.03 .54 .044H.663V.864H.337Z',
  ravenclaw: 'M.373 .934L.376 .35Q.384 .13 .5 .036Q.616 .13 .624 .35L.627 .934Z',
  hufflepuff: 'M.309 .47a.189 .45 0 1 0 .378 0a.189 .45 0 1 0 -.378 0Z',
  slytherin: 'M.334 .89V.31Q.338 .08 .5 .008Q.662 .08 .666 .31V.89Z',
};

const entranceUrl = id => `./assets/houses/${id}-entrance.webp`;

export function prepareRoom(id) {
  if (reducedMotion.matches) return;
  new Image().src = entranceUrl(id);
  new Image().src = `./assets/houses/${id}.webp`;
}

export async function openRoom(id, hero) {
  if (reducedMotion.matches) return;
  const entrance = document.createElement('div');
  entrance.className = 'entrance';
  entrance.setAttribute('aria-hidden', 'true');
  const outline = doors[id];
  const panel = `<img src="${entranceUrl(id)}" alt="">`;
  entrance.innerHTML = `<svg width="0" height="0">
    <defs>
      <clipPath id="wall-cut" clipPathUnits="objectBoundingBox">
        <path clip-rule="evenodd" d="M0 0H1V1H0Z ${outline}"/>
      </clipPath>
      <clipPath id="door-cut" clipPathUnits="objectBoundingBox"><path d="${outline}"/></clipPath>
    </defs>
  </svg>
  <div class="entrance-scene">
    <div class="wall">${panel}</div>
    <div class="passage">
      <div class="door">${panel}</div>
      ${id === 'slytherin' ? `<div class="door">${panel}</div>` : ''}
    </div>
  </div>`;
  hero.classList.add('entering');
  hero.append(entrance);

  try {
    await Promise.all([...hero.querySelectorAll('img')].map(image => image.decode()));
    if (!hero.isConnected || reducedMotion.matches) return;
    hero.classList.add('opening');
    await Promise.all(entrance.getAnimations().map(animation => animation.finished));
  } catch {
    // Image errors and interrupted animations both fall back to the room.
  } finally {
    hero.classList.remove('entering', 'opening');
    entrance.remove();
  }
}
