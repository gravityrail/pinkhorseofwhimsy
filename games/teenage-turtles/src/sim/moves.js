// Every attack in the game. `wind` is the warning in seconds before it lands.
// answer: what the player should do. 'hide' = the shell beats it, 'move' = hiding is a mistake: walk off the line or bite.
export const MOVES = {
  slash:   { answer: 'hide', range: 36, wind: 0.85, rec: 0.75, depth: 9, dmg: 1 },
  triple:  { answer: 'hide', range: 42, wind: 0.95, rec: 1.3, depth: 14, dmg: 1, repeat: 3, again: 0.72 },
  kick:    { answer: 'hide', range: 27, wind: 0.75, rec: 0.8, depth: 12, dmg: 1 },
  charge:  { answer: 'hide', range: 150, min: 80, wind: 0.95, rec: 0.6, depth: 11, dmg: 1, speed: 215 },
  shoot:   { answer: 'hide', range: 230, min: 60, wind: 1.05, rec: 0.9, depth: 10, dmg: 1, speed: 250, shot: 'laser' },
  burst:   { answer: 'hide', range: 240, min: 60, wind: 1.05, rec: 1.3, depth: 10, dmg: 1, speed: 235, shot: 'laser', repeat: 3, again: 0.7 },
  cleaver: { answer: 'hide', range: 240, min: 50, wind: 0.95, rec: 1.2, depth: 11, dmg: 1, speed: 190, shot: 'cleaver', repeat: 3, again: 0.75 },
  harpoon: { answer: 'hide', range: 230, min: 60, wind: 1.05, rec: 1.0, depth: 10, dmg: 1, speed: 230, shot: 'harpoon' },
  torpedo: { answer: 'hide', range: 330, min: 60, wind: 1.0, rec: 1.2, depth: 13, dmg: 1, speed: 185, shot: 'torpedo', repeat: 2, again: 0.9 },
  ball:    { answer: 'hide', range: 330, min: 70, wind: 1.35, rec: 1.4, depth: 24, dmg: 1, speed: 205, shot: 'ball' },
  chain:   { answer: 'hide', range: 92, min: 48, wind: 0.95, rec: 0.9, depth: 11, dmg: 1 },
  hammer:  { answer: 'hide', range: 42, wind: 1.15, rec: 1.1, depth: 18, dmg: 2 },
  shovel:  { answer: 'move', range: 33, wind: 1.25, rec: 1.3, depth: 9, dmg: 0 },
  bomb:    { answer: 'hide', range: 170, min: 60, wind: 0.8, rec: 1.0, depth: 99, dmg: 1 },
  salad:   { answer: 'none', range: 400, wind: 0.6, rec: 0.6, depth: 99, dmg: 0 },
  call:    { answer: 'none', range: 400, wind: 0.7, rec: 0.6, depth: 99, dmg: 0 },
  slime:   { answer: 'none', range: 400, wind: 1.6, rec: 2.6, depth: 99, dmg: 0 },
};

export const ENEMIES = {
  slasher:  { name: 'BLADE GOON', hp: 3, speed: 58, moves: ['slash'], score: 200 },
  boots:    { name: 'BOOTS', hp: 3, speed: 84, moves: ['kick'], score: 200 },
  gunner:   { name: 'LASER GOON', hp: 2, speed: 48, moves: ['shoot'], score: 300 },
  rusher:   { name: 'CRASH HELMET', hp: 4, speed: 66, moves: ['charge'], score: 300 },
  digger:   { name: 'SPADE', hp: 4, speed: 44, moves: ['shovel'], score: 400 },
  chainer:  { name: 'CHAINS', hp: 3, speed: 54, moves: ['chain'], score: 300 },
  bomber:   { name: 'FUSE', hp: 2, speed: 60, moves: ['bomb'], score: 300 },
  hammerer: { name: 'BIG HAMMER', hp: 7, speed: 36, moves: ['hammer'], score: 600, big: true },
  // Water
  diver:    { name: 'FROGMAN', hp: 2, speed: 50, moves: ['harpoon'], score: 300, wet: true },
  knifer:   { name: 'FLIPPERS', hp: 3, speed: 72, moves: ['slash'], score: 200, wet: true },
  scooter:  { name: 'SEA SCOOTER', hp: 4, speed: 70, moves: ['charge'], score: 300, wet: true },
  // Bosses
  knight:   { name: 'SIR SWINGALOT', hp: 18, speed: 52, moves: ['slash', 'triple', 'charge'], late: ['triple', 'charge', 'call', 'triple'], call: ['slasher'], score: 3000, boss: true, big: true },
  chef:     { name: 'CHEF BISQUE', hp: 22, speed: 58, moves: ['cleaver', 'hammer', 'salad', 'cleaver'], late: ['cleaver', 'call', 'hammer', 'bomb', 'cleaver', 'salad'], call: ['rusher'], score: 4000, boss: true, big: true },
  sub:      { name: 'H.M.S. IMPATIENT', hp: 26, speed: 64, moves: ['torpedo', 'charge', 'torpedo'], late: ['torpedo', 'call', 'charge', 'torpedo'], call: ['knifer', 'diver'], score: 5000, boss: true, big: true, wet: true },
  foreman:  { name: 'THE FOREMAN', hp: 26, speed: 46, moves: ['ball', 'shovel', 'hammer'], late: ['ball', 'shovel', 'call', 'ball', 'hammer'], call: ['chainer', 'boots'], score: 6000, boss: true, big: true },
  baron:    { name: 'BARON VON RUSH', hp: 36, speed: 104, moves: ['charge', 'kick', 'burst', 'triple'], late: ['slime', 'burst', 'charge', 'call', 'kick', 'triple', 'chain'], call: ['gunner', 'boots'], score: 10000, boss: true, big: true },
};
