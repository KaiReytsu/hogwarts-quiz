import { houseQuestions, patronusQuestions, wandQuestions } from './questions.js?v=10';
import { englishQuestions } from './questions.en.js?v=29';
import { houses, savedHouseChoice, scoreHouse, resolvePatronus, scoreWand } from './scoring.js?v=30';
import { patronusCategories } from './scoring-data.js';
import { patronusProfiles } from './patronus-profiles.js';
import { adminPage, manualResult, previewPanel, readPanel } from './admin.js?v=26';
import { locales } from './locales.js?v=30';
import { createProfiles } from './profile.js?v=17';
import { wandImagePath } from './wand-image.js?v=9';
import { wandProfile } from './wand-profiles.js';
import { lightWand, prepareRoom, openRoom } from './home-effects.js?v=6';
import { positionPatronus } from './patronus-card.js?v=8';
import { petQuestion, updatePet } from './pet.js?v=26';

const questions = {
  en: englishQuestions,
  ru: { house: houseQuestions, patronus: patronusQuestions, wand: wandQuestions },
};
const quizIds = Object.keys(questions.ru);
const localAdmin = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
const storagePrefix = 'hogwarts-quiz:v1:';
const languageKey = `${storagePrefix}language`;
const unitKey = `${storagePrefix}unit`;
const app = document.getElementById('app');
const settings = document.getElementById('settings');
const settingsToggle = settings.querySelector('summary');
const settingsForm = document.getElementById('settings-form');
const centimeters = Object.fromEntries(Object.keys(locales).map(locale => [
  locale, new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
]));
let language = readLanguage();
let copy = locales[language];
let unit = readUnit();
const arrow = (direction = '') => `<span class="arrow ${direction}" aria-hidden="true"></span>`;
const sigil = id => `<span class="sigil-box" data-quiz="${id}" aria-hidden="true"><span class="sigil sigil-${id}"></span></span>`;
const patronusName = name => copy.patronusNames?.[name] ?? name;
function patronusImage(name) {
  const slug = name.toLowerCase().replace(/\./g, '').replace(/ /g, '-');
  return `<img class="patronus-image" src="./assets/patronuses/${slug}.png" alt="${patronusName(name)}">`;
}

function activePatronus() {
  const { manual, submitted, tieChoices } = state.patronus;
  return manual ? { name: manual } : resolvePatronus(submitted, tieChoices);
}

function lengthLabel(inches) {
  const fraction = ['', '¼', '½', '¾'][(inches % 1) * 4];
  const number = unit === 'cm'
    ? centimeters[language].format(Math.round(inches * 254) / 100)
    : `${Math.floor(inches)}${fraction}`;
  return copy.wandLength(number, unit, inches);
}

function houseCrest(id) {
  return `<img class="house-crest" src="./assets/houses/${id}.svg" alt="${copy.crest(copy.houses[id].name)}">`;
}

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function readLanguage() {
  const saved = readPreference(languageKey);
  const supported = Object.keys(locales);
  if (supported.includes(saved)) return saved;
  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  return preferences.map(preference => preference.split('-')[0]).find(code => supported.includes(code)) ?? 'en';
}

function readUnit() {
  const saved = readPreference(unitKey);
  if (Object.keys(copy.units).includes(saved)) return saved;
  return language === 'ru' ? 'cm' : 'in';
}

function updateSettings() {
  settingsToggle.title = copy.settings;
  settingsToggle.setAttribute('aria-label', copy.settings);
  document.getElementById('settings-title').textContent = copy.settings;
  document.getElementById('language-label').textContent = copy.languageLabel;
  document.getElementById('unit-label').textContent = copy.unitLabel;
  document.getElementById('unit-cm').textContent = copy.units.cm;
  document.getElementById('unit-in').textContent = copy.units.in;
  settingsForm.elements.language.value = language;
  settingsForm.elements.unit.value = unit;
}

