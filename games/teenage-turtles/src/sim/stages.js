// Stage scripts. A wave locks the camera at `x` and sends in `list`: [seconds, enemy, side].
// Sides: L and R walk in, D drops from above. `tokens` is how many may attack at once, `gap` the seconds between attacks.
// Things: food, salad (blocks the way until eaten), ledge (needs a mate to climb), rope (chew it to drop something heavy),
// wild (a turtle to make friends with), mine, jelly, belt (carries you along).
export const STAGES = [
  {
    id: 'street', name: 'MOON STREET', sub: 'THE LONG WALK BEGINS', day: 'MONDAY', dist: '11 METRES', music: 'street', len: 1530,
    waves: [
      { x: 0, tokens: 1, gap: 1.5, list: [[1.5, 'slasher', 'R'], [7, 'slasher', 'L'], [8, 'slasher', 'R']] },
      { x: 330, tokens: 1, gap: 1.3, list: [[0.5, 'boots', 'R'], [2, 'slasher', 'R'], [5, 'slasher', 'L'], [8, 'boots', 'L'], [9, 'slasher', 'R']] },
      { x: 700, tokens: 2, gap: 1.1, list: [[0.4, 'gunner', 'R'], [2, 'slasher', 'L'], [3, 'boots', 'R'], [7, 'gunner', 'L'], [8, 'slasher', 'R'], [11, 'boots', 'L'], [11.5, 'slasher', 'R']] },
      { x: 1090, boss: 'knight', tokens: 1, gap: 1.2, list: [[1, 'knight', 'R']] },
    ],
    things: [
      { type: 'food', kind: 'lettuce', x: 250, z: 40 },
      { type: 'food', kind: 'sandwich', x: 660, z: 24 },
      { type: 'wild', x: 690, z: 46, name: 'COLIN' },
      { type: 'ledge', x: 1085 },
      { type: 'food', kind: 'lettuce', x: 1150, z: 50 },
    ],
  },
  {
    id: 'market', name: 'THE NIGHT MARKET', sub: 'FULL OF ENEMIES. ALSO SALAD.', day: 'TUESDAY', dist: '19 METRES', music: 'street', len: 1730,
    waves: [
      { x: 0, tokens: 1, gap: 1.2, list: [[1, 'rusher', 'R'], [5, 'slasher', 'L'], [6, 'gunner', 'R'], [10, 'rusher', 'L']] },
      { x: 400, tokens: 2, gap: 1.1, list: [[0.5, 'bomber', 'R'], [2, 'boots', 'L'], [4, 'slasher', 'R'], [8, 'bomber', 'L'], [9, 'rusher', 'R'], [12, 'boots', 'R']] },
      { x: 830, tokens: 2, gap: 1.0, list: [[0.5, 'slasher', 'R'], [1, 'slasher', 'L'], [2, 'gunner', 'R'], [6, 'rusher', 'L'], [8, 'bomber', 'R'], [11, 'slasher', 'D'], [12, 'gunner', 'L'], [13, 'boots', 'R']] },
      { x: 1290, boss: 'chef', tokens: 1, gap: 1.1, list: [[1, 'chef', 'R']] },
    ],
    things: [
      { type: 'salad', x: 390, n: 4 },
      { type: 'wild', x: 440, z: 20, name: 'JANET' },
      { type: 'food', kind: 'strawberry', x: 560, z: 50 },
      { type: 'salad', x: 810, n: 5 },
      { type: 'rope', x: 960, z: 6, drop: 'piano' },
      { type: 'food', kind: 'sandwich', x: 1200, z: 30 },
      { type: 'salad', x: 1270, n: 6 },
      { type: 'wild', x: 1250, z: 54, name: 'TREVOR' },
    ],
  },
  {
    id: 'drain', name: 'THE STORM DRAIN', sub: 'SUDDENLY, VERY FAST TURTLES', day: 'WEDNESDAY', dist: '4 MILES', music: 'water', len: 3640, water: true,
    waves: [
      { x: 420, tokens: 2, gap: 0.9, list: [[0.3, 'knifer', 'R'], [0.8, 'knifer', 'R'], [2, 'diver', 'R'], [4, 'knifer', 'L'], [5, 'diver', 'R']] },
      { x: 1200, tokens: 2, gap: 0.8, list: [[0.3, 'scooter', 'R'], [1, 'diver', 'R'], [2, 'knifer', 'L'], [4, 'scooter', 'L'], [5, 'knifer', 'R'], [6, 'diver', 'L'], [7, 'knifer', 'R']] },
      { x: 2150, tokens: 3, gap: 0.7, list: [[0.3, 'diver', 'R'], [0.6, 'diver', 'L'], [1, 'knifer', 'R'], [2, 'knifer', 'L'], [4, 'scooter', 'R'], [5, 'scooter', 'R'], [7, 'diver', 'R'], [8, 'knifer', 'L'], [9, 'knifer', 'R'], [10, 'scooter', 'L']] },
      { x: 3200, boss: 'sub', tokens: 2, gap: 1.0, list: [[1, 'sub', 'R']] },
    ],
    things: [
      { type: 'jelly', x: 330, z: 60 }, { type: 'jelly', x: 380, z: 110 },
      { type: 'mine', x: 860, z: 40 }, { type: 'mine', x: 930, z: 120 }, { type: 'mine', x: 1010, z: 80 },
      { type: 'wild', x: 1120, z: 130, name: 'MAUREEN' },
      { type: 'jelly', x: 1150, z: 50 }, { type: 'jelly', x: 1700, z: 90 }, { type: 'jelly', x: 1760, z: 60 },
      { type: 'mine', x: 1850, z: 50 }, { type: 'mine', x: 1900, z: 130 }, { type: 'mine', x: 1980, z: 30 }, { type: 'mine', x: 2060, z: 100 },
      { type: 'food', kind: 'sandwich', x: 2120, z: 140 },
      { type: 'mine', x: 2750, z: 60 }, { type: 'mine', x: 2800, z: 110 }, { type: 'mine', x: 2900, z: 30 }, { type: 'mine', x: 2960, z: 140 }, { type: 'mine', x: 3040, z: 80 },
      { type: 'jelly', x: 2850, z: 80 }, { type: 'jelly', x: 3120, z: 60 }, { type: 'jelly', x: 3150, z: 100 },
    ],
  },
  {
    id: 'site', name: 'DEMOLITION SITE', sub: 'HARD HATS MUST BE WORN. WE HAVE OUR OWN.', day: 'THURSDAY', dist: '16 METRES', music: 'street', len: 1800,
    waves: [
      { x: 0, tokens: 1, gap: 1.2, list: [[1, 'digger', 'R'], [6, 'boots', 'L'], [8, 'digger', 'R'], [12, 'chainer', 'R']] },
      { x: 430, tokens: 2, gap: 1.1, list: [[0.5, 'chainer', 'R'], [1, 'slasher', 'L'], [5, 'hammerer', 'R'], [9, 'boots', 'L'], [11, 'chainer', 'L']] },
      { x: 880, tokens: 2, gap: 1.0, list: [[0.5, 'bomber', 'R'], [1, 'digger', 'L'], [4, 'rusher', 'R'], [7, 'hammerer', 'L'], [10, 'gunner', 'R'], [12, 'boots', 'R'], [13, 'chainer', 'L']] },
      { x: 1360, boss: 'foreman', tokens: 1, gap: 1.1, list: [[1, 'foreman', 'R']] },
    ],
    things: [
      { type: 'belt', x: 300, w: 120, v: 60 },
      { type: 'wild', x: 420, z: 48, name: 'NIGEL' },
      { type: 'rope', x: 600, z: 6, drop: 'bath' },
      { type: 'food', kind: 'lettuce', x: 780, z: 40 },
      { type: 'ledge', x: 860 },
      { type: 'rope', x: 1090, z: 6, drop: 'piano' },
      { type: 'food', kind: 'sandwich', x: 1270, z: 26 },
      { type: 'wild', x: 1290, z: 50, name: 'PAM' },
      { type: 'belt', x: 1230, w: 110, v: 60 },
      { type: 'rope', x: 1530, z: 6, drop: 'bath' },
    ],
  },
  {
    id: 'tower', name: 'RUSH TOWER', sub: 'PLEASE DO NOT RUN IN THE LOBBY', day: 'FRIDAY', dist: '14 METRES', music: 'street', len: 1780,
    waves: [
      { x: 0, tokens: 2, gap: 1.0, list: [[1, 'gunner', 'R'], [1.5, 'gunner', 'L'], [4, 'rusher', 'R'], [6, 'slasher', 'L'], [8, 'chainer', 'R'], [10, 'boots', 'L']] },
      { x: 430, tokens: 2, gap: 0.95, list: [[0.5, 'hammerer', 'R'], [1, 'bomber', 'L'], [4, 'digger', 'R'], [7, 'slasher', 'D'], [7.5, 'slasher', 'D'], [10, 'rusher', 'L'], [12, 'boots', 'R']] },
      { x: 880, tokens: 3, gap: 0.85, list: [[0.5, 'boots', 'R'], [1, 'boots', 'L'], [3, 'chainer', 'R'], [5, 'gunner', 'L'], [6, 'gunner', 'R'], [8, 'hammerer', 'R'], [11, 'digger', 'L'], [13, 'rusher', 'R'], [14, 'bomber', 'L'], [16, 'slasher', 'D']] },
      { x: 1340, boss: 'baron', tokens: 1, gap: 0.9, list: [[1, 'baron', 'R']] },
    ],
    things: [
      { type: 'salad', x: 400, n: 5 },
      { type: 'wild', x: 440, z: 50, name: 'DOUG' },
      { type: 'food', kind: 'lettuce', x: 600, z: 44 },
      { type: 'rope', x: 640, z: 6, drop: 'chandelier' },
      { type: 'ledge', x: 860 },
      { type: 'rope', x: 1080, z: 6, drop: 'chandelier' },
      { type: 'food', kind: 'sandwich', x: 1260, z: 30 },
      { type: 'wild', x: 1290, z: 20, name: 'BRENDA' },
      { type: 'rope', x: 1500, z: 6, drop: 'chandelier' },
    ],
  },
];

export const TURTLES = [
  { id: 'gary', name: 'GARY', hp: 5, speed: 23, bite: 1, line: 'LIKES: LETTUCE' },
  { id: 'linda', name: 'LINDA', hp: 5, speed: 25, bite: 1, line: 'FASTEST. JUST ABOUT.' },
  { id: 'keith', name: 'KEITH', hp: 6, speed: 21, bite: 1, line: 'BIG SHELL. NO HURRY.' },
  { id: 'susan', name: 'SUSAN', hp: 5, speed: 22, bite: 2, line: 'WILL BITE YOU.' },
];
