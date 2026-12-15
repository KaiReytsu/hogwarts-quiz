const woodColors = {
  Acacia: 'light_brown',
  Alder: 'light_brown',
  Apple: 'light_brown',
  Ash: 'light_brown',
  Aspen: 'white',
  Beech: 'light_brown',
  'Black Walnut': 'dark_brown',
  Blackthorn: 'light_brown',
  Cedar: 'red_brown',
  Cherry: 'red_brown',
  Chestnut: 'light_brown',
  Cypress: 'light_brown',
  Dogwood: 'light_brown',
  Ebony: 'black',
  Elder: 'black',
  Elm: 'dark_brown',
  'English Oak': 'light_brown',
  Fir: 'yellow',
  Hawthorn: 'yellow',
  Hazel: 'light_brown',
  Holly: 'light_brown',
  Hornbeam: 'yellow',
  Larch: 'yellow',
  Laurel: 'light_brown',
  Maple: 'yellow',
  Pear: 'red_brown',
  Pine: 'yellow',
  Poplar: 'yellow',
  'Red Oak': 'red_brown',
  Redwood: 'red_brown',
  Rowan: 'light_brown',
  'Silver Lime': 'light_brown',
  Spruce: 'yellow',
  Sycamore: 'white',
  Vine: 'light_brown',
  Walnut: 'dark_brown',
  Willow: 'yellow',
  Yew: 'light_brown',
};

const handleStyles = {
  'Reasonably supple': 'carved',
  Unbending: 'ball',
  'Slightly springy': 'carved',
  'Surprisingly swishy': 'rope',
  Supple: 'rope',
  Rigid: 'ball',
  Hard: 'ball',
  Unyielding: 'ball',
  Brittle: 'ball',
  'Quite bendy': 'carved',
  Pliant: 'rope',
  Solid: 'ball',
  'Quite flexible': 'carved',
  'Slightly yielding': 'carved',
};

export function lengthGroup(inches) {
  if (inches < 10.5) return 'very_short';
  if (inches < 11.5) return 'quite_short';
  if (inches < 12.75) return 'average';
  if (inches < 13.75) return 'quite_long';
  return 'very_long';
}

export function wandImagePath({ wood, inches, flexibility }) {
  const color = woodColors[wood];
  const handle = handleStyles[flexibility];
  return `./assets/wands/wand-${color}-${lengthGroup(inches)}-${handle}_handle.png`;
}