function readState(id) {
  const bank = questions.ru[id];
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(profiles.key(id)));
  } catch {
    saved = null;
  }
  const answers = bank.map(([, options], index) => {
    const answer = saved?.answers?.[index];
    return Number.isInteger(answer) && answer >= 0 && answer < options.length ? answer : null;
  });
  const submitted = saved?.submitted;
  const validSubmission = Array.isArray(submitted) && submitted.length === bank.length
    && bank.every(([, options], index) => (
      Number.isInteger(submitted[index]) && submitted[index] >= 0 && submitted[index] < options.length
    ));
  const last = Number.isInteger(saved?.index) ? saved.index : 0;
  const firstUnanswered = answers.indexOf(null);
  return {
    answers,
    index: Math.min(Math.max(0, last), firstUnanswered < 0 ? bank.length - 1 : firstUnanswered),
    submitted: validSubmission ? submitted : null,
    finished: Boolean(validSubmission && saved.finished),
    houseChoice: id === 'house' && validSubmission ? savedHouseChoice(saved) : null,
    tieChoices: Array.isArray(saved?.tieChoices) ? saved.tieChoices : [],
    manual: manualResult(id, saved?.manual),
    manualPet: id === 'house' ? manualResult('pet', saved?.manualPet) : undefined,
  };
}

const profiles = createProfiles(storagePrefix, quizIds, () => {
  for (const id of quizIds) state[id] = readState(id);
  history.replaceState(null, '', location.pathname + location.search);
  render({ moveFocus: true });
});
const state = Object.fromEntries(quizIds.map(id => [id, readState(id)]));

function saveState(id) {
  try {
    localStorage.setItem(profiles.key(id), JSON.stringify(state[id]));
  } catch {
    return;
  }
}

function activeHouse() {
  return state.house.manual ?? state.house.houseChoice;
}

function updateTheme(houseId) {
  document.documentElement.dataset.theme = houseId ?? 'hogwarts';
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement)
    .getPropertyValue('--background').trim();
}

function wandDetails(answers) {
  const wand = state.wand.manual ?? scoreWand(answers);
  const { wood, core, inches, flexibility } = wand;
  const term = value => copy.wandTerms?.[value] ?? value;
  return {
    wand,
    title: term(wood),
    description: copy.coreSummary(term(core)),
    illustration: `<div class="wand-illustration">
      <img src="${wandImagePath(wand)}" width="310" height="310" alt="${copy.quizzes.wand.title}">
    </div>`,
    extra: `<dl class="card-specs">
      <div><dt>${copy.length}</dt><dd>${lengthLabel(inches)}</dd></div>
      <div><dt>${copy.flexibility}</dt><dd>${term(flexibility)}</dd></div>
    </dl>`,
  };
}

function cardResult(id, houseId) {
  const { finished, manual, submitted } = state[id];
  if (!finished && !manual) return null;
  if (id === 'house' && houseId) {
    const house = copy.houses[houseId];
    return { title: house.name, description: house.motto, illustration: houseCrest(houseId) };
  }
  if (id === 'patronus') {
    const { name } = activePatronus();
    if (name) return {
      title: patronusName(name),
      description: patronusProfiles[name][language].qualities,
      illustration: `<div class="patronus-art">${patronusImage(name)}</div>`,
    };
  }
  if (id === 'wand') return wandDetails(submitted);
  return null;
}

function quizCard(id, result) {
  const { answers, finished } = state[id];
  const answered = answers.filter(answer => answer !== null).length;
  const { title, description, illustration, extra = '' } = result ?? copy.quizzes[id];
  const category = result ? copy.categories[id] : copy.questionCount(answers.length);
  const status = result ? copy.details[id] : finished ? copy.settleTie
    : answered ? copy.resume(answered, answers.length) : copy.takeQuiz;
  const address = result || finished ? `#${id}/result` : `#${id}`;
  return `<a class="quiz-card ${result ? id + '-card' : 'pending-card'}" data-quiz-id="${id}" href="${address}">
    <div class="card-copy">
      <span class="card-category">${category}</span>
      <h3>${title}</h3>
      <p>${description}</p>
    </div>
    <div class="card-art">
      <div class="card-picture" aria-hidden="true">${illustration ?? sigil(id)}</div>
      ${extra}
    </div>
    <span class="card-bottom"><span>${status}</span>${arrow()}</span>
  </a>`;
}

