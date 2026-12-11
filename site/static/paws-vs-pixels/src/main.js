import { audio } from './audio.js';
import { LEVELS } from './constants.js';
import { GameEngine } from './game.js';
import { Renderer } from './renderer.js';
import { storage } from './storage.js';

const canvas = document.getElementById('gameCanvas');
const renderer = new Renderer(canvas);

// Screens & HUD elements
const hudOverlay = document.getElementById('hudOverlay');
const titleOverlay = document.getElementById('titleOverlay');
const levelSelectOverlay = document.getElementById('levelSelectOverlay');
const resultOverlay = document.getElementById('resultOverlay');

const hudScore = document.getElementById('hudScore');
const hudComboPill = document.getElementById('hudComboPill');
const hudCombo = document.getElementById('hudCombo');
const hudComboBar = document.getElementById('hudComboBar');
const hudLevelTitle = document.getElementById('hudLevelTitle');
const hudTarget = document.getElementById('hudTarget');
const hudTime = document.getElementById('hudTime');
const hudHearts = document.getElementById('hudHearts');
const hudZoomiesBtn = document.getElementById('hudZoomiesBtn');
const hudZoomiesFill = document.getElementById('hudZoomiesFill');
const hudZoomiesText = document.getElementById('hudZoomiesText');

// Dialogs
const leaderboardDialog = document.getElementById('leaderboardDialog');
const helpDialog = document.getElementById('helpDialog');
const photoDialog = document.getElementById('photoDialog');
const pauseDialog = document.getElementById('pauseDialog');

const leaderboardBody = document.getElementById('leaderboardBody');
const lbStageCol = document.getElementById('lbStageCol');
const tabStoryLb = document.getElementById('tabStoryLb');
const tabEndlessLb = document.getElementById('tabEndlessLb');

const levelGrid = document.getElementById('levelGrid');
const totalStoryBadge = document.getElementById('totalStoryBadge');

const resultBadge = document.getElementById('resultBadge');
const resultTitle = document.getElementById('resultTitle');
const resultStars = document.getElementById('resultStars');
const resultScore = document.getElementById('resultScore');
const resultRank = document.getElementById('resultRank');
const resultCombo = document.getElementById('resultCombo');
const resultDetails = document.getElementById('resultDetails');
const initialsForm = document.getElementById('initialsForm');
const initialsInput = document.getElementById('initialsInput');
const btnResultPrimary = document.getElementById('btnResultPrimary');

const btnMute = document.getElementById('btnMute');
const btnTitleMute = document.getElementById('btnTitleMute');
const musicVolSlider = document.getElementById('musicVolSlider');
const sfxVolSlider = document.getElementById('sfxVolSlider');
const shakeToggle = document.getElementById('shakeToggle');

let activeLbTab = 'story';
let pendingResultPayload = null;
let hudCache = {};

const engine = new GameEngine(audio, renderer, handleGameEvent);

// Apply persisted settings
function syncSettingsUI() {
  const settings = storage.getSettings();
  audio.setSettings(settings);
  engine.screenShakeEnabled = settings.screenShake;
  musicVolSlider.value = Math.round(settings.musicVol * 100);
  sfxVolSlider.value = Math.round(settings.sfxVol * 100);
  shakeToggle.checked = settings.screenShake;
  btnMute.textContent = settings.muted ? '🔇' : '🔊';
  btnTitleMute.textContent = settings.muted ? 'AUDIO: OFF' : 'AUDIO: ON';
}
syncSettingsUI();

// Safari fallback for <dialog closedby="any"> light-dismiss
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  }
}

// Clear returnValue on dialog close so stale values never leak
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });
}

function showScreen(screenName) {
  titleOverlay.classList.toggle('hidden', screenName !== 'title');
  levelSelectOverlay.classList.toggle('hidden', screenName !== 'levelSelect');
  resultOverlay.classList.toggle('hidden', screenName !== 'result');
  hudOverlay.classList.toggle('hidden', screenName !== 'playing');
}

function handleGameEvent(type, payload) {
  if (type === 'stateChange') {
    if (payload === 'title') {
      showScreen('title');
      if (pauseDialog.open) pauseDialog.close();
    } else if (payload === 'playing') {
      showScreen('playing');
      if (pauseDialog.open) pauseDialog.close();
    } else if (payload === 'paused') {
      if (!pauseDialog.open) pauseDialog.showModal();
    }
    return;
  }

  if (type === 'levelComplete' || type === 'victory' || type === 'gameOver') {
    showResultScreen(type, payload);
  }
}

