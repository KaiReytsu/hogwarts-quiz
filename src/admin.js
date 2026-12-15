import { patronusPaths, wandWoods, wandLengths, wandFlexibilities } from './scoring-data.js';
import { houses, coreNames, scoreWand } from './scoring.js?v=3';
import { wandImagePath } from './wand-image.js';
import { houseQuestions } from './questions.js?v=10';
import { petQuestion, quizPet } from './pet.js?v=26';
import { petArtwork } from './pet-art.js?v=25';

const unique = table => [...new Set(table.flat())];
const choices = {
  house: houses.map(({ id }) => id),
  pet: houseQuestions[petQuestion][1].map((_, index) => index),
  patronus: patronusPaths.map(([name]) => name),
  wood: unique(wandWoods),
  core: Object.values(coreNames),
  inches: unique(wandLengths).sort((a, b) => a - b),
  flexibility: unique(wandFlexibilities),
};
const fields = ['wood', 'core', 'inches', 'flexibility'];

export function manualResult(id, value) {
  if (id !== 'wand') return choices[id].includes(value) ? value : null;
  if (!fields.every(key => choices[key].includes(value?.[key]))) return null;
  const { wood, core, inches, flexibility } = value;
  return { wood, core, inches, flexibility, centimeters: Math.round(inches * 254) / 100 };
}

export function readPanel(form) {
  const values = Object.fromEntries(new FormData(form));
  return {
    house: manualResult('house', values.house),
    pet: values.pet ? manualResult('pet', Number(values.pet)) : null,
    patronus: manualResult('patronus', values.patronus),
    wand: values.custom ? manualResult('wand', { ...values, inches: Number(values.inches) }) : null,
  };
}

export function adminPage(state, copy, language, patronusImage, houseCrest, lengthLabel, petNames, draft) {
  const selection = draft ?? Object.fromEntries(Object.entries(state).map(([id, quiz]) => [id, quiz.manual]));
  const pet = draft ? draft.pet : state.house.manualPet;
  const wand = selection.wand ?? (state.wand.submitted && scoreWand(state.wand.submitted));
  const label = (key, value) => {
    if (key === 'house') return copy.houses[value].name;
    if (key === 'pet') return petNames[value];
    if (key === 'patronus') return copy.patronusNames?.[value] ?? value;
    if (key === 'inches') return lengthLabel(value);
    return copy.wandTerms?.[value] ?? value;
  };
  function select(key, title, value, automatic = false) {
    const list = choices[key].map(item => [item, label(key, item)]);
    if (key !== 'inches' && key !== 'pet') list.sort((a, b) => a[1].localeCompare(b[1], language));
    if (automatic) list.unshift(['', copy.automatic]);
    return `<label>${title}<select name="${key}">${list.map(([item, text]) =>
      `<option value="${item}" ${item === value ? 'selected' : ''}>${text}</option>`
    ).join('')}</select></label>`;
  }
  return `<form id="admin-form">
    <h1 id="page-title" tabindex="-1">${copy.admin}</h1>
    <p>${copy.adminHelp}</p>
    ${['house', 'patronus'].map(key => `<div class="admin-row">
      ${select(key, copy.quizzes[key].title, selection[key], true)}
      <div id="preview-${key}">${selection[key] ? (key === 'house' ? houseCrest : patronusImage)(selection[key]) : ''}</div>
    </div>`).join('')}
    <div class="admin-row">
      ${select('pet', copy.pet, pet, true)}
      <div id="preview-pet">${petPreview(pet, state.house)}</div>
    </div>
    <div class="admin-row">
      <label class="wand-toggle"><input type="checkbox" name="custom" ${selection.wand ? 'checked' : ''}>${copy.customWand}</label>
      <div class="wand-illustration" id="preview-wand">${selection.wand ? wandPreview(wand) : ''}</div>
    </div>
    <fieldset class="admin-specs" aria-label="${copy.quizzes.wand.title}" ${selection.wand ? '' : 'hidden disabled'}>
      ${fields.map(key => select(key, key === 'inches' ? copy.length : copy[key], wand?.[key])).join('')}
    </fieldset>
    <div class="flow-actions">
      <button class="button" type="button" data-action="automatic">${copy.reset}</button>
      <button class="button button-primary" type="submit">${copy.save}</button>
    </div>
  </form>`;
}

function petPreview(pet, house) {
  const choice = pet ?? quizPet(house);
  return Number.isInteger(choice) ? petArtwork(choice).image : '';
}

function wandPreview(wand) {
  return `<img src="${wandImagePath(wand)}" alt="">`;
}

export function previewPanel(form, patronusImage, houseCrest, houseState) {
  const specs = form.querySelector('fieldset');
  specs.disabled = specs.hidden = !form.elements.custom.checked;
  const { house, pet, patronus, wand } = readPanel(form);
  form.querySelector('#preview-pet').innerHTML = petPreview(pet, houseState);
  form.querySelector('#preview-house').innerHTML = house ? houseCrest(house) : '';
  form.querySelector('#preview-patronus').innerHTML = patronus ? patronusImage(patronus) : '';
  form.querySelector('#preview-wand').innerHTML = wand ? wandPreview(wand) : '';
}