function homePage(houseId) {
  const results = quizIds.map(id => cardResult(id, houseId));
  const completed = results.filter(Boolean).length;
  const allDone = completed === quizIds.length;
  const heading = allDone ? copy.resultsHeading : completed ? copy.mixedHeading : copy.quizzesHeading;
  const house = copy.houses[houseId];
  const [title, subtitle] = house ? copy.roomTitle(house) : copy.heroTitle;
  const heroHeading = house && language === 'en'
    ? `<em>${title}</em><br>${subtitle}` : `${title}<br><em>${subtitle}</em>`;
  const image = house ? `houses/${houseId}` : 'twilight-abbey';
  return `<section class="hero" aria-labelledby="page-title">
    <img class="hero-image" src="./assets/${image}.webp" alt="">
    <div class="hero-content">
      <h1 id="page-title" tabindex="-1">${heroHeading}</h1>
      <p>${house ? house.room : copy.heroDescription}</p>
    </div>
  </section>
  <section class="quests" id="quizzes" aria-labelledby="quizzes-title">
    <div class="section-heading">
      <h2 id="quizzes-title" tabindex="-1">${heading}</h2>
      <p>${copy.completed(completed, quizIds.length)}</p>
    </div>
    <div class="card-grid">${quizIds.map((id, i) => quizCard(id, results[i])).join('')}</div>
  </section>
  <footer class="references">
    <span>${copy.fanMade}</span>
    <div>
      <a href="https://wizardmore.com/resources/" target="_blank" rel="noopener noreferrer">${copy.scoringReferences}</a>
      ${localAdmin ? `<a href="#admin">${copy.admin}</a>` : ''}
    </div>
  </footer>`;
}

function frame(content, className = '') {
  return `<section class="flow ${className}">
    <a class="back-link" href="#quizzes">${arrow('arrow-back')} ${copy.allQuizzes}</a>
    <div class="flow-panel">${content}</div>
  </section>`;
}

function renderOption(option, index, checked) {
  return `<label class="option">
    <input type="radio" name="choice" value="${index}" ${checked ? 'checked' : ''} required>
    <span>${option}</span>
  </label>`;
}

function quizPage(id) {
  const { title } = copy.quizzes[id];
  const bank = questions[language][id];
  const { index, answers, submitted } = state[id];
  const [prompt, options] = bank[index];
  const answered = answers.filter(answer => answer !== null).length;
  const isLast = index === bank.length - 1;
  const instruction = id === 'patronus' && index === 0
    ? `<p class="quiz-instruction">${copy.patronusInstruction}</p>` : '';

  return frame(`<div class="quiz-header">
    ${sigil(id)}
    <div><h1>${title}</h1>${id === 'patronus' ? `<p>${copy.untimed}</p>` : ''}</div>
  </div>
  <div class="progress-meta">
    <span>${copy.questionPosition(index + 1, bank.length)}</span>
    <span id="answered" aria-live="polite">${copy.answered(answered)}</span>
  </div>
  <progress id="quiz-progress" aria-label="${copy.progressLabel}" max="${bank.length}" value="${answered}"></progress>
  <form id="quiz-form">
    <h2 class="question" id="page-title" tabindex="-1">${prompt}</h2>
    ${instruction}
    <fieldset class="options" aria-labelledby="page-title">
      ${options.map((option, position) => renderOption(option, position, answers[index] === position)).join('')}
    </fieldset>
    <div class="quiz-nav">
      <button class="button" type="button" data-action="previous" ${index === 0 ? 'disabled' : ''}>
        ${arrow('arrow-back')} ${copy.previous}
      </button>
      ${submitted ? `<a href="#${id}/result">${copy.lastResult}</a>` : ''}
      <button class="button button-primary" type="submit" ${answers[index] === null ? 'disabled' : ''}>
        ${isLast ? copy.reveal : copy.next} ${arrow()}
      </button>
    </div>
  </form>`, 'quiz-flow');
}

function resultHeader(id, title, description, illustration) {
  return `<header class="result-top${illustration ? '' : ' tie-top'}">
    ${illustration ?? sigil(id)}
    <span class="card-category">${illustration ? copy.categories[id] : copy.quizzes[id].title}</span>
    <h1 id="page-title" tabindex="-1">${title}</h1>
    <p>${description}</p>
  </header>`;
}

