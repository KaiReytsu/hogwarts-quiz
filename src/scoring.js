import {
  houseWeights, patronusCategories, patronusPaths, wandCores, wandFlexibilities,
  wandLengths, wandWoods,
} from './scoring-data.js';

export const houses = [
  { id: 'gryffindor', name: 'Gryffindor', traits: 'Courage, nerve, and determination.' },
  { id: 'ravenclaw', name: 'Ravenclaw', traits: 'Curiosity, wit, and a love of learning.' },
  { id: 'hufflepuff', name: 'Hufflepuff', traits: 'Loyalty, patience, and a sense of fairness.' },
  { id: 'slytherin', name: 'Slytherin', traits: 'Ambition, resourcefulness, and resolve.' },
];

export function scoreHouse(answers) {
  const points = houses.map(() => 0);
  answers.forEach((option, question) => {
    houseWeights[question][option].forEach((weight, house) => { points[house] += weight; });
  });

  const total = points.reduce((sum, score) => sum + score, 0);
  const ranking = houses.map((house, index) => ({
    ...house,
    points: points[index],
    percent: points[index] / total * 100,
  })).sort((a, b) => b.points - a.points);
  const leaders = ranking.filter(house => house.points === ranking[0].points);
  return { ranking, leaders };
}

export function savedHouseChoice(saved) {
  if (saved.houseChoice !== undefined) {
    return houses.find(house => house.id === saved.houseChoice)?.id ?? null;
  }
  // Older saves recorded a choice only when the highest scores were tied.
  const { leaders } = scoreHouse(saved.submitted);
  if (leaders.length === 1) return leaders[0].id;
  return leaders.find(house => house.id === saved.chosenHouse)?.id ?? null;
}

const patronusGroupSizes = [5, 6, 5, 6, 5, 6, 5];
const rarity = { 5: 'Common', 6: 'Unusual', 7: 'Very rare' };

export function scorePatronus(answers) {
  const votes = patronusGroupSizes.map(() => [0, 0, 0]);
  answers.forEach((option, index) => {
    const [group, categories] = patronusCategories[index];
    votes[group][categories[option]] += 1;
  });

  // Common denominators for group sizes and path lengths keep tied scores exact.
  const ranking = patronusPaths.map(([name, path]) => {
    const match = path.reduce((sum, category, group) => (
      sum + votes[group][category] * (30 / patronusGroupSizes[group])
    ), 0) * (210 / path.length);
    return { name, path, rarity: rarity[path.length], match, percent: match / 63 };
  }).sort((a, b) => b.match - a.match);
  const leaders = ranking.filter(result => result.match === ranking[0].match);
  const alternatives = ranking.slice(leaders.length, leaders.length + 4);
  return { leaders, alternatives };
}

const tieQuestions = [1, 6, 13, 18, 26, 28, 35];

export function resolvePatronus(answers, choices = []) {
  let { leaders } = scorePatronus(answers);
  let step = 0;
  while (leaders.length > 1) {
    const group = tieQuestions.findIndex((_, i) => leaders.every(({ path }) => i < path.length)
      && leaders.some(({ path }) => path[i] !== leaders[0].path[i]));
    const key = candidate => group < 0 ? candidate.name : String(candidate.path[group]);
    const remaining = leaders.filter(candidate => key(candidate) === choices[step]);
    if (!remaining.length) {
      const question = tieQuestions[group];
      const options = group < 0 ? leaders.map(key) : patronusCategories[question][1]
        .map(String).filter(value => leaders.some(candidate => key(candidate) === value));
      return { step, question, options };
    }
    leaders = remaining;
    step += 1;
  }
  return { name: leaders[0].name, step };
}

export const coreNames = {
  Dragon: 'Dragon heartstring',
  Phoenix: 'Phoenix feather',
  Unicorn: 'Unicorn hair',
};

export function scoreWand(answers) {
  const [height, eyes, date, trait, path, fear, artifact] = answers;
  const inches = wandLengths[artifact][height];
  return {
    wood: wandWoods[eyes][trait * 3 + path],
    core: coreNames[wandCores[artifact][fear]],
    flexibility: wandFlexibilities[trait][date],
    inches,
    centimeters: Math.round(inches * 254) / 100,
  };
}
