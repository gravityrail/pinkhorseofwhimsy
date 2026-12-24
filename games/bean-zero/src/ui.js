import { ASSISTS } from './sim/assist.js';
import { bonesFound } from './flow.js';

const ART = `${import.meta.env?.BASE_URL || '/'}art/`;
const RECORDS_KEY = 'bz-records';

export function loadRecords() {
  try {
    const raw = localStorage.getItem(RECORDS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveRaceRecord(trackId, raceTime, bestLap) {
  const records = loadRecords();
  const prev = records[trackId] || {};
  let isNewRecord = false;
  const next = { ...prev };

  if (Number.isFinite(raceTime) && raceTime > 0) {
    if (!prev.bestTime || raceTime < prev.bestTime) {
      next.bestTime = Math.round(raceTime * 100) / 100;
      isNewRecord = true;
    }
  }
  if (Number.isFinite(bestLap) && bestLap > 0) {
    if (!prev.bestLap || bestLap < prev.bestLap) {
      next.bestLap = Math.round(bestLap * 100) / 100;
    }
  }

  records[trackId] = next;
  try {
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota / private mode
  }
  return { isNewRecord, record: next };
}

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '--:--.--';
  const totalCs = Math.floor(seconds * 100);
  const cs = totalCs % 100;
  const totalSec = Math.floor(totalCs / 100);
  const s = totalSec % 60;
  const m = Math.floor(totalSec / 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

function ordinalParts(place) {
  const n = Math.max(1, Math.round(place || 1));
  const mod100 = n % 100;
  let suf = 'TH';
  if (mod100 < 11 || mod100 > 13) {
    if (n % 10 === 1) suf = 'ST';
    else if (n % 10 === 2) suf = 'ND';
    else if (n % 10 === 3) suf = 'RD';
  }
  return { num: String(n), suf };
}

function createPaneDom(playerIndex) {
  const pane = document.createElement('div');
  pane.className = 'bz-pane';
  pane.dataset.player = String(playerIndex);

  pane.innerHTML = `
    <div class="bz-hud">
      <div class="bz-tl">
        <div class="bz-place-row">
          <div class="bz-place" aria-label="Race position"><b>1</b><sup>ST</sup></div>
          <div class="bz-lap">LAP 1/3</div>
        </div>
        <div class="bz-timer">00:00.00</div>
      </div>
      <canvas class="bz-tr-map" width="160" height="160" aria-hidden="true"></canvas>
      <div class="bz-dash">
        <div class="bz-speed-box">
          <span class="bz-speed-val">0</span>
          <span class="bz-speed-unit">KM/H</span>
        </div>
        <div class="bz-energy-wrap">
          <div class="bz-energy-label">
            <span>SHIELD / BOOST</span>
            <span class="tag ready">BOOST READY</span>
          </div>
          <div class="bz-energy-bar ready">
            <div class="bz-energy-fill"></div>
          </div>
        </div>
      </div>
      <div class="bz-wrong-way" aria-hidden="true">◀ WRONG WAY ▶</div>
      <div class="bz-banner" aria-hidden="true"><b></b><span></span></div>
      <div class="bz-callout" aria-hidden="true"></div>
    </div>
    <div class="bz-touch-layer" hidden>
      <div class="bz-steer" data-ctrl="steer" role="slider" aria-label="Player ${playerIndex + 1} steering" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="0">
        <div class="bz-stick" aria-hidden="true"><div class="bz-steer-knob"><span>◀</span><span>▶</span></div></div>
      </div>
      <div class="bz-touch-pads">
        <button type="button" data-ctrl="brake" aria-label="Player ${playerIndex + 1} brake">BRAKE</button>
        <button type="button" data-ctrl="drift" aria-label="Player ${playerIndex + 1} air-brake drift">DRIFT</button>
        <button type="button" data-ctrl="jump" aria-label="Player ${playerIndex + 1} jump">JUMP</button>
        <button type="button" data-ctrl="boost" aria-label="Player ${playerIndex + 1} boost">BOOST</button>
      </div>
    </div>
  `;

  return {
    root: pane,
    hud: pane.querySelector('.bz-hud'),
    placeNum: pane.querySelector('.bz-place b'),
    placeSup: pane.querySelector('.bz-place sup'),
    lap: pane.querySelector('.bz-lap'),
    timer: pane.querySelector('.bz-timer'),
    minimap: pane.querySelector('.bz-tr-map'),
    minimapCtx: pane.querySelector('.bz-tr-map').getContext('2d'),
    speedVal: pane.querySelector('.bz-speed-val'),
    energyTag: pane.querySelector('.bz-energy-label .tag'),
    energyBar: pane.querySelector('.bz-energy-bar'),
    energyFill: pane.querySelector('.bz-energy-fill'),
    wrongWay: pane.querySelector('.bz-wrong-way'),
    callout: pane.querySelector('.bz-callout'),
    banner: pane.querySelector('.bz-banner'),
    bannerTimer: 0,
    place: pane.querySelector('.bz-place'),
    touchLayer: pane.querySelector('.bz-touch-layer'),
    calloutTimer: 0,
  };
}

export class GameUI {
  constructor(mountParent, callbacks = {}) {
    this.callbacks = callbacks;
    this.root = document.createElement('div');
    this.root.className = 'bz-root';

    this.hudGrid = document.createElement('div');
    this.hudGrid.className = 'bz-hud-grid';
    this.hudGrid.hidden = true;

    this.panes = [createPaneDom(0), createPaneDom(1)];
    this.hudGrid.append(this.panes[0].root, this.panes[1].root);

    this.pauseBtn = document.createElement('button');
    this.pauseBtn.type = 'button';
    this.pauseBtn.className = 'bz-pause-btn';
    this.pauseBtn.dataset.action = 'pause';
    this.pauseBtn.setAttribute('aria-label', 'Pause race');
    this.pauseBtn.textContent = '❚❚';
    this.pauseBtn.hidden = true;
    this.pauseBtn.addEventListener('click', () => {
      this.callbacks.onPause?.();
    });

    this.overlay = document.createElement('div');
    this.overlay.className = 'bz-overlay';
    this.overlay.hidden = true;

    this.liveRegion = document.createElement('div');
    this.liveRegion.className = 'bz-sr-only';
    this.liveRegion.setAttribute('aria-live', 'polite');

    this.curtain = document.createElement('div');
    this.curtain.className = 'bz-curtain';
    this.blinking = false;

    this.root.append(this.hudGrid, this.pauseBtn, this.overlay, this.curtain, this.liveRegion);
    mountParent.append(this.root);

    this.panes.forEach((pane, idx) => {
      this.callbacks.onBindTouch?.(pane.touchLayer, idx);
    });

    this.overlayOpen = false;
    this.playerCount = 1;
    this.touchVisible = false;
    this.mapGeometry = null;
    this.lastAnnouncement = '';
  }

  isOverlayOpen() {
    return this.overlayOpen;
  }

  setTrackData(trackData) {
    if (!trackData || !Array.isArray(trackData.samples) || trackData.samples.length === 0) {
      this.mapGeometry = null;
      return;
    }

    const samples = trackData.samples;
    const step = Math.max(1, Math.floor(samples.length / 160));
    const pts = [];
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;

    for (let i = 0; i < samples.length; i += step) {
      const p = samples[i];
      pts.push({ x: p.x, z: p.z, pit: Boolean(p.pit) });
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.z < minZ) minZ = p.z;
      if (p.z > maxZ) maxZ = p.z;
    }

    const span = Math.max(1, maxX - minX, maxZ - minZ);
    const pad = 18;
    const drawSize = 160 - pad * 2;
    const scale = drawSize / span;
    const ox = pad + (drawSize - (maxX - minX) * scale) / 2;
    const oy = pad + (drawSize - (maxZ - minZ) * scale) / 2;

    this.mapGeometry = {
      pts: pts.map((p) => ({
        x: ox + (p.x - minX) * scale,
        y: oy + (p.z - minZ) * scale,
        pit: p.pit,
      })),
      project: (wx, wz) => ({
        x: ox + (wx - minX) * scale,
        y: oy + (wz - minZ) * scale,
      }),
    };
  }

  resize(width, height, playerCount = this.playerCount) {
    this.playerCount = playerCount;
    const duo = playerCount > 1;
    const stacked = duo && width < height;

    // Menus grow with the screen, so they are as easy to read and tap on a big one
    this.overlay.style.zoom = Math.max(1, Math.min(1.7, width / 1180, height / 860)).toFixed(3);
    this.hudGrid.classList.toggle('duo', duo);
    this.hudGrid.classList.toggle('stacked', stacked);

    const paneW = duo && !stacked ? width / 2 : width;
    const paneH = duo && stacked ? height / 2 : height;
    const u = Math.max(0.58, Math.min(1.25, Math.min(paneW / 540, paneH / 620)));

    this.panes.forEach((pane, idx) => {
      pane.root.hidden = idx >= playerCount;
      pane.root.style.setProperty('--u', u.toFixed(3));
    });
  }

  setTouchVisible(visible) {
    this.touchVisible = Boolean(visible);
    this.panes.forEach((pane, idx) => {
      pane.touchLayer.hidden = !this.touchVisible || idx >= this.playerCount;
    });
  }

  setMuted(muted) {
    const label = muted ? 'SOUND: OFF' : 'SOUND: ON';
    this.overlay.querySelectorAll('[data-action="mute"]').forEach((btn) => {
      btn.textContent = label;
      btn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    });
  }

  _announce(text) {
    if (!text || text === this.lastAnnouncement) return;
    this.lastAnnouncement = text;
    this.liveRegion.textContent = text;
  }

  /** Fills the overlay and wires every button that has a data-do name to its callback. */
  _open(kind, html, focus = '[data-first]') {
    this.overlayOpen = true;
    this.hudGrid.hidden = this.pauseBtn.hidden = true;
    this.overlay.hidden = false;
    this.overlay.className = `bz-overlay ${kind}`;
    this.overlay.innerHTML = html;
    this.overlay.querySelectorAll('[data-do]').forEach((el) => {
      el.addEventListener('click', () => this.callbacks[el.dataset.do]?.(el.dataset.with === undefined ? undefined : Number.isNaN(Number(el.dataset.with)) ? el.dataset.with : Number(el.dataset.with)));
    });
    this.overlay.querySelector(focus)?.focus({ preventScroll: true });
  }

  _soundButton(muted) {
    return `<button type="button" class="bz-chip" data-action="mute" data-do="onToggleMute" aria-pressed="${muted}">${muted ? 'SOUND: OFF' : 'SOUND: ON'}</button>`;
  }

  /** Fades to black, runs `change` while nothing can be seen, and fades back. */
  blink(change) {
    this.blinking = true;
    this.curtain.classList.add('on');
    setTimeout(() => {
      change();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        this.curtain.classList.remove('on');
        this.blinking = false;
      }));
    }, 330);
  }

  showGate() {
    this._open('gate', `
      <button type="button" class="bz-gate" data-first data-do="onStart" aria-label="Start Bean Zero">
        <span class="bz-gate-ring" aria-hidden="true"></span>
        <span class="bz-gate-word">TAP TO START</span>
      </button>`);
  }

  showFilm(line) {
    this._open('film', `<p class="bz-caption">${line}</p><button type="button" class="bz-chip bz-skip" data-first data-do="onSkip">SKIP ▸</button>`);
    this._announce(line);
  }

  slamTitle() {
    const logo = this.overlay.querySelector('.bz-logo');
    logo?.classList.add('slam');
  }

  showTitle({ players, muted, assists = ['racer', 'racer'], cups = 0, focus }) {
    const help = [0, 1].slice(0, players).map((p) => {
      const a = ASSISTS[assists[p]] || ASSISTS.racer;
      return `<button type="button" class="bz-chip" data-help="${p}" data-do="onCycleHelp" data-with="${p}" aria-label="Player ${p + 1} driving help: ${a.name}">${players > 1 ? `P${p + 1} ` : ''}HELP: <b>${a.name.toUpperCase()}</b></button>`;
    }).join('');
    this._open('title', `
      <div class="bz-menu">
        <h1 class="bz-logo"><span>BEAN</span><span>ZERO</span></h1>
        <p class="bz-tagline">Nine of the fastest racers alive.<br>And one very small dog.</p>
        <button type="button" class="bz-big" data-first data-action="gp" data-do="onGrandPrix"><b>GRAND PRIX</b><small>Three worlds, one champion${cups ? ` · ${cups} ${cups === 1 ? 'cup' : 'cups'} won` : ''}</small></button>
        <button type="button" class="bz-big second" data-action="choose" data-do="onChooseTrack"><b>SINGLE RACE</b><small>Pick a circuit, beat your time</small></button>
        <div class="bz-row" role="group" aria-label="Players">
          ${[1, 2].map((n) => `<button type="button" class="bz-chip ${players === n ? 'sel' : ''}" data-players="${n}" data-do="onSelectPlayers" data-with="${n}" aria-pressed="${players === n}">${n === 1 ? '1 PLAYER' : '2 PLAYERS'}</button>`).join('')}
        </div>
        <div class="bz-row">${help}</div>
        <div class="bz-row small">
          ${this._soundButton(muted)}
          <button type="button" class="bz-chip" data-do="onOpening">OPENING</button>
          <a class="bz-chip" href="/arcade/">ARCADE</a>
        </div>
        <p class="bz-keys">${players === 2 ? 'P1 <kbd>WASD</kbd> <kbd>Space</kbd> boost <kbd>F</kbd> jump <kbd>Q</kbd><kbd>E</kbd> drift · P2 <kbd>Arrows</kbd> <kbd>Enter</kbd> boost <kbd>.</kbd> jump <kbd>/</kbd> drift' : '<kbd>Arrows</kbd> or <kbd>WASD</kbd> drive · <kbd>Space</kbd> boost · <kbd>X</kbd> jump · <kbd>Q</kbd><kbd>E</kbd> drift · or a gamepad'}</p>
      </div>`, focus);
  }

  showCircuits({ tracks, selectedTrack }) {
    const records = loadRecords();
    this._open('circuits', `
      <h2 class="bz-heading">CHOOSE A CIRCUIT</h2>
      <div class="bz-cards">
        ${tracks.map((t) => {
          const found = bonesFound(t.id).length, best = records[t.id]?.bestTime;
          return `<button type="button" class="bz-card" data-track="${t.id}" data-do="onTrack" data-with="${t.id}" ${t.id === selectedTrack ? 'data-first' : ''} style="--pic:url(${ART}card-${t.id}.webp)">
            <span class="level">${t.difficulty}</span><b>${t.name}</b><span>${t.subtitle}</span>
            <span class="facts"><i>${best ? `BEST ${formatTime(best)}` : `${(t.lengthM / 1000).toFixed(1)} KM · ${t.laps} LAPS`}</i><i class="bones" aria-label="${found} of 3 golden bones found">${[0, 1, 2].map((k) => `<svg viewBox="0 0 24 12" class="${k < found ? 'got' : ''}"><path d="M5 1a3 3 0 0 0-2.6 4.4A3 3 0 1 0 7 9h10a3 3 0 1 0 4.6-3.6A3 3 0 1 0 17 3H7a3 3 0 0 0-2-2z"/></svg>`).join('')}</i></span>
          </button>`;
        }).join('')}
      </div>
      <button type="button" class="bz-chip" data-action="back" data-do="onBack">◂ BACK</button>`);
  }

  showBrief({ track, race, races }) {
    this._open('brief', `
      <div class="bz-brief"><small>${race ? `GRAND PRIX · RACE ${race} OF ${races}` : track.difficulty.toUpperCase()}</small><b>${track.name}</b><span>${track.subtitle}</span></div>
      <button type="button" class="bz-chip bz-skip" data-first data-do="onSkip">RACE ▸</button>`);
    this._announce(track.name);
  }

  /** A place gained or lost makes the number jump. */
  popPlace(player, up) {
    const el = this.panes[player]?.place;
    if (!el) return;
    el.classList.remove('up', 'down');
    void el.offsetWidth;
    el.classList.add(up ? 'up' : 'down');
  }

  /** A lap event: its name in large letters, and what to do about it underneath. */
  triggerBanner(title, line) {
    for (const pane of this.panes.slice(0, this.playerCount)) {
      pane.banner.querySelector('b').textContent = title;
      pane.banner.querySelector('span').textContent = line;
      pane.banner.classList.remove('on');
      void pane.banner.offsetWidth;
      pane.banner.classList.add('on');
      pane.bannerTimer = 4.2;
    }
    this._announce(`${title}. ${line}`);
  }

  showRace(playerCount, touchVisible) {
    this.overlayOpen = false;
    this.overlay.hidden = true;
    this.overlay.innerHTML = '';
    this.hudGrid.hidden = false;
    this.pauseBtn.hidden = false;
    this.playerCount = playerCount;
    this.panes.forEach((pane, idx) => {
      pane.root.hidden = idx >= playerCount;
      pane.callout.textContent = '';
      pane.callout.className = 'bz-callout';
      pane.wrongWay.classList.remove('on');
    });
    this.setTouchVisible(touchVisible);
  }

  showPause({ muted, cup }) {
    this._open('dim', `
      <div class="bz-panel" role="dialog" aria-modal="true" aria-label="Paused">
        <h2 class="bz-heading">PAUSED</h2>
        <button type="button" class="bz-big" data-first data-action="resume" data-do="onResume"><b>CARRY ON</b></button>
        <div class="bz-row">
          ${cup ? '' : '<button type="button" class="bz-chip" data-action="restart" data-do="onRestart">START AGAIN</button>'}
          ${this._soundButton(muted)}
          <button type="button" class="bz-chip" data-action="menu" data-do="onMenu">${cup ? 'LEAVE THE GRAND PRIX' : 'MENU'}</button>
        </div>
      </div>`);
    this.hudGrid.hidden = false;
  }

  _rows(rows) {
    return rows.map((r) => `<li class="${r.isPlayer ? `me p${r.playerIndex + 1}` : ''}"><i>${r.n}</i><b>${r.name}</b>${r.extra ? `<em>${r.extra}</em>` : ''}<span>${r.value}</span></li>`).join('');
  }

  showFinish({ track, snapshot, hero, isNewRecord, record, cup }) {
    const cars = [...snapshot.cars].sort((a, b) => a.place - b.place), ord = ordinalParts(hero.place), won = hero.place === 1;
    this._announce(`${hero.name} finished ${ord.num}${ord.suf} in ${formatTime(hero.finishTime)}`);
    const rows = cup
      ? cup.standings.map((s) => ({ ...s, n: s.rank, extra: s.last ? `+${s.last}` : '', value: `${s.points} PTS` }))
      : cars.map((c) => ({ ...c, n: c.place, value: c.finishTime ? formatTime(c.finishTime) : 'racing' }));
    this._open('results', `
      <div class="bz-panel" role="dialog" aria-modal="true" aria-label="Results">
        <p class="bz-place-big ${won ? 'won' : ''}"><b>${ord.num}</b><sup>${ord.suf}</sup></p>
        <h2 class="bz-heading">${this.playerCount > 1 ? `${hero.name.replace(' (P2)', '')} wins the duel!` : won ? 'What a race!' : hero.place <= 3 ? 'On the podium!' : 'So close. Again?'}</h2>
        <p class="bz-times"><span>${track.name}</span><span>TIME <b>${formatTime(hero.finishTime)}</b></span><span>BEST LAP <b>${formatTime(hero.bestLap)}</b></span>${isNewRecord ? '<span class="new">NEW RECORD</span>' : record?.bestTime ? `<span>RECORD <b>${formatTime(record.bestTime)}</b></span>` : ''}</p>
        ${cup ? `<p class="bz-sub">GRAND PRIX AFTER RACE ${cup.race} OF ${cup.races}</p>` : ''}
        <ol class="bz-table">${this._rows(rows)}</ol>
        <button type="button" class="bz-big" data-first data-action="next-track" data-do="onNext"><b>${cup ? (cup.last ? 'FINAL RESULT' : 'NEXT RACE') : 'NEXT CIRCUIT'}</b></button>
        <div class="bz-row">
          ${cup ? '' : '<button type="button" class="bz-chip" data-action="restart" data-do="onRestart">RACE AGAIN</button>'}
          <button type="button" class="bz-chip" data-action="menu" data-do="onMenu">MENU</button>
        </div>
      </div>`);
  }

  showChampion({ standings, best }) {
    const ord = ordinalParts(best.rank), won = best.rank === 1;
    this._open('results champion', `
      <div class="bz-panel" role="dialog" aria-modal="true" aria-label="Grand Prix result">
        <p class="bz-place-big ${won ? 'won' : ''}"><b>${ord.num}</b><sup>${ord.suf}</sup></p>
        <h2 class="bz-heading">${won ? `${best.name.replace(' (P2)', '')}, Grand Prix champion!` : best.rank <= 3 ? 'On the Grand Prix podium!' : `${standings[0].name} takes the cup. This time.`}</h2>
        <ol class="bz-table">${this._rows(standings.map((s) => ({ ...s, n: s.rank, extra: s.wins ? `${s.wins} ${s.wins === 1 ? 'win' : 'wins'}` : '', value: `${s.points} PTS` })))}</ol>
        <button type="button" class="bz-big" data-first data-do="onGrandPrix"><b>RACE IT AGAIN</b></button>
        <div class="bz-row"><button type="button" class="bz-chip" data-action="menu" data-do="onMenu">MENU</button></div>
      </div>`);
    this._announce(won ? 'Grand Prix champion!' : `Grand Prix over. ${ord.num}${ord.suf} place.`);
  }

  triggerCallout(playerIndex, text, bang = true) {
    const targets = playerIndex < 0 ? this.panes.slice(0, this.playerCount) : [this.panes[playerIndex]].filter(Boolean);
    for (const pane of targets) {
      pane.callout.textContent = text;
      pane.callout.className = `bz-callout on${text.length > 11 ? ' long' : ''}`;
      if (bang) {
        void pane.callout.offsetWidth;
        pane.callout.classList.add('bang');
      }
      pane.calloutTimer = 1.25;
    }
    this._announce(text);
  }

  stepTimers(dt) {
    for (const pane of this.panes) {
      if (pane.bannerTimer > 0 && (pane.bannerTimer -= dt) <= 0) pane.banner.classList.remove('on');
      if (pane.calloutTimer > 0) {
        pane.calloutTimer -= dt;
        if (pane.calloutTimer <= 0) {
          pane.callout.classList.remove('on');
        }
      }
    }
  }

  updateHud(snapshot) {
    if (!snapshot || !Array.isArray(snapshot.cars)) return;

    for (let i = 0; i < this.playerCount; i++) {
      const pane = this.panes[i];
      const car = snapshot.cars.find((c) => c.isPlayer && c.playerIndex === i);
      if (!car) continue;

      const ord = ordinalParts(car.place);
      if (pane.placeNum.textContent !== ord.num) pane.placeNum.textContent = ord.num;
      if (pane.placeSup.textContent !== ord.suf) pane.placeSup.textContent = ord.suf;

      const lapNum = Math.min(snapshot.laps, Math.max(1, car.lap));
      const lapStr = `LAP ${lapNum}/${snapshot.laps}`;
      if (pane.lap.textContent !== lapStr) pane.lap.textContent = lapStr;

      pane.timer.textContent = formatTime(snapshot.raceTime);
      pane.timer.classList.toggle('hurry', lapNum === snapshot.laps);

      pane.speedVal.textContent = String(Math.max(0, Math.round(car.speedKmh)));
      pane.speedVal.classList.toggle('boost', Boolean(car.boosting || car.padBoost));

      const energyPct = Math.max(0, Math.min(100, car.energy)) / 100;
      pane.energyFill.style.transform = `scaleX(${energyPct.toFixed(3)})`;

      const isReady = car.energy > 12;
      const isLow = car.energy < 25;
      pane.energyBar.classList.toggle('ready', isReady && !isLow);
      pane.energyBar.classList.toggle('low', isLow);

      if (car.recharging) {
        pane.energyTag.textContent = 'RECHARGING';
        pane.energyTag.className = 'tag recharge';
      } else if (isLow) {
        pane.energyTag.textContent = 'LOW SHIELD!';
        pane.energyTag.className = 'tag low';
      } else if (isReady) {
        pane.energyTag.textContent = 'BOOST READY';
        pane.energyTag.className = 'tag ready';
      } else {
        pane.energyTag.textContent = 'CHARGING';
        pane.energyTag.className = 'tag';
      }

      pane.wrongWay.classList.toggle('on', Boolean(car.wrongWay));

      this._drawMinimap(pane, snapshot.cars, car);
    }
  }

  _drawMinimap(pane, cars, focusCar) {
    const ctx = pane.minimapCtx;
    if (!ctx || !this.mapGeometry) return;

    ctx.clearRect(0, 0, 160, 160);

    // Track loop
    const pts = this.mapGeometry.pts;
    ctx.beginPath();
    pts.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 6;
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Pit strip highlight
    ctx.beginPath();
    let drawingPit = false;
    for (let i = 0; i < pts.length; i++) {
      if (pts[i].pit) {
        if (!drawingPit) {
          ctx.moveTo(pts[i].x, pts[i].y);
          drawingPit = true;
        } else {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
      } else {
        drawingPit = false;
      }
    }
    ctx.strokeStyle = '#ff4fa3';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Rival dots
    for (const c of cars) {
      if (c.isPlayer) continue;
      const p = this.mapGeometry.project(c.x, c.z);
      ctx.fillStyle = '#ffd447';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Player dots
    for (const c of cars) {
      if (!c.isPlayer) continue;
      const p = this.mapGeometry.project(c.x, c.z);
      const isFocus = c.index === focusCar.index;
      ctx.fillStyle = c.playerIndex === 0 ? '#ff4fa3' : '#2cf59b';
      ctx.beginPath();
      ctx.arc(p.x, p.y, isFocus ? 5.4 : 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  }

  navigateMenu(dir) {
    if (!this.overlayOpen) return false;
    if (dir === 'back') {
      const resume = this.overlay.querySelector('[data-action="resume"], [data-action="back"]');
      if (resume) {
        resume.click();
        return true;
      }
      return false;
    }

    const focusables = [...this.overlay.querySelectorAll('button:not([hidden]), a[href]:not([hidden])')];
    if (focusables.length === 0) return false;

    const current = focusables.includes(document.activeElement) ? document.activeElement : focusables[0];
    if (dir === 'ok') {
      current.click();
      return true;
    }

    const curRect = current.getBoundingClientRect();
    const cx = curRect.left + curRect.width / 2;
    const cy = curRect.top + curRect.height / 2;
    let best = null;
    let bestScore = Infinity;

    for (const el of focusables) {
      if (el === current) continue;
      const r = el.getBoundingClientRect();
      const dx = r.left + r.width / 2 - cx;
      const dy = r.top + r.height / 2 - cy;
      let primary = 0;
      let ortho = 0;
      if (dir === 'left') {
        primary = -dx;
        ortho = Math.abs(dy);
      } else if (dir === 'right') {
        primary = dx;
        ortho = Math.abs(dy);
      } else if (dir === 'up') {
        primary = -dy;
        ortho = Math.abs(dx);
      } else if (dir === 'down') {
        primary = dy;
        ortho = Math.abs(dx);
      }
      if (primary < 8) continue;
      const score = primary + ortho * 2.1;
      if (score < bestScore) {
        bestScore = score;
        best = el;
      }
    }

    if (best) {
      best.focus({ preventScroll: true });
    } else {
      const idx = focusables.indexOf(current);
      const step = dir === 'left' || dir === 'up' ? -1 : 1;
      focusables[(idx + step + focusables.length) % focusables.length].focus({ preventScroll: true });
    }
    return true;
  }
}