function sortingPage(showList) {
  const { manual, submitted } = state.house;
  const suggestions = manual ? [manual] : scoreHouse(submitted).leaders.map(house => house.id);
  const tie = suggestions.length > 1;
  const [first] = suggestions;
  const current = activeHouse();
  const quote = `<figure class="sorting-quote">
    <blockquote>${copy.sortingQuote}</blockquote>
    <figcaption>${copy.sortingSpeaker}</figcaption>
  </figure>`;
  const cancel = current ? `<a class="sorting-link" href="#house/result">${copy.keepHouse(copy.houses[current].name)}</a>` : '';

  if (!tie && !showList) {
    return frame(`<div class="sorting-verdict">
      <header class="result-top">
        <img class="sorting-room" src="./assets/houses/${first}.webp" alt="">
        ${houseCrest(first)}
        <span class="card-category">${copy.hatDecision}</span>
        <h1 id="page-title" tabindex="-1">${copy.houses[first].name}</h1>
        <p>${copy.houses[first].motto}</p>
      </header>
      ${quote}
      <div class="sorting-actions">
        <button class="button button-primary" type="button" data-action="choose-house" data-house="${first}">${copy.acceptHouse}</button>
        <a class="button" href="#house/choose">${copy.chooseAnother}</a>
      </div>
      ${current !== first ? cancel : ''}
    </div>`, 'result-flow sorting-flow');
  }

  return frame(`<header class="result-top sorting-heading">
      <h1 id="page-title" tabindex="-1">${tie ? copy.hatstall : copy.chooseHouse}</h1>
      ${tie ? `<p>${copy.houseTie}</p>` : ''}
    </header>
    ${tie ? quote : ''}
    <div class="house-options">
      ${houses.map(({ id }) => {
        const house = copy.houses[id];
        const label = id === current ? copy.categories.house : suggestions.includes(id) ? copy.hatPick : '';
        return `<button type="button" class="house-option" data-house="${id}" data-action="choose-house" data-theme="${id}">
          <img class="sorting-room" src="./assets/houses/${id}.webp" alt="">
          ${houseCrest(id)}
          <span class="house-option-text">
            ${label ? `<span class="house-badge">${label}</span>` : ''}
            <strong>${house.name}</strong>
            <span>${house.motto}</span>
          </span>
        </button>`;
      }).join('')}
    </div>
    ${cancel || (tie ? '' : `<a class="sorting-link" href="#house/sorting">${copy.backToHat}</a>`)}`, 'result-flow sorting-flow');
}

function houseResult(answers, houseId) {
  const house = copy.houses[houseId];
  return `<article class="house-profile">
    ${resultHeader('house', house.name, house.motto, houseCrest(houseId))}
    <a class="sorting-link" href="#house/sorting">${copy.reviewHouse}</a>
    <p class="house-intro">${house.description}</p>
    <section class="results-section">
      <h2>${copy.houseHistory}</h2>
      <p>${house.history}</p>
    </section>
    <section class="results-section">
      <h2>${copy.houseGhost}</h2>
      <p><strong>${house.ghost}.</strong> ${house.ghostStory}</p>
    </section>
    <section class="results-section">
      <h2>${copy.houseMembers}</h2>
      <dl class="house-members">
        ${house.members.map(([name, achievement]) => `<div><dt>${name}</dt><dd>${achievement}</dd></div>`).join('')}
      </dl>
    </section>
    <section class="results-section house-fact">
      <h2>${copy.houseFact}</h2>
      <p>${house.fact}</p>
    </section>
  </article>`;
}

function patronusResult() {
  const { name, question, options, step } = activePatronus();
  if (name) {
    const profile = patronusProfiles[name][language];
    const portrait = `<div class="patronus-portrait">${patronusImage(name)}</div>`;
    return `<article class="patronus-profile">
      ${resultHeader('patronus', patronusName(name), profile.qualities, portrait)}
      <p class="patronus-story${profile.description.length > 155 ? ' long-story' : ''}">${profile.description}</p>
    </article>`;
  }
  const forms = question === undefined;
  const optionLabel = value => forms
    ? patronusImage(value) + patronusName(value)
    : questions[language].patronus[question][1][patronusCategories[question][1].indexOf(Number(value))];
  return `${resultHeader('patronus', forms ? copy.chooseForm : copy.instinct, forms ? copy.tieForm : copy.tieWord)}
    <div class="tie-actions">
      ${options.map(value => `<button type="button" class="button" data-action="choose-patronus" data-choice="${value}">${optionLabel(value)}</button>`).join('')}
    </div>
    ${step ? `<div class="tie-actions"><button type="button" class="button" data-action="undo-choice">${copy.previous}</button></div>` : ''}`;
}