function showResultScreen(type, payload) {
  pendingResultPayload = { type, ...payload };
  showScreen('result');

  const isWin = type === 'levelComplete' || type === 'victory';
  resultBadge.textContent =
    type === 'victory'
      ? 'CHRISTMAS MIRACLE VICTORY!'
      : type === 'levelComplete'
        ? `LEVEL ${payload.levelId} CLEAR!`
        : 'NAP TIME! TRY AGAIN';

  if (isWin) {
    resultTitle.textContent = payload.levelName;
    resultStars.textContent = '★'.repeat(payload.stars) + '☆'.repeat(3 - payload.stars);
    resultStars.classList.remove('hidden');
    storage.recordLevelResult(payload.levelId, payload.score, payload.stars, payload.rank);
    resultDetails.textContent = `Belly Rubs: ${payload.pets} · Parries: ${payload.parries} · Christmas Miracles: ${payload.miracles}`;
  } else {
    resultTitle.textContent =
      payload.playType === 'endless' ? `Endless Wave ${payload.wave}` : `Level ${payload.levelId}`;
    resultStars.classList.add('hidden');
    resultDetails.textContent = payload.reason || 'Griff ran out of hearts on the rug!';
  }

  resultScore.textContent = payload.score.toLocaleString();
  resultRank.textContent = payload.rank;
  resultCombo.textContent = `x${payload.maxCombo}`;

  if (type === 'levelComplete') {
    btnResultPrimary.textContent = `NEXT: LEVEL ${payload.levelId + 1}`;
    btnResultPrimary.classList.remove('hidden');
  } else if (type === 'victory') {
    btnResultPrimary.textContent = 'PLAY ENDLESS LAN';
    btnResultPrimary.classList.remove('hidden');
  } else {
    btnResultPrimary.classList.add('hidden');
  }

  const lbMode = payload.playType === 'endless' ? 'endless' : 'story';
  const qualifies = storage.qualifiesForLeaderboard(lbMode, payload.score);
  initialsForm.classList.toggle('hidden', !qualifies);
  if (qualifies) {
    initialsInput.focus();
  }
}

function renderLevelGrid() {
  const levelsState = storage.getLevelsState();
  totalStoryBadge.textContent = `TOTAL STORY BEST: ${storage.getTotalStoryScore().toLocaleString()}`;
  levelGrid.innerHTML = '';

  for (const cfg of LEVELS) {
    const info = levelsState[cfg.id] || { unlocked: cfg.id === 1, bestScore: 0, stars: 0, bestRank: null };
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'level-tile';
    tile.disabled = !info.unlocked;

    const starsStr = '★'.repeat(info.stars) + '☆'.repeat(3 - info.stars);
    tile.innerHTML = `
      <div class="level-tile-top">
        <span>LEVEL ${cfg.id}</span>
        <span>${info.unlocked ? starsStr : 'LOCKED'}</span>
      </div>
      <div class="level-tile-name">${cfg.name}</div>
      <div class="level-tile-sub">${cfg.subtitle}</div>
      <div class="level-tile-best">Best: ${info.bestScore.toLocaleString()} ${info.bestRank ? `(${info.bestRank})` : ''}</div>
    `;
    tile.addEventListener('click', () => {
      audio.uiClick();
      engine.startStoryLevel(cfg.id);
    });
    levelGrid.appendChild(tile);
  }
}

function renderLeaderboard(mode) {
  activeLbTab = mode;
  tabStoryLb.classList.toggle('active', mode === 'story');
  tabEndlessLb.classList.toggle('active', mode === 'endless');
  lbStageCol.textContent = mode === 'story' ? 'LEVEL' : 'WAVE';

  const entries = storage.getLeaderboard(mode);
  leaderboardBody.innerHTML = '';
  entries.forEach((entry, idx) => {
    const tr = document.createElement('tr');
    const stageVal = mode === 'story' ? `LVL ${entry.level || 1}` : `WAVE ${entry.wave || 1}`;
    tr.innerHTML = `
      <td>#${idx + 1}</td>
      <td>${entry.initials}</td>
      <td>${entry.score.toLocaleString()}</td>
      <td>${stageVal}</td>
      <td>${entry.rank}</td>
      <td>${entry.date || ''}</td>
    `;
    leaderboardBody.appendChild(tr);
  });
}

