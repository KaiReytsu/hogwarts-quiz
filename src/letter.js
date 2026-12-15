const post = document.getElementById('owl-post');
const close = document.getElementById('post-close');
const envelope = document.getElementById('envelope');
const letter = document.getElementById('admission');
const hint = document.getElementById('post-hint');
const heading = document.getElementById('post-heading');
let opening;

function browserName() {
  const agent = navigator.userAgent;
  const browsers = [
    [/YaBrowser/i, 'Yandex Browser'],
    [/Edg(e|A|iOS)?\//i, 'Microsoft Edge'],
    [/OPR\/|OPiOS\/|Opera/i, 'Opera'],
    [/SamsungBrowser/i, 'Samsung Internet'],
    [/Firefox|FxiOS/i, 'Mozilla Firefox'],
    [/Vivaldi/i, 'Vivaldi'],
    [/Chrome|CriOS/i, 'Google Chrome'],
    [/Safari/i, 'Safari'],
  ];
  if (navigator.brave) return 'Brave';
  return browsers.find(([pattern]) => pattern.test(agent))?.[1] ?? '';
}

function resetOpening() {
  clearTimeout(opening);
  envelope.classList.remove('opening');
}

export function closeLetter() {
  resetOpening();
  if (post.open) post.close();
}

close.addEventListener('click', closeLetter);
window.addEventListener('hashchange', closeLetter);
post.addEventListener('close', resetOpening);
post.addEventListener('click', event => {
  if (event.target !== post) return;
  const rect = post.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) closeLetter();
});

function readLetter() {
  envelope.hidden = true;
  hint.hidden = true;
  heading.textContent = letter.getAttribute('aria-label');
  letter.hidden = false;
  post.scrollTop = 0;
  letter.focus({ preventScroll: true });
}

envelope.addEventListener('click', () => {
  if (envelope.classList.contains('opening')) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    readLetter();
    return;
  }
  envelope.classList.add('opening');
  opening = setTimeout(readLetter, 1600);
});

export function showLetter(copy, name, { title, detail }) {
  resetOpening();
  const text = copy.letter;
  const recipient = title === 'none' ? name : `${copy.titles[title]} ${name}`;
  const fields = {
    'post-recipient': recipient,
    'post-detail': text.homeClue(detail),
    'post-street': text.street,
    'post-browser': browserName() || text.browser,
    'school-name': text.school,
    'school-head': text.head,
    'letter-greeting': text.greeting(title, name),
    'letter-offer': text.offer,
    'letter-term': text.term,
    'letter-reply': text.reply,
    'letter-regards': text.regards,
    'letter-signature': text.signature,
    'letter-role': text.role,
  };
  for (const [id, value] of Object.entries(fields)) document.getElementById(id).textContent = value;
  heading.textContent = text.heading;
  close.setAttribute('aria-label', copy.close);
  hint.textContent = text.hint;
  letter.setAttribute('aria-label', text.title);
  letter.hidden = true;
  envelope.hidden = false;
  hint.hidden = false;
  post.showModal();
  post.scrollTop = 0;
  envelope.focus({ preventScroll: true });
}
