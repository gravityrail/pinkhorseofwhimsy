// Plays classic console and computer games with EmulatorJS, hosted on this site.
import { allGames, SYSTEMS } from './catalog.js';
import * as library from './library.js';
import { shell } from './shell.js';
import { pads } from './pads.js';
const q = new URLSearchParams(location.search), DATA = '/arcade/vendor/emulatorjs/';
async function find() { if (q.get('my')) { const g = await library.get(q.get('my')).catch(() => null); return g && { ...library.card(g), raw: g }; } return allGames().find(g => g.id === q.get('g') && g.system); }
async function main() {
const g = await find().catch(() => null), sys = g && SYSTEMS[g.system];
const HELP = { c64: 'Commodore 64. Stick to move, Fire to start. On a keyboard: arrows and X.', default: 'Touch, controller or keyboard: arrows to move, X and Z for buttons, Enter for Start.' };
shell(g, g ? sys.name + '. ' + (HELP[g.system] || HELP.default).replace(sys.name + '. ', '') : '', ui => {
  ui.progress(.15, 'Warming up the ' + sys.name + '…'); let k = .15; const creep = setInterval(() => ui.progress(k += (0.95 - k) * .08), 250);
  const file = g.raw ? g.raw.file : g.rom, url = g.raw ? (g.raw.data ? new File([g.raw.data], file) : g.raw.url) : '/arcade/vendor/roms/' + g.rom; const done = () => { clearInterval(creep); ui.ready(); if (!(navigator.maxTouchPoints || matchMedia('(pointer: coarse)').matches)) return;
    document.body.append(pads(g.system, (p, i, v) => window.EJS_emulator.gameManager.simulateInput(p, i, v), g.system !== 'gb' && g.system !== 'gba')); const fit = () => document.body.classList.toggle('reserve', innerWidth > innerHeight && innerWidth / innerHeight < 1.6); fit(); addEventListener('resize', fit); dispatchEvent(new Event('resize')); };
  Object.assign(window, { EJS_player: '#game', EJS_core: sys.core, EJS_gameUrl: url, EJS_gameName: g.id.replace(/[^\w-]/g, ''), EJS_gameID: undefined, EJS_pathtodata: DATA, EJS_startOnLoaded: true, EJS_language: 'en-US', EJS_disableAutoLang: false, EJS_color: '#ff4fa3', EJS_backgroundColor: '#0c0416', EJS_threads: false, EJS_volume: .8, EJS_CacheLimit: 268435456,
    EJS_Buttons: { netplay: false, cheat: false, screenRecord: false, cacheManager: false, exitEmulation: false }, EJS_onGameStart: done, EJS_defaultOptions: g.system === 'c64' ? { 'virtual-gamepad': 'disabled', vice_joyport: '2', vice_autoloadwarp: 'enabled', vice_drive_sound_emulation: 'disabled' } : { 'virtual-gamepad': 'disabled' } });
  const s = document.createElement('script'); s.src = DATA + 'loader.js'; s.onerror = () => ui.fail('Couldn’t load the emulator. Are you online?'); document.body.append(s);
  setTimeout(() => { const e = document.querySelector('.ejs_error_text'); if (!document.querySelector('#cover').hidden && e) ui.fail(e.textContent); }, 45000); window.addEventListener('unhandledrejection', e => console.warn(e.reason));
});
}
main();
