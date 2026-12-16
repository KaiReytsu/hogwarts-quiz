import assert from 'node:assert/strict';
import test from 'node:test';
import { englishQuestions } from '../src/questions.en.js';
import { houseQuestions, patronusQuestions, wandQuestions } from '../src/questions.js';
import { patronusCategories } from '../src/scoring-data.js';

const russianQuestions = { house: houseQuestions, patronus: patronusQuestions, wand: wandQuestions };

for (const [quiz, russian] of Object.entries(russianQuestions)) {
  test(quiz + ' has complete English and Russian questions and choices', () => {
    const english = englishQuestions[quiz];
    assert.equal(english.length, russian.length);
    for (const [index, [prompt, options]] of english.entries()) {
      const [ruPrompt, ruOptions] = russian[index];
      assert.equal(options.length, ruOptions.length);
      for (const label of [prompt, ...options, ruPrompt, ...ruOptions]) {
        assert.equal(typeof label, 'string', 'Missing label in question ' + (index + 1));
        assert.ok(label.trim() && label !== 'undefined');
      }
    }
  });
}

test('English Patronus choices match the scoring table', () => {
  const { patronus } = englishQuestions;
  assert.equal(patronus.length, patronusCategories.length);
  assert.deepEqual(patronus[0][1], ['Shine', 'Glitter', 'Glow']);
  for (const [index, [, categories]] of patronusCategories.entries()) {
    const options = patronus[index][1];
    assert.equal(options.length, categories.length);
    for (const option of options) assert.match(option, /[A-Za-z]/);
  }
});
