// Shared by the retro and adventure players: start card, Home button, and hold Select+Start to go home.
import '@fontsource/shrikhand/latin-400.css';
import '@fontsource-variable/fredoka/index.css';
import './player.css';
import { artUrl } from './catalog.js';
import { makeArt } from './art.js';
import { ICON } from './icons.js';
export const goHome = () => { if (document.referrer && new URL(document.referrer).pathname.replace(/index\.html$/, '') === '/arcade/' && history.length > 1) history.back(); else location.href = '/arcade/'; };
export function shell(g, help, start) {
  const $ = q => document.querySelector(q); document.title = (g ? g.title : 'Not found') + ' · Pink Horse Arcade'; const home = $('.home'); home.innerHTML = ICON.home; home.onclick = goHome;
  if (!g) { $('#cover h1').textContent = 'That game isn’t here'; $('#cover p').textContent = 'It may have been removed from this browser.'; $('#go').textContent = 'Go back'; $('#go').onclick = goHome; $('#cover img').hidden = true; return null; }
  document.documentElement.style.setProperty('--c', g.color); $('#cover h1').textContent = g.title; $('#cover p').textContent = help; document.fonts.load('40px Shrikhand').finally(() => { const im = $('#cover img'), drawn = () => { im.onerror = null; im.src = makeArt(g).toDataURL(); }; im.onerror = drawn; const u = artUrl(g); u ? im.src = u : drawn(); });
  let begun = false; const go = () => { if (begun) return; begun = true; $('#go').hidden = true; $('#bar').hidden = false; start(ui); }; $('#go').onclick = go; $('#go').focus(); let since = 0, clear = false;
  const poll = now => { const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : []; const on = i => pads.some(p => p.buttons[i] && p.buttons[i].pressed); if (!on(0) && !on(9)) clear = true; if (clear && !begun && (on(0) || on(9))) go(); if (!begun && on(1)) return goHome(); if (on(8) && on(9)) { since = since || now; if (now - since > 900) return goHome(); } else since = 0; requestAnimationFrame(poll); }; requestAnimationFrame(poll);
  const ui = { progress: (k, text) => { $('#bar i').style.width = Math.round(Math.min(1, k) * 100) + '%'; if (text) $('#cover p').textContent = text; }, ready: () => { $('#cover').hidden = true; }, fail: m => { $('#cover').hidden = false; $('#bar').hidden = true; $('#cover p').textContent = m; $('#go').hidden = false; $('#go').textContent = 'Go back'; $('#go').onclick = goHome; } }; return ui;
}
