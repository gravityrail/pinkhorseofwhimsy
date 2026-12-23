// Every shelf and game in the arcade. This is the one place to add a game.
// art: a 4:3 picture in public/home/art. color/color2: cabinet and light colours. tags: up to three short chips.
export const SHELVES = [
  { id: '3d', name: '3D Worlds', icon: 'cube', sky: ['#2b0f52', '#7a2a93', '3d'], games: [
    { id: 'bean-zero', title: 'Bean Zero', url: '/bean-zero/', blurb: 'Little Bean races Mach-speed hover-cars across 3 cosmic tracks.', color: '#00e5ff', color2: '#ff4fa3', tags: ['1–2 players', 'Hover racing'] },
    { id: 'space-bean', title: 'Space Bean', url: '/space-bean/', blurb: 'A very small dog in a very fast spaceship. Barrel roll!', color: '#ff4fc3', color2: '#4b5dff', tags: ['4 missions', 'Boss fights'] },
    { id: 'bean-kart', title: 'Bean Kart', url: '/bean-kart/', blurb: 'Race Bean and friends through a real Grass Valley.', color: '#ff5a3c', color2: '#ffc83d', tags: ['1–2 players', 'Racing'] },
    { id: 'scibiplane', title: 'Scibiplane', url: '/scibiplane/', blurb: 'Biplanes, lasers and an endless art deco city.', color: '#e9a23b', color2: '#d1495b', tags: ['1–2 players', 'Flying'] },
    { id: 'ferocious-one', title: 'The Ferocious One', url: '/ferocious-one/', blurb: 'You are Tiger. The back yard is a jungle. Free the fireflies.', color: '#2f8f4a', color2: '#d9ef5a', tags: ['First person', 'Hunt & explore'] },
    { id: 'tiger-simulator', title: 'Tiger Simulator', url: '/tiger-simulator/', blurb: 'Out the cat flap, into the jungle. Pounce on the ant army!', color: '#ff8c2e', color2: '#3f9d52', tags: ['Explore', 'Pounce'] },
    { id: 'indigokart3', title: 'IndigoKart 3', url: '/indigokart3/', blurb: 'Four friends, three open roads and a lot of turbo.', color: '#28b8d5', color2: '#7a5cff', tags: ['Racing', '3 tracks'] },
    { id: 'pinball', title: 'Pinball', url: '/pinball/', blurb: 'Neon lights, multiball and a secret Pink Horse mode.', color: '#36d1e0', color2: '#ff3d7f', tags: ['Multiball', 'High scores'] },
    { id: 'chickencraft', title: 'Chickencraft', url: '/chickencraft/', blurb: 'Dig, build and strut. You are the chicken.', color: '#ff7a3d', color2: '#8a4dff', tags: ['Building', 'Creative'] },
    { id: 'bean-simulator', title: 'Bean Simulator', url: '/bean-simulator/', blurb: 'See the whole house from Little Bean’s height.', color: '#ffb02e', color2: '#c8553d', tags: ['Explore', 'Cozy'] },
    { id: 'vibekart', title: 'Vibekart', url: '/vibekart/', blurb: 'Synthwave racing on a brand-new track every time.', color: '#c04dff', color2: '#ff4f9a', tags: ['Racing', 'Endless tracks'] },
    { id: 'maze-explorer', title: 'Maze Explorer', url: '/arcade/games/maze-explorer/', blurb: 'Find the keys and beat the Beholder in a spooky dungeon.', color: '#54c94a', color2: '#4a55c9', tags: ['Dungeon', 'Spooky'] },
  ] },
  { id: 'arcade', name: 'Arcade', icon: 'stick', sky: ['#0d2a5c', '#3b4fc4', 'arcade'], games: [
    { id: 'teenage-turtles', title: 'Teenage Turtles', url: '/teenage-turtles/', blurb: 'They are ordinary turtles. Everyone else is having a terrible time.', color: '#3fae3a', color2: '#ffd23f', tags: ['Beat-em-up', '1 or 2 players'] },
    { id: 'bean-quiz', title: 'Bean Quiz', url: '/bean-quiz/', blurb: 'The Bean and Tiger host the silliest quiz on wheels.', color: '#ffc22e', color2: '#2e9bff', tags: ['Pass & play', 'Quiz'] },
    { id: 'worm', title: 'Worm', url: '/worm/', blurb: 'Tunnel, gobble treasure and dodge the birds.', color: '#ff86b3', color2: '#8fd5ff', tags: ['Touch first', 'Endless'] },
    { id: 'paws-vs-pixels', title: 'Paws vs. Pixels', url: '/paws-vs-pixels/', blurb: 'One shaggy dog against a room full of screens.', color: '#37c6ff', color2: '#e08a3c', tags: ['5 levels', 'Zoomies'] },
    { id: 'alien-from-mars', title: 'The Alien from Mars', url: '/arcade/games/alien-from-mars/', blurb: 'Beam up cows. Make them weird. Run from the army.', color: '#9b6bff', color2: '#5fe06a', tags: ['Disco cows', 'Chaos'] },
    { id: 'dollys-tennessee-quiz', title: 'Dolly’s Tennessee Quiz', url: '/dollys-tennessee-quiz/', blurb: 'Big hair, big heart, big Tennessee trivia.', color: '#ff5fae', color2: '#8a3f9e', tags: ['Pass & play', 'Quiz'] },
    { id: 'coin-collector', title: 'Coin Collector', url: '/arcade/games/coin-collector/', blurb: 'Jump, climb and grab every last coin.', color: '#43c05a', color2: '#ffc22e', tags: ['Platformer', '3 levels'] },
    { id: 'platform-runner', title: 'Platform Runner', url: '/arcade/games/platform-runner/', blurb: 'Stomp slimes, dodge spikes and beat the boss.', color: '#ff6a2e', color2: '#3f63d8', tags: ['Platformer', 'Boss fight'] },
  ] },
  { id: 'retro', name: 'Retro', icon: 'chip', sky: ['#10324a', '#1c8a8a', 'retro'], games: [
    { id: 'zombies', title: 'Veggies vs. Undead', system: 'c64', rom: 'zombies.prg', blurb: 'Plant peashooters and keep zombies off the lawn.', color: '#7bc043', color2: '#7a5cff', tags: ['Strategy'], by: 'drmortalwombat', licence: 'GPL-3.0', source: 'https://github.com/drmortalwombat/zombies' },
    { id: 'nova', title: 'Nova the Squirrel', system: 'nes', rom: 'nova.nes', blurb: 'A plucky squirrel with a bag full of borrowed powers.', color: '#4cc9f0', color2: '#f77f5b', tags: ['Platformer'], by: 'NovaSquirrel', licence: 'GPL-3.0', source: 'https://github.com/NovaSquirrel/NovaTheSquirrel' },
    { id: 'corescape', title: 'Core Escape', system: 'c64', rom: 'corescape.prg', blurb: 'Blast your way up and out in a proper C64 shooter.', color: '#ff5d5d', color2: '#4361ee', tags: ['Shooter'], by: 'drmortalwombat', licence: 'GPL-3.0', source: 'https://github.com/drmortalwombat/corescape' },
    { id: 'ucity', title: 'µCity', system: 'gb', rom: 'ucity.gbc', blurb: 'Build a whole tiny city on a Game Boy Color.', color: '#58b368', color2: '#f4d35e', tags: ['City builder'], by: 'AntonioND', licence: 'GPL-3.0', source: 'https://codeberg.org/SkyLyrac/ucity' },
    { id: 'thwaite', title: 'Thwaite', system: 'nes', rom: 'thwaite.nes', blurb: 'Protect the village with fireworks. Lots of fireworks.', color: '#5a6ff0', color2: '#ff9e3d', tags: ['Arcade'], by: 'Damian Yerrick', licence: 'GPL-3.0', source: 'https://github.com/pinobatch/thwaite-nes' },
    { id: 'tinybubbles', title: 'Tiny Bubbles', system: 'c64', rom: 'tinybubbles.d64', blurb: 'Pop matching bubbles. All squeezed into 4 kilobytes!', color: '#48bfe3', color2: '#ff70a6', tags: ['Puzzle'], by: 'SPixs', licence: 'GPL-3.0', source: 'https://github.com/SPixs/TinyBubbles' },
    { id: 'libbet', title: 'Libbet and the Magic Floor', system: 'gb', rom: 'libbet.gb', blurb: 'Roll over every tile. Sounds easy. It isn’t.', color: '#b07ce8', color2: '#8fd694', tags: ['Puzzle'], by: 'Damian Yerrick', licence: 'Zlib', source: 'https://github.com/pinobatch/libbet' },
    { id: 'retaliate', title: 'Retaliate', system: 'c64', rom: 'retaliate.d64', blurb: 'No ammo? Catch enemy shots and send them back.', color: '#ef476f', color2: '#26c6da', tags: ['Shooter'], by: 'Marcelo Lv Cabral', licence: 'MIT', source: 'https://github.com/lvcabral/retaliate64' },
    { id: 'croom', title: 'Concentration Room', system: 'nes', rom: 'croom.nes', blurb: 'The card-matching classic, for one or two players.', color: '#26a69a', color2: '#ffca3a', tags: ['2 players', 'Memory'], by: 'Damian Yerrick', licence: 'GPL-3.0', source: 'https://github.com/pinobatch/croom-nes' },
    { id: 'boa', title: 'Wild Boa Snake', system: 'c64', rom: 'boa.d64', blurb: 'Eat, grow and don’t bite yourself.', color: '#8ac926', color2: '#ff924c', tags: ['Snake'], by: 'Tobiasz Stamborski', licence: 'MIT', source: 'https://github.com/tstamborski/Wild-Boa-Snake' },
    { id: 'add', title: 'Add Your Own', action: 'add', blurb: 'Put your own classic games on this shelf.', color: '#ff4fa3', color2: '#ffc94a', tags: ['C64', 'NES, SNES, Sega', 'Game Boy'] },
  ] },
  { id: 'adventure', name: 'Adventures', icon: 'map', sky: ['#1b1440', '#3c3f8f', 'adventure'], games: [
    { id: 'sky', title: 'Beneath a Steel Sky', scumm: 'sky:sky', folder: 'sky', blurb: 'Foster and Joey the robot against a city with a secret.', color: '#e05d3a', color2: '#3d6fa8', tags: ['Voices', 'Sci-fi'], by: 'Revolution Software', licence: 'Freeware', source: 'https://www.scummvm.org/games/' },
    { id: 'queen', title: 'Flight of the Amazon Queen', scumm: 'queen:queen', folder: 'queen', blurb: 'Pilot Joe King crash-lands in a very silly jungle.', color: '#4caf50', color2: '#ffb347', tags: ['Voices', 'Comedy'], by: 'John Passfield & Steve Stamatiadis', licence: 'Freeware', source: 'https://www.scummvm.org/games/' },
    { id: 'lure', title: 'Lure of the Temptress', scumm: 'lure:lure', folder: 'lure', blurb: 'Escape the dungeon and free the village of Turnvale.', color: '#8d6bd1', color2: '#c98f3c', tags: ['Fantasy'], by: 'Revolution Software', licence: 'Freeware', source: 'https://www.scummvm.org/games/' },
    { id: 'soltys', title: 'Soltys', scumm: 'cge:soltys', folder: 'soltys', blurb: 'An odd little adventure from Poland about getting out.', color: '#f2b134', color2: '#3e8e7e', tags: ['Quirky'], by: 'LK Avalon', licence: 'Freeware', source: 'https://www.scummvm.org/games/' },
  ] },
];
export const SYSTEMS = {
  c64: { name: 'Commodore 64', core: 'vice_x64', ext: ['d64', 'prg', 't64', 'tap', 'crt', 'g64', 'd71', 'd81', 'p00'] },
  nes: { name: 'NES', core: 'fceumm', ext: ['nes', 'fds', 'unf'] },
  snes: { name: 'Super NES', core: 'snes9x', ext: ['sfc', 'smc'] },
  gb: { name: 'Game Boy', core: 'gambatte', ext: ['gb', 'gbc'] },
  gba: { name: 'Game Boy Advance', core: 'mgba', ext: ['gba'] },
  sega: { name: 'Sega Genesis', core: 'genesis_plus_gx', ext: ['md', 'gen', 'smd', 'sms', 'gg', 'bin'] },
  atari: { name: 'Atari 2600', core: 'stella2014', ext: ['a26'] },
};
export const LOCKED = { id: 'locked', title: 'Secret Games', action: 'unlock', blurb: 'These cabinets only open with the secret PIN.', color: '#8d4dff', color2: '#ffc94a', tags: ['Top secret'] };
/** Which emulator suits a file name, or null. */
export function systemFor(file) { const e = String(file).toLowerCase().split(/[?#]/)[0].split('.').pop(); for (const [k, s] of Object.entries(SYSTEMS)) if (s.ext.includes(e)) return k; return null; }
/** The page that plays a game. */
export function playUrl(g) { return g.url || (g.mine ? '/arcade/retro/?my=' + encodeURIComponent(g.id) : g.system ? '/arcade/retro/?g=' + g.id : g.scumm ? '/arcade/adventure/?g=' + g.id : null); }
export const artUrl = g => g.art === null ? null : g.art || (g.mine ? null : '/arcade/home/art/' + g.id + '.webp');
export const allGames = () => SHELVES.flatMap(s => s.games);