function wandResult(answers) {
  const { wand, illustration, title, description, extra } = wandDetails(answers);
  const profile = wandProfile(wand, language);
  return `<article class="wand-profile">
    ${resultHeader('wand', title, description, illustration)}
    ${extra}
    ${Object.entries(profile).map(([field, text]) => `
      <section class="results-section">
        <h2>${copy[field]}</h2>
        <p>${text}</p>
      </section>`).join('')}
  </article>`;
}

const resultViews = { house: houseResult, patronus: patronusResult, wand: wandResult };

function resultPage(id, houseId) {
  return frame(`${resultViews[id](state[id].submitted, houseId)}
    <div class="flow-actions">
      <button class="button" type="button" data-action="retake">${copy.retake}</button>
      <a class="button button-primary" href="#quizzes">${copy.exploreQuizzes} ${arrow()}</a>
    </div>`, 'result-flow');
}

function getRoute() {
  const hash = window.location.hash.slice(1);
  const [id, section] = hash.split('/');
  if (localAdmin && id === 'admin') return { admin: true };
  if (!quizIds.includes(id)) return { id: null, index: hash === 'quizzes' };
  const review = id === 'house' && (section === 'sorting' || section === 'choose');
  const result = section !== 'quiz' && (state[id].manual || (state[id].submitted && (section === 'result' || review || state[id].finished)));
  return { id, result, sorting: id === 'house' && result && (review || !activeHouse()), showList: section === 'choose' };
}

