import { showLetter, closeLetter } from './letter.js?v=17';

const dialog = document.getElementById('profile-dialog');
const button = document.getElementById('profile-button');
const label = document.getElementById('profile-label');
const close = document.getElementById('profile-close');
const title = document.getElementById('profile-title');
const description = document.getElementById('profile-description');
const error = document.getElementById('profile-error');
const form = document.getElementById('profile-form');
const input = document.getElementById('profile-name');
const detail = document.getElementById('profile-detail');
const salutation = document.getElementById('profile-title-choice');
const letterButton = document.getElementById('profile-letter');
const list = document.getElementById('profile-list');
const logout = document.getElementById('profile-logout');

close.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const { top, bottom, left, right } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    dialog.close();
  }
});
window.addEventListener('hashchange', () => dialog.close());

export function createProfiles(prefix, quizIds, onSwitch) {
  const profilesKey = prefix + 'profiles';
  const quizKey = (id, name) => name ? `${prefix}profile:${name}:${id}` : prefix + id;
  let copy;
  let { names, active, addresses } = readProfiles();

  function readProfiles() {
    let saved;
    try {
      saved = JSON.parse(localStorage.getItem(profilesKey));
    } catch {
      saved = null;
    }
    const names = Array.isArray(saved?.names) ? saved.names.filter(name => typeof name === 'string' && name.trim()) : [];
    const addresses = new Map(names.flatMap(name => {
      const address = saved.addresses?.[name];
      return typeof address?.detail === 'string' && ['miss', 'mr', 'none'].includes(address.title) ? [[name, address]] : [];
    }));
    return { names, active: names.includes(saved?.active) ? saved.active : null, addresses };
  }

  function update(strings) {
    copy = strings;
    label.textContent = active || (names.length ? copy.signIn : copy.signUp);
    button.title = active ? copy.profile : label.textContent;
    close.setAttribute('aria-label', copy.close);
    title.textContent = active || (names.length ? copy.chooseProfile : copy.createProfile);
    description.textContent = active ? copy.profileInfo : names.length ? copy.chooseProfileInfo : copy.newProfileInfo;
    document.getElementById('profile-name-label').textContent = copy.profileName;
    document.getElementById('profile-detail-label').textContent = copy.homeDetail;
    document.getElementById('profile-detail-help').textContent = copy.homeHelp;
    detail.placeholder = copy.homeExample;
    salutation.setAttribute('aria-label', copy.salutation);
    for (const option of salutation.options) option.textContent = copy.titles[option.value];
    form.querySelector('button').textContent = active ? copy.requestLetter : copy.createProfile;
    form.hidden = addresses.has(active);
    input.readOnly = Boolean(active);
    letterButton.hidden = !form.hidden;
    letterButton.textContent = copy.letter.title;
    logout.textContent = copy.signOut;
    logout.hidden = !active;
    list.hidden = Boolean(active);
  }

  function select(name, address = null) {
    const create = address && !active;
    const nextNames = create ? [...names, name] : names;
    const nextAddresses = new Map(addresses);
    if (address) nextAddresses.set(name, address);
    try {
      if (create) {
        for (const id of quizIds) {
          const guest = localStorage.getItem(quizKey(id, null));
          if (guest !== null) localStorage.setItem(quizKey(id, name), guest);
          else localStorage.removeItem(quizKey(id, name));
        }
      }
      localStorage.setItem(profilesKey, JSON.stringify({
        names: nextNames, active: name, addresses: Object.fromEntries(nextAddresses),
      }));
      if (create) {
        for (const id of quizIds) localStorage.removeItem(quizKey(id, null));
      }
    } catch {
      error.textContent = copy.storageError;
      return;
    }
    active = name;
    names = nextNames;
    addresses = nextAddresses;
    dialog.close();
    if (address) {
      update(copy);
      showLetter(copy, active, address);
    } else onSwitch();
  }

  letterButton.addEventListener('click', () => {
    dialog.close();
    showLetter(copy, active, addresses.get(active));
  });

  button.addEventListener('click', () => {
    error.textContent = '';
    input.value = active ?? '';
    detail.value = '';
    salutation.selectedIndex = 0;
    list.replaceChildren();
    if (!active) {
      for (const name of names) {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'button';
        item.dir = 'auto';
        item.textContent = name;
        item.addEventListener('click', () => select(name));
        list.append(item);
      }
    }
    dialog.showModal();
    if (!active) (list.firstElementChild ?? input).focus();
  });

  form.addEventListener('input', () => { error.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = active ?? input.value.normalize().trim().replace(/\s+/gu, ' ');
    if (!active && (!name || names.some(existing => existing.toLowerCase() === name.toLowerCase()))) {
      error.textContent = name ? copy.nameTaken : copy.nameRequired;
      input.focus();
      return;
    }
    const clue = detail.value.trim().replace(/\s+/gu, ' ');
    if (!clue) {
      error.textContent = copy.homeRequired;
      detail.focus();
      return;
    }
    select(name, { title: salutation.value, detail: clue });
  });
  logout.addEventListener('click', () => select(null));
  window.addEventListener('storage', event => {
    if (event.key !== profilesKey && event.key !== null) return;
    ({ names, active, addresses } = readProfiles());
    closeLetter();
    dialog.close();
    onSwitch();
  });

  return { update, key: id => quizKey(id, active) };
}
