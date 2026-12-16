import assert from 'node:assert/strict';
import test from 'node:test';
import { houses, savedHouseChoice, scoreHouse } from '../src/scoring.js';
import { houseQuestions } from '../src/questions.js';

const single = houseQuestions.map(() => 0);
const tie = [1, 0, 0, 2, 0, 0, 2, 1, 2, 1, 2, 3, 1, 1, 2, 0, 1, 4, 1, 2, 1, 1, 3, 0, 9, 0, 0, 0];

test('previous results keep their automatic or tie-break house', () => {
  assert.equal(savedHouseChoice({ submitted: single, chosenHouse: null }), 'ravenclaw');
  assert.deepEqual(scoreHouse(tie).leaders.map(house => house.id), ['ravenclaw', 'slytherin']);
  assert.equal(savedHouseChoice({ submitted: tie, chosenHouse: 'slytherin' }), 'slytherin');
  assert.equal(savedHouseChoice({ submitted: tie, chosenHouse: null }), null);
});

test('new results wait for confirmation and accept any of the four houses', () => {
  for (const submitted of [single, tie]) {
    assert.equal(savedHouseChoice({ submitted, houseChoice: null }), null);
    assert.equal(savedHouseChoice({ submitted, houseChoice: 'unknown' }), null);
    for (const { id } of houses) {
      assert.equal(savedHouseChoice({ submitted, houseChoice: id }), id);
    }
  }
});
