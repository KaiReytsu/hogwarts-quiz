const facingRight = new Set(`aardvark abraxan-winged-horse adder badger bay-stallion beagle black-and-white-cat
  black-swan bloodhound brown-bear brown-owl buffalo buzzard calico-cat capuchin-monkey cheetah chestnut-mare
  chestnut-stallion chow-dog dapple-grey-mare doe dolphin dun-stallion eagle elephant field-mouse fox-terrier
  ginger-cat great-grey-owl greyhound hippogriff hummingbird leopard mongrel-dog newfoundland
  orca oryx pheasant polar-bear polecat rattlesnake raven robin russian-blue-cat salmon seal stoat vole white-mare wild-boar
  wood-mouse`.split(/\s+/));

function surface(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

export function positionPatronus(image) {
  if (!image.complete) {
    image.addEventListener('load', () => positionPatronus(image), { once: true });
    return;
  }
  if (!image.naturalWidth) return;
  const name = image.src.split('/').pop().replace('.png', '');
  const direction = facingRight.has(name) ? 1 : -1;
  const width = 256, height = 202;
  const ctx = surface(width, height).getContext('2d');
  if (direction < 0) ctx.setTransform(-1, 0, 0, 1, width, 0);
  ctx.drawImage(image, 0, 0, width, height);
  const pixels = ctx.getImageData(0, 0, width, height).data;
  let left = width, right = 0, top = height, bottom = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 128) continue;
    const x = i / 4 % width;
    const y = Math.floor(i / 4 / width);
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
  if (right < left || bottom < top) return;
  const w = right - left + 1, h = bottom - top + 1;
  const cx = left + w / 2, cy = top + h / 2;
  const portrait = image.closest('.patronus-portrait');
  if (portrait) portrait.style.aspectRatio = `${w} / ${h}`;
  const style = image.style;
  style.setProperty('--direction', direction);
  style.setProperty('--width', `${(portrait ? 92 : 76) * width / w}cqw`);
  style.setProperty('--height', `${(portrait ? 89 : 85) * width / h}cqh`);
  style.setProperty('--offset', `${-100 * cx / width}% ${-100 * cy / height}%`);
}