// Button Wiring
document.getElementById('btnPlayStory').addEventListener('click', () => {
  audio.uiClick();
  engine.startStoryLevel(1);
});

document.getElementById('btnPlayEndless').addEventListener('click', () => {
  audio.uiClick();
  engine.startEndless();
});

document.getElementById('btnLevelSelect').addEventListener('click', () => {
  audio.uiClick();
  renderLevelGrid();
  showScreen('levelSelect');
});

document.getElementById('btnLevelBack').addEventListener('click', () => {
  audio.uiClick();
  showScreen('title');
});

document.getElementById('btnOpenLeaderboard').addEventListener('click', () => {
  audio.uiClick();
  renderLeaderboard('story');
  leaderboardDialog.showModal();
});

document.getElementById('btnOpenHelp').addEventListener('click', () => {
  audio.uiClick();
  helpDialog.showModal();
});

document.getElementById('btnOpenPhoto').addEventListener('click', () => {
  audio.uiClick();
  photoDialog.showModal();
});

tabStoryLb.addEventListener('click', () => {
  audio.uiClick();
  renderLeaderboard('story');
});

tabEndlessLb.addEventListener('click', () => {
  audio.uiClick();
  renderLeaderboard('endless');
});

function toggleMute() {
  const cur = storage.getSettings();
  storage.saveSettings({ muted: !cur.muted });
  syncSettingsUI();
  audio.uiClick();
}
btnMute.addEventListener('click', toggleMute);
btnTitleMute.addEventListener('click', toggleMute);

document.getElementById('btnPause').addEventListener('click', () => {
  audio.uiClick();
  engine.togglePause();
});

document.getElementById('btnResume').addEventListener('click', () => {
  audio.uiClick();
  engine.togglePause();
});

document.getElementById('btnRestartLevel').addEventListener('click', () => {
  audio.uiClick();
  pauseDialog.close();
  if (engine.state.playType === 'endless') engine.startEndless();
  else engine.startStoryLevel(engine.state.levelId);
});

document.getElementById('btnPauseMenu').addEventListener('click', () => {
  audio.uiClick();
  pauseDialog.close();
  engine.returnToTitle();
});

hudZoomiesBtn.addEventListener('click', () => {
  engine.triggerZoomies();
});

musicVolSlider.addEventListener('input', () => {
  storage.saveSettings({ musicVol: Number(musicVolSlider.value) / 100 });
  syncSettingsUI();
});

sfxVolSlider.addEventListener('input', () => {
  storage.saveSettings({ sfxVol: Number(sfxVolSlider.value) / 100 });
  syncSettingsUI();
});

shakeToggle.addEventListener('change', () => {
  storage.saveSettings({ screenShake: shakeToggle.checked });
  syncSettingsUI();
});

initialsForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!pendingResultPayload) return;
  const mode = pendingResultPayload.playType === 'endless' ? 'endless' : 'story';
  storage.addLeaderboardEntry(mode, {
    initials: initialsInput.value,
    score: pendingResultPayload.score,
    level: pendingResultPayload.levelId,
    wave: pendingResultPayload.wave,
    rank: pendingResultPayload.rank,
  });
  initialsForm.classList.add('hidden');
  audio.treat();
  renderLeaderboard(mode);
  leaderboardDialog.showModal();
});

btnResultPrimary.addEventListener('click', () => {
  audio.uiClick();
  if (!pendingResultPayload) return;
  if (pendingResultPayload.type === 'levelComplete') {
    engine.startStoryLevel(pendingResultPayload.levelId + 1);
  } else {
    engine.startEndless();
  }
});

document.getElementById('btnResultReplay').addEventListener('click', () => {
  audio.uiClick();
  if (!pendingResultPayload) return;
  if (pendingResultPayload.playType === 'endless') engine.startEndless();
  else engine.startStoryLevel(pendingResultPayload.levelId);
});

document.getElementById('btnResultScores').addEventListener('click', () => {
  audio.uiClick();
  const mode = pendingResultPayload?.playType === 'endless' ? 'endless' : 'story';
  renderLeaderboard(mode);
  leaderboardDialog.showModal();
});

document.getElementById('btnResultTitle').addEventListener('click', () => {
  audio.uiClick();
  engine.returnToTitle();
});

