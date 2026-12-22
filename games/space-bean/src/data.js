// Story, missions and waves. No drawing code here.
export const LEVELS = [
  { code: '01', name: 'Aurelia Prime', kicker: 'Orbital breach', goal: 'Stop the monuments falling like dominoes', color: '#74d9ff', story: 'Aurelia’s golden monuments hold the memories of a whole civilisation. TigerTron thinks they look very pushable.', boss: 'Commander Whiskers', bossNote: '“At your... is that TUNA?”' },
  { code: '02', name: 'The Rattlebelt', kicker: 'Asteroid ambush', goal: 'Find the stolen Bean-O-Phone relay', color: '#ffb35c', story: 'TigerTron fled into a graveyard of old freighters. Big rocks split into small rocks. Small rocks split into trouble.', boss: 'The Big Swat', bossNote: 'Watch which side it winds up on!' },
  { code: '03', name: 'Kaldera IX', kicker: 'Valley run', goal: 'Fly the ember valley to TigerTron’s fortress', color: '#ff6a4d', story: 'Stay low, follow the lava river and knock out the ground guns. The fortress is beyond the burning forest.', boss: 'TigerTron', bossNote: 'Extremely cross. Slightly fluffy.' },
  { code: '04', name: 'Bean There, Done That', kicker: 'Cosmic carnival', goal: 'Unplug the giant evil coffee grinder', color: '#ff8ad8', story: 'TigerTron’s last trick: a carnival of rigged games orbiting one enormous grinder. Please do not feed the prize bots.', boss: 'The Grindfather', bossNote: '“You come to me, on the day of my daily GRIND?”' },
];
const F = 'fighter', I = 'interceptor', B = 'bot', H = 'bomber', A = 'asteroid', T = 'turret';
export const WAVES = [
  [['Spearhead patrol', 'wedge', [F, F, F]], ['Needle pincer', 'pincer', [I, I, I, I]], ['Enforcer wall', 'wall', [B, B, B]], ['Bomber escort', 'escort', [F, F, H, F, F]], ['Crosswind squadron', 'cross', [I, F, I, F, I, F]], ['Command screen', 'helix', [B, F, H, F, B]]],
  [['Giant rock front', 'wall', [A, A, A]], ['Razors in the rubble', 'pincer', [I, A, F, A, I]], ['Splinter storm', 'wedge', [A, A, A, A]], ['Salvage bot swarm', 'helix', [B, B, F, B, B]], ['Heavy lifters', 'escort', [F, H, A, H, F]], ['Tiger’s claw', 'cross', [B, I, H, I, B]]],
  [['Valley gate battery', 'wall', [T, T, T]], ['Canyon intercept', 'wedge', [I, I, F, I, I]], ['River crossing', 'pincer', [T, F, F, F, T]], ['Ember forest guard', 'wall', [B, T, B, T, B]], ['Basalt ridge escort', 'escort', [I, H, T, H, I]], ['Fortress approach', 'cross', [T, B, F, F, B, T]]],
  [['Ticket takers', 'wedge', [F, F, B, F, F]], ['Midway mayhem', 'pincer', [I, A, I, A, I]], ['Prize bot parade', 'wall', [B, B, H, B, B]], ['Ferris fragments', 'helix', [A, F, F, F, A]], ['Candyfloss cross', 'cross', [I, B, H, B, I, F]], ['Grinder escort', 'escort', [H, I, B, I, H, F]]],
];
export const WHO = { bean: 'Space Bean', tiger: 'TigerTron', asa: 'Asa // Slow Ops', lola: 'Lola // Deep Cover' };
/** Radio lines during a mission: [when, who, line]. Numbers are waves; `boss`, `half` and `low` are moments. */
export const RADIO = [
  [[0, 'bean', 'Little paws. Big responsibility. Let’s fly!'], [1, 'lola', 'Darling, those satellites are offensively unfabulous.'], [3, 'asa', 'Tip from me... press... ROLL. It bounces... shots.'], [5, 'tiger', 'Who IS that? Is it small? I can’t knock over what I can’t SEE!'], ['boss', 'lola', 'Big target incoming. Very dramatic. I approve.'], ['half', 'tiger', 'WHISKERS! You had ONE JOB!']],
  [[0, 'tiger', 'Come running, Little Bean! I have knocked over... a MOON!'], [1, 'asa', 'Hack complete. I pressed A... S... A.'], [3, 'lola', 'I’m undercover as an asteroid. It’s very slimming.'], [5, 'asa', 'Boost... smashes through... small rocks. Whee.'], ['boss', 'bean', 'That is a very big paw. That is a VERY big paw!'], ['half', 'tiger', 'Bad paw! Swat FASTER!']],
  [[0, 'bean', 'Taking the river valley... straight to Tiger’s fortress!'], [1, 'tiger', 'Never! The universe will ADORE me! Or pick up after me.'], [3, 'asa', 'Ground guns mapped. I only pressed... three... keys.'], [5, 'lola', 'He’s added a throne room, darling. It’s a cardboard box.'], ['boss', 'tiger', 'Behold my ultimate weapon... ME!'], ['half', 'tiger', 'Not the ears! NOT THE EARS!']],
  [[0, 'tiger', 'You beat my fortress? FINE. Enjoy my ASTEROID CARNIVAL!'], [1, 'lola', 'Darling, the prizes are RIGGED, and the candyfloss is hostile!'], [3, 'asa', 'Boss signal... a giant coffee grinder. I typed... brew.'], [5, 'bean', 'I won a goldfish! No time. Sorry, goldfish.'], ['boss', 'bean', 'Bean there. Done that. Time to unplug the espresso of DOOM.'], ['half', 'tiger', 'More steam! More FROTH! MORE!']],
];
export const LOW = [['asa', 'Your shield is... quite... low.'], ['lola', 'Darling, DO stop hitting things with your face.'], ['asa', 'Biscuits fix... shields. Do not... ask how.']];
export const RANKS = ['Good girl', 'Very good girl', 'BEST girl'];
