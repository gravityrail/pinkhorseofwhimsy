import { ASSISTS } from './sim/assist.js';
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
      <div class="bz-callout" aria-hidden="true"></div>
    </div>
    <div class="bz-touch-layer" hidden>
      <div class="bz-steer" data-ctrl="steer" role="slider" aria-label="Player ${playerIndex + 1} steering" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="0">
        <div class="bz-stick" aria-hidden="true"><div class="bz-steer-knob"><span>◀</span><span>▶</span></div></div>
      </div>
      <div class="bz-touch-pads">
        <button type="button" data-ctrl="brake" aria-label="Player ${playerIndex + 1} brake">BRAKE</button>
        <button type="button" data-ctrl="drift" aria-label="Player ${playerIndex + 1} air-brake drift">DRIFT</button>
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

    this.root.append(this.hudGrid, this.pauseBtn, this.overlay, this.liveRegion);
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
    const label = muted ? 'AUDIO: MUTED' : 'AUDIO: ON';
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

  showTitle({ tracks, selectedTrack, players, muted, assists = ['racer', 'racer'] }) {
    this.overlayOpen = true;
    this.hudGrid.hidden = true;
    this.pauseBtn.hidden = true;
    this.overlay.hidden = false;
    this.overlay.className = 'bz-overlay title';

    const records = loadRecords();

    this.overlay.innerHTML = `
      <header class="bz-header">
        <h1 class="bz-logo">BEAN ZERO</h1>
        <p class="bz-tagline">Mach-Speed Hover Racing with Little Bean</p>
      </header>

      <div class="bz-showcase-spacer" aria-hidden="true"></div>

      <section class="bz-menu-dock" aria-label="Race Setup">
        <div class="bz-track-grid" role="group" aria-label="Select Circuit">
          ${tracks
            .map((t) => {
              const rec = records[t.id];
              const bestText = rec?.bestTime ? `Best ${formatTime(rec.bestTime)}` : 'No Record';
              const isSel = t.id === selectedTrack;
              return `
                <button type="button" class="bz-track-card ${isSel ? 'sel' : ''}" data-track="${t.id}" aria-pressed="${isSel}">
                  <span class="circuit">${t.difficulty || 'Circuit'}</span>
                  <span class="name">${t.name}</span>
                  <span class="meta">
                    <span>${t.subtitle}</span>
                    <span>• ${t.laps} Laps</span>
                    <span class="best">• ${bestText}</span>
                  </span>
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="bz-controls-row">
          <div class="bz-mode-group" role="group" aria-label="Player Mode">
            <button type="button" class="bz-mode-btn ${players === 1 ? 'sel' : ''}" data-players="1" aria-pressed="${players === 1}">1P SOLO</button>
            <button type="button" class="bz-mode-btn ${players === 2 ? 'sel' : ''}" data-players="2" aria-pressed="${players === 2}">2P SPLIT-SCREEN</button>
          </div>

          ${[0, 1]
            .map((p) => {
              const a = ASSISTS[assists[p]] || ASSISTS.racer;
              return `<button type="button" class="bz-chip-btn" data-help="${p}" ${p >= players ? 'hidden' : ''} aria-label="Player ${p + 1} driving help">${players > 1 ? `P${p + 1} ` : ''}HELP: ${a.name.toUpperCase()}</button>`;
            })
            .join('')}

          <button type="button" class="bz-race-btn" data-action="race">RACE!</button>

          <button type="button" class="bz-chip-btn" data-action="mute" aria-pressed="${muted ? 'true' : 'false'}">
            ${muted ? 'AUDIO: MUTED' : 'AUDIO: ON'}
          </button>

          <a class="bz-chip-btn" href="/arcade/" data-action="arcade">Back to Arcade</a>
        </div>

        <p class="bz-keys-hint">
          <kbd>W/A/S/D</kbd> or <kbd>Arrows</kbd> Steer &amp; Throttle · <kbd>Space</kbd>/<kbd>X</kbd> Boost · <kbd>Q/E</kbd> or <kbd>Shift</kbd> Air-Brake Drift · 2P: P1 <kbd>WASD</kbd>+<kbd>Space</kbd> / P2 <kbd>Arrows</kbd>+<kbd>Enter</kbd>
        </p>
      </section>
    `;

    this.overlay.querySelectorAll('[data-help]').forEach((btn) => {
      btn.addEventListener('click', () => this.callbacks.onCycleHelp?.(Number(btn.dataset.help)));
    });

    this.overlay.querySelectorAll('[data-track]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.track;
        this.overlay.querySelectorAll('[data-track]').forEach((el) => {
          const on = el === btn;
          el.classList.toggle('sel', on);
          el.setAttribute('aria-pressed', String(on));
        });
        this.callbacks.onSelectTrack?.(id);
      });
    });

    this.overlay.querySelectorAll('[data-players]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const count = Number(btn.dataset.players) === 2 ? 2 : 1;
        this.overlay.querySelectorAll('[data-players]').forEach((el) => {
          const on = el === btn;
          el.classList.toggle('sel', on);
          el.setAttribute('aria-pressed', String(on));
        });
        this.callbacks.onSelectPlayers?.(count);
      });
    });

    this.overlay.querySelector('[data-action="race"]')?.addEventListener('click', () => {
      this.callbacks.onRace?.();
    });

    this.overlay.querySelector('[data-action="mute"]')?.addEventListener('click', () => {
      this.callbacks.onToggleMute?.();
    });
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

  showPause({ muted }) {
    this.overlayOpen = true;
    this.pauseBtn.hidden = true;
    this.overlay.hidden = false;
    this.overlay.className = 'bz-overlay dim';

    this.overlay.innerHTML = `
      <div class="bz-modal-card" role="dialog" aria-modal="true" aria-label="Race Paused">
        <h1>PAUSED</h1>
        <div class="bz-controls-row">
          <button type="button" class="bz-race-btn" data-action="resume">RESUME</button>
          <button type="button" class="bz-chip-btn" data-action="restart">RESTART</button>
          <button type="button" class="bz-chip-btn" data-action="mute" aria-pressed="${muted ? 'true' : 'false'}">
            ${muted ? 'AUDIO: MUTED' : 'AUDIO: ON'}
          </button>
          <button type="button" class="bz-chip-btn" data-action="menu">MENU</button>
          <a class="bz-chip-btn" href="/arcade/" data-action="arcade">Back to Arcade</a>
        </div>
      </div>
    `;

    this.overlay.querySelector('[data-action="resume"]')?.addEventListener('click', () => this.callbacks.onResume?.());
    this.overlay.querySelector('[data-action="restart"]')?.addEventListener('click', () => this.callbacks.onRestart?.());
    this.overlay.querySelector('[data-action="mute"]')?.addEventListener('click', () => this.callbacks.onToggleMute?.());
    this.overlay.querySelector('[data-action="menu"]')?.addEventListener('click', () => this.callbacks.onMenu?.());
    this.overlay.querySelector('[data-action="resume"]')?.focus({ preventScroll: true });
  }

  showFinish({ track, snapshot, isNewRecord, record, muted }) {
    this.overlayOpen = true;
    this.pauseBtn.hidden = true;
    this.overlay.hidden = false;
    this.overlay.className = 'bz-overlay dim';

    const cars = [...(snapshot?.cars || [])].sort((a, b) => a.place - b.place);
    const p1 = cars.find((c) => c.isPlayer && c.playerIndex === 0) || cars[0];
    const ord = ordinalParts(p1?.place || 1);
    const finishSec = p1?.finishTime || snapshot?.raceTime || 0;
    const bestLapSec = p1?.bestLap || 0;

    this._announce(`Race finished! ${ord.num}${ord.suf} place in ${formatTime(finishSec)}`);

    this.overlay.innerHTML = `
      <div class="bz-modal-card" role="dialog" aria-modal="true" aria-label="Race Results">
        <h1>${p1?.place === 1 ? 'FIRST PLACE VICTORY' : `FINISHED ${ord.num}${ord.suf}`}</h1>
        <div class="bz-podium-summary">
          <span><strong>${track?.name || 'Circuit'}</strong></span>
          <span>Total: <strong>${formatTime(finishSec)}</strong></span>
          <span>Best Lap: <strong>${formatTime(bestLapSec)}</strong></span>
          ${record?.bestTime ? `<span>Track Record: <strong>${formatTime(record.bestTime)}</strong></span>` : ''}
        </div>
        ${isNewRecord ? '<div class="bz-record-badge">★ NEW TRACK RECORD! ★</div>' : ''}

        <div class="bz-standings" aria-label="Race Standings">
          ${cars
            .map((c) => {
              const p = ordinalParts(c.place);
              const t = c.finishTime ? formatTime(c.finishTime) : '--:--.--';
              const tag = c.isPlayer ? (this.playerCount > 1 ? ` (P${c.playerIndex + 1})` : ' (YOU)') : '';
              return `
                <div class="bz-standing-row ${c.isPlayer ? 'player' : ''}">
                  <span>${p.num}${p.suf} · ${c.name}${tag}</span>
                  <span>${t}</span>
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="bz-controls-row">
          <button type="button" class="bz-race-btn" data-action="next-track">Next Track</button>
          <button type="button" class="bz-chip-btn" data-action="restart">Race Again</button>
          <button type="button" class="bz-chip-btn" data-action="menu">Menu</button>
          <button type="button" class="bz-chip-btn" data-action="mute" aria-pressed="${muted ? 'true' : 'false'}">
            ${muted ? 'AUDIO: MUTED' : 'AUDIO: ON'}
          </button>
          <a class="bz-chip-btn" href="/arcade/" data-action="arcade">Back to Arcade</a>
        </div>
      </div>
    `;

    this.overlay.querySelector('[data-action="next-track"]')?.addEventListener('click', () => this.callbacks.onNextTrack?.());
    this.overlay.querySelector('[data-action="restart"]')?.addEventListener('click', () => this.callbacks.onRestart?.());
    this.overlay.querySelector('[data-action="menu"]')?.addEventListener('click', () => this.callbacks.onMenu?.());
    this.overlay.querySelector('[data-action="mute"]')?.addEventListener('click', () => this.callbacks.onToggleMute?.());
    this.overlay.querySelector('[data-action="next-track"]')?.focus({ preventScroll: true });
  }

  triggerCallout(playerIndex, text, bang = true) {
    const targets = playerIndex < 0 ? this.panes.slice(0, this.playerCount) : [this.panes[playerIndex]].filter(Boolean);
    for (const pane of targets) {
      pane.callout.textContent = text;
      pane.callout.className = 'bz-callout on';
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
      const resume = this.overlay.querySelector('[data-action="resume"]');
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