// Keyboard & Canvas Controls
window.addEventListener('keydown', (e) => {
  if (!e.isTrusted && e.target !== window) return;

  if (document.querySelector('dialog[open]')) {
    if (e.code === 'Escape' && pauseDialog.open) {
      e.preventDefault();
      engine.togglePause();
    }
    return;
  }

  if (e.code === 'Enter' && engine.state.mode === 'title') {
    e.preventDefault();
    audio.uiClick();
    engine.startStoryLevel(1);
    return;
  }

  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
    e.preventDefault();
  }
  if (e.repeat) return;

  if (e.code === 'KeyM') {
    toggleMute();
    return;
  }
  if (e.code === 'Escape' || e.code === 'KeyP') {
    if (engine.state.mode === 'playing' || engine.state.mode === 'paused') {
      engine.togglePause();
    }
    return;
  }

  engine.handleKeyDown(e.code);
});

window.addEventListener('keyup', (e) => {
  if (!e.isTrusted && e.target !== window) return;
  engine.handleKeyUp(e.code);
});

canvas.addEventListener('mousedown', (e) => {
  if (engine.state.mode !== 'playing') return;
  if (e.button === 0) {
    engine.beginBarkCharge();
  } else if (e.button === 2) {
    engine.triggerDash();
  }
});

window.addEventListener('mouseup', (e) => {
  if (e.button === 0) {
    engine.releaseBark();
  }
});

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

// Auto-pause if window loses focus mid-game
window.addEventListener('blur', () => {
  engine.keys.clear();
  if (engine.state.mode === 'playing') {
    engine.togglePause();
  }
});

// Reactive dirty-checked HUD sync
function syncHUD() {
  const s = engine.state;
  if (s.mode !== 'playing') return;

  const scoreTxt = s.score.toLocaleString();
  if (hudCache.score !== scoreTxt) {
    hudCache.score = scoreTxt;
    hudScore.textContent = scoreTxt;
  }

  if (hudCache.combo !== s.combo) {
    hudCache.combo = s.combo;
    hudCombo.textContent = `x${s.combo}`;
    hudComboPill.classList.toggle('hot', s.combo >= 5);
  }

  const comboPct = s.combo > 1 ? Math.round((s.comboTimer / 5.5) * 100) : 0;
  if (hudCache.comboPct !== comboPct) {
    hudCache.comboPct = comboPct;
    hudComboBar.style.width = `${comboPct}%`;
  }

  const timeVal = Math.ceil(s.timeLeft);
  if (hudCache.time !== timeVal) {
    hudCache.time = timeVal;
    hudTime.textContent = String(timeVal);
  }

  const lvlTxt =
    s.playType === 'story'
      ? `LVL ${s.levelId} · ${LEVELS[s.levelId - 1].name}`
      : `ENDLESS · WAVE ${s.wave}`;
  if (hudCache.lvl !== lvlTxt) {
    hudCache.lvl = lvlTxt;
    hudLevelTitle.textContent = lvlTxt;
    hudTarget.textContent =
      s.playType === 'story'
        ? `Goal: ${LEVELS[s.levelId - 1].targetScore.toLocaleString()}`
        : 'Survive & Score!';
  }

  const heartsTxt = '♥'.repeat(s.hearts) + '♡'.repeat(Math.max(0, s.maxHearts - s.hearts));
  if (hudCache.hearts !== heartsTxt) {
    hudCache.hearts = heartsTxt;
    hudHearts.textContent = heartsTxt;
  }

  const zPct = s.griff.zoomiesTimer > 0 ? 100 : Math.floor(s.griff.zoomiesMeter);
  const zActive = s.griff.zoomiesTimer > 0;
  if (hudCache.zPct !== zPct || hudCache.zActive !== zActive) {
    hudCache.zPct = zPct;
    hudCache.zActive = zActive;
    hudZoomiesFill.style.width = `${zPct}%`;
    hudZoomiesBtn.disabled = zPct < 100 || zActive;
    hudZoomiesBtn.classList.toggle('ready', zPct >= 100 && !zActive);
    hudZoomiesText.textContent = zActive
      ? 'ZOOMIES ACTIVE!'
      : zPct >= 100
        ? 'ZOOMIES READY! [F]'
        : `ZOOMIES ${zPct}%`;
  }
}

// Main 60fps loop
let lastTime = performance.now();
function loop(now) {
  const dt = (now - lastTime) / 1000;
  lastTime = now;

  engine.update(dt);
  renderer.render(engine.state, audio);
  syncHUD();

  requestAnimationFrame(loop);
}

showScreen('title');
requestAnimationFrame(loop);
