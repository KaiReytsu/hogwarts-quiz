import { patronusQuestions } from './questions.js';

const houseQuestions = [
  ['Which time of day do you prefer?', ['Dawn', 'Dusk']],
  ['Which place draws you in more?', ['Forest', 'River']],
  ['Which do you like more?', ['Moon', 'Stars']],
  ['Which word would you most hate to be called?', ['Ordinary', 'Ignorant', 'Cowardly', 'Selfish']],
  ['How would you like to be remembered after you die?', ['With warmth and a smile, even though people would miss me', 'Through stories about my adventures', 'With admiration for my achievements', 'I only care what people think of me while I’m alive']],
  ['How would you like to go down in history?', ['As wise', 'As kind', 'As great', 'As brave']],
  ['If you invented a potion, what would you make sure it granted?', ['Love', 'Glory', 'Wisdom', 'Power']],
  ['A magical flower lures people with their favourite scent. What would it smell like to you?', ['A crackling fire', 'The sea', 'Fresh parchment', 'Home']],
  ['Which of these four unusual drinks would you try?', ['A frothy silver drink that sparkles like diamonds', 'A thick purple drink that smells of chocolate and plums', 'A dazzling golden drink that lights up the room', 'An ink-black drink that brings on mysterious visions']],
  ['Which instrument do you most enjoy listening to?', ['Violin', 'Trumpet', 'Piano', 'Drum']],
  ['What would catch your eye first in an enchanted garden?', ['A tree with silver leaves and golden apples', 'Red mushrooms talking to each other', 'A pond with a mysterious glow under the surface', 'A statue of an old wizard with twinkling eyes']],
  ['Which box would you try to open?', ['The gold-trimmed tortoiseshell box with a creature squeaking inside', 'The black box with a silver lock and Merlin’s mark', 'The golden box on clawed feet, promising knowledge and temptation', 'The plain pewter box that opens only for the worthy']],
  ['A troll is wrecking the headmaster’s study. In what order would you save these three treasures?', ['Dragon pox cure, then a thousand years of student records, then the runic manuscript', 'Records, manuscript, cure', 'Manuscript, cure, records', 'Cure, manuscript, records', 'Records, cure, manuscript', 'Manuscript, records, cure']],
  ['What is hardest for you to put up with?', ['Hunger', 'Cold', 'Loneliness', 'Boredom', 'Being ignored']],
  ['How would you most like other people to see you?', ['As someone they envy', 'As someone they imitate', 'As someone they trust', 'As someone they praise', 'As someone they like', 'As someone they fear']],
  ['Which supernatural ability would you choose?', ['Reading minds', 'Turning invisible', 'Superhuman strength', 'Speaking to animals', 'Changing the past', 'Changing my appearance at will']],
  ['What would you most like to learn at Hogwarts?', ['Apparition (teleportation)', 'Transfiguration', 'Flying on a broomstick', 'Curses and jinxes', 'Befriending and caring for magical creatures', 'Uncovering the castle’s secrets', 'Every branch of magic I can']],
  ['Which creatures would you be most interested in studying?', ['Centaurs', 'Goblins', 'Merpeople', 'Ghosts', 'Vampires', 'Werewolves', 'Trolls']],
  ['A river troll will let you and two friends cross a bridge only if one of you fights it. What do you do?', ['Try to outsmart the troll and avoid the fight', 'Suggest drawing lots', 'Suggest that all three of us attack without warning', 'Volunteer to fight']],
  ['A classmate cheated on an exam and came first, leaving you in second place. Your teacher suspects them and asks you what happened. What do you do?', ['Say I know nothing and hope someone else speaks up', 'Suggest asking the classmate and urge them to confess', 'Tell the truth so the cheating is exposed and I get first place', 'I would have reported the cheating before the exam started']],
  ['A Muggle claims you are a wizard. How do you respond?', ['Ask what makes them think so', 'Agree and offer to demonstrate a jinx', 'Agree and walk away, leaving them in doubt', 'Express concern about their mental health and offer to call a doctor']],
  ['Which nightmare would frighten you most?', ['Being very high up without a railing or anything to hold on to', 'Being locked in a dark room with someone peering through the keyhole', 'Discovering that the people closest to me don’t recognise me at all', 'Speaking in a ridiculous voice that leaves people confused and laughing']],
  ['Which road would you take?', ['A wide, sunny path through grass', 'A narrow, dark alley lit by lanterns', 'A winding woodland trail covered in leaves', 'A cobbled street lined with old buildings']],
  ['At night on an empty street, you hear a strange magical cry. What do you do?', ['Keep walking carefully with my hand on my hidden wand', 'Draw my wand and look for the source of the sound', 'Draw my wand and stand my ground, ready for danger', 'Hide in the shadows, watch, and think through which spells to use']],
  ['Which pet would you take to Hogwarts?', ['Tabby cat', 'Siamese cat', 'Ginger cat', 'Black cat', 'White cat', 'Tawny owl', 'Scops owl', 'Brown owl', 'Snowy owl', 'Barn owl', 'Common toad', 'Natterjack toad', 'Dragon toad', 'Harlequin toad', 'Three-toed tree toad']],
  ['Which colour would you choose?', ['Black', 'White']],
  ['Which side of the coin would you choose?', ['Heads', 'Tails']],
  ['Which direction would you choose?', ['Left', 'Right']],
];

const wandQuestions = [
  ['How tall are you compared with people your age?', ['Below average', 'Average', 'Above average']],
  ['What colour are your eyes?', ['Dark brown or black', 'Brown', 'Hazel (green-brown)', 'Blue', 'Blue-grey', 'Blue-green', 'Green', 'Grey', 'Another colour']],
  ['Does your birthday fall on an odd or even day of the month?', ['Odd', 'Even']],
  ['Which of your qualities are you most proud of?', ['Determination', 'Imagination', 'Resilience', 'Intelligence', 'Originality', 'Optimism', 'Kindness']],
  ['You’re walking alone down a deserted road and come to a fork. Which way do you go?', ['Left, towards the sea', 'Straight ahead, towards the forest', 'Right, towards the castle']],
  ['What frightens you most?', ['Darkness', 'Fire', 'Heights', 'Enclosed spaces', 'Isolation']],
  ['Which item would you take from a chest of magical artefacts?', ['An old black glove', 'A dusty bottle', 'A mirror in an ornate frame', 'A silver dagger', 'A golden key', 'A tied scroll', 'A glittering jewel']],
];

export const englishQuestions = {
  house: houseQuestions,
  patronus: patronusQuestions.map(([, options]) => [
    'Which word feels right to you?',
    options.map(option => option.split(' — ')[1]),
  ]),
  wand: wandQuestions,
};