function render({ moveFocus = false, scrollToQuizzes = moveFocus } = {}) {
  const route = getRoute();
  document.documentElement.lang = language;
  document.getElementById('brand').setAttribute('aria-label', copy.homeLink);
  document.getElementById('brand-name').textContent = copy.brand[0];
  document.getElementById('brand-detail').textContent = copy.brand[1];
  document.querySelector('meta[name="description"]').content = copy.heroDescription;
  updateSettings();
  profiles.update(copy);
  const houseId = activeHouse();
  const entering = houseId && (app.querySelector('.house-profile')
    || (route.index && app.querySelector('#admin-form') && document.documentElement.dataset.theme !== houseId));
  updateTheme(houseId);
  if (route.admin) {
    const form = document.getElementById('admin-form');
    document.title = `${copy.admin} | ${copy.siteTitle}`;
    const petNames = questions[language].house[petQuestion][1];
    app.innerHTML = frame(adminPage(state, copy, language, patronusImage, houseCrest, lengthLabel, petNames, form && readPanel(form)));
  } else if (route.id) {
    const { id } = route;
    document.title = `${copy.quizzes[id].title} | ${copy.siteTitle}`;
    if (route.sorting) app.innerHTML = sortingPage(route.showList);
    else if (route.result) {
      app.innerHTML = resultPage(id, houseId);
      if (id === 'house') prepareRoom(houseId);
    } else app.innerHTML = quizPage(id);
  } else {
    document.title = copy.siteTitle;
    app.innerHTML = homePage(houseId);
    if (entering) openRoom(houseId, app.querySelector('.hero'));
  }
  const guardian = app.querySelector('.patronus-art img, .patronus-portrait img');
  if (guardian) positionPatronus(guardian);
  lightWand(app.querySelector('.wand-card img, .wand-profile img'));
  updatePet(app, state.house, questions[language].house);

  if (route.index && !entering) {
    if (moveFocus) document.getElementById('quizzes-title').focus({ preventScroll: true });
    if (scrollToQuizzes) document.getElementById('quizzes').scrollIntoView();
  } else if (moveFocus) {
    document.getElementById('page-title').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function navigate(hash) {
  if (window.location.hash === hash) render({ moveFocus: true });
  else window.location.hash = hash;
}

settingsForm.addEventListener('change', () => {
  language = settingsForm.elements.language.value;
  copy = locales[language];
  unit = settingsForm.elements.unit.value;
  render();
  try {
    localStorage.setItem(unitKey, unit);
    localStorage.setItem(languageKey, language);
  } catch {
    return;
  }
});

function closeSettingsOutside(event) {
  if (settings.open && !settings.contains(event.target)) settings.open = false;
}

document.addEventListener('click', closeSettingsOutside);
document.addEventListener('focusin', closeSettingsOutside);
settings.addEventListener('keydown', event => {
  if (event.key === 'Escape' && settings.open) {
    settings.open = false;
    settingsToggle.focus();
  }
});

app.addEventListener('change', event => {
  if (event.target.form?.id === 'admin-form') {
    previewPanel(event.target.form, patronusImage, houseCrest, state.house);
    return;
  }
  if (!event.target.matches('#quiz-form input[name="choice"]')) return;
  const { id } = getRoute();
  const current = state[id];
  current.answers[current.index] = Number(event.target.value);
  saveState(id);
  const answered = current.answers.filter(answer => answer !== null).length;
  document.getElementById('quiz-progress').value = answered;
  document.getElementById('answered').textContent = copy.answered(answered);
  document.querySelector('#quiz-form button[type="submit"]').disabled = false;
});

app.addEventListener('submit', event => {
  if (event.target.id === 'admin-form') {
    event.preventDefault();
    const results = readPanel(event.target);
    state.house.manualPet = results.pet;
    for (const id of quizIds) {
      state[id].manual = results[id];
      saveState(id);
    }
    navigate('#quizzes');
    return;
  }
  if (event.target.id !== 'quiz-form') return;
  event.preventDefault();
  const { id } = getRoute();
  const current = state[id];
  if (current.answers[current.index] === null) return;
  const isLast = current.index === current.answers.length - 1;
  if (!isLast) {
    current.index += 1;
    saveState(id);
    render({ moveFocus: true });
    return;
  }
  if (current.answers.includes(null)) return;
  current.submitted = [...current.answers];
  current.finished = true;
  current.houseChoice = null;
  current.tieChoices = [];
  current.manual = null;
  saveState(id);
  navigate(`#${id}/result`);
});

app.addEventListener('click', event => {
  const control = event.target.closest('button[data-action]');
  if (!control) return;
  const { id } = getRoute();
  const current = state[id];
  switch (control.dataset.action) {
    case 'automatic':
      control.form.elements.house.value = '';
      control.form.elements.pet.value = '';
      control.form.elements.patronus.value = '';
      control.form.elements.custom.checked = false;
      previewPanel(control.form, patronusImage, houseCrest, state.house);
      break;
    case 'choose-patronus':
    case 'undo-choice': {
      const { step, options } = activePatronus();
      current.tieChoices = current.tieChoices.slice(0, step);
      if (control.dataset.action === 'undo-choice') current.tieChoices.pop();
      else if (options.includes(control.dataset.choice)) current.tieChoices.push(control.dataset.choice);
      saveState(id);
      render({ moveFocus: true });
      break;
    }
    case 'previous':
      current.index -= 1;
      saveState(id);
      render({ moveFocus: true });
      break;
    case 'retake':
      current.manual = null;
      current.answers.fill(null);
      current.index = 0;
      current.finished = false;
      saveState(id);
      navigate(`#${id}/quiz`);
      break;
    case 'choose-house':
      if (current.manual) current.manual = control.dataset.house;
      else current.houseChoice = control.dataset.house;
      saveState(id);
      history.replaceState(null, '', '#house/result');
      render({ moveFocus: true });
      break;
  }
});

window.addEventListener('hashchange', () => {
  settings.open = false;
  render({ moveFocus: true });
});
window.addEventListener('storage', event => {
  if (event.key === languageKey || event.key === unitKey) {
    language = readLanguage();
    copy = locales[language];
    unit = readUnit();
    render();
    return;
  }
  const id = quizIds.find(key => event.key === profiles.key(key));
  if (id) {
    state[id] = readState(id);
    render();
  }
});
render({ scrollToQuizzes: true });
