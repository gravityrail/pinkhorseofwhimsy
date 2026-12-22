// Silly radio messages. Each list is shuffled through before anything repeats.
const LINES = {
  copSpawn: ['Attention, antique aircraft! Pull over!', 'Sir, this is a hover-only zone!', 'Is that thing made of WOOD?', 'Dispatch, we’re chasing a… museum exhibit?', 'Licence and propeller registration, please!', 'You’re doing 1918 in a 2263 zone!'],
  copDown: ['My coffee! It was still warm!', 'That’s coming out of my pay.', 'I’m okay! The car is not okay!', 'Tell the Chief I slipped.'],
  copNet: ['Did he just throw a FISHING NET?', 'I’m a cop, not a tuna!'],
  alienSpawn: ['ZORP! Shiny flappy thing!', 'Take us to your propeller!', 'Earthling has TWO wings. Show-off.', 'We come in peace. Mostly.', 'Bleep. Is it a bird? Bloop. Is it a sandwich?'],
  alienDown: ['Mother is going to be SO cross.', 'Zork! I just polished this saucer!', 'Abandon dish! Abandon dish!'],
  alienNet: ['Unhand my saucer, sticky string!', 'Glorp! I am a space burrito!'],
  mothership: ['YOU BROKE OUR LITTLE SAUCERS. NOW MEET MUM.'], dreadnought: ['This is the Chief. I’m not even mad. Actually, I am.'],
  bossDown: ['That was the best thing I’ve EVER seen!'], bridge: ['Pilots are NOT supposed to do that. Do it again!'], low: ['You’re on fire! The bad kind! Find a repair kit!'],
};
const WHO = { cop: ['👮', 'POLICE'], alien: ['👽', 'SAUCER'], us: ['🎧', 'CONTROL'] }, bags = {};
export const speaker = k => k.startsWith('cop') || k === 'dreadnought' ? 'cop' : k.startsWith('alien') || k === 'mothership' ? 'alien' : 'us';
export function line(k) { const b = bags[k]?.length ? bags[k] : bags[k] = LINES[k].slice().sort(() => Math.random() - .5), who = speaker(k); return { who, face: WHO[who][0], name: WHO[who][1], text: b.pop() }; }
export { LINES };
