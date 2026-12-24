// Keyboard, Gamepad API, and multi-touch pointer input for 1P and 2P Split-Screen.
// Sign conventions (per SPEC.md 4.1):
//   steer: -1 (full left) .. +1 (full right)
//   gas: 0..1, brake: 0..1
//   boost: boolean, drift: boolean, airBrakeL: boolean, airBrakeR: boolean
//   pitch: -1 (nose down) .. +1 (nose up) when airborne

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

const SOLO_KEYS = {
  ArrowLeft: '0:l',
  KeyA: '0:l',
  ArrowRight: '0:r',
  KeyD: '0:r',
  ArrowUp: '0:u',
  KeyW: '0:u',
  ArrowDown: '0:d',
  KeyS: '0:d',
  Space: '0:boost',
  KeyX: '0:jump',
  KeyJ: '0:jump',
  KeyQ: '0:abl',
  KeyZ: '0:abl',
  KeyE: '0:abr',
  KeyC: '0:abr',
  ShiftLeft: '0:drift',
  ShiftRight: '0:drift',
};

const DUO_KEYS = {
  KeyA: '0:l',
  KeyD: '0:r',
  KeyW: '0:u',
  KeyS: '0:d',
  Space: '0:boost',
  KeyQ: '0:abl',
  KeyE: '0:abr',
  ShiftLeft: '0:drift',
  KeyF: '0:jump',
  KeyX: '0:jump',

  ArrowLeft: '1:l',
  ArrowRight: '1:r',
  ArrowUp: '1:u',
  ArrowDown: '1:d',
  Period: '1:jump',
  Enter: '1:boost',
  Slash: '1:drift',
  ShiftRight: '1:drift',
};

const NAV_KEYS = {
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  ArrowUp: 'up',
  KeyW: 'up',
  ArrowDown: 'down',
  KeyS: 'down',
  Enter: 'ok',
  Space: 'ok',
};

const keysHeld = new Set();
const touchButtons = [new Set(), new Set()];
const touchSteer = [0, 0];
const touchCleanups = [];
const prevPad = [{}, {}];
const ownDriver = [false, false]; // this player has used a keyboard or controller, so they work their own throttle

let callbacks = {};
let isDuoMode = false;
let touchVisible = false;
let initialized = false;
const inputOverrides = [null, null];

export function detectTouchEnvironment() {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('touch') === '1') return true;
    if (params.get('touch') === '0') return false;
  } catch {
    // Ignore URL errors
  }
  const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  const maxPts = typeof navigator !== 'undefined' && (navigator.maxTouchPoints || 0) > 0;
  const hasOntouch = 'ontouchstart' in window;
  const tesla = typeof navigator !== 'undefined' && /Tesla|QtCar/i.test(navigator.userAgent || '');
  return Boolean(coarse || maxPts || hasOntouch || tesla);
}

export function isTouchVisible() {
  return touchVisible;
}

export function setTouchVisible(visible) {
  touchVisible = Boolean(visible);
  if (typeof document !== 'undefined' && document.body) {
    document.body.classList.toggle('bz-touch', touchVisible);
  }
  callbacks.onTouchChange?.(touchVisible);
}

export function setPlayerCount(count) {
  const nextDuo = count > 1;
  if (nextDuo !== isDuoMode) {
    isDuoMode = nextDuo;
    releaseAll();
  }
}

export function setInputOverride(playerIndex, inputOrNull) {
  if (playerIndex !== 0 && playerIndex !== 1) return;
  inputOverrides[playerIndex] = inputOrNull ? { ...inputOrNull } : null;
}

function releaseAll() {
  keysHeld.clear();
  touchButtons[0].clear();
  touchButtons[1].clear();
  touchSteer[0] = 0;
  touchSteer[1] = 0;
  for (const fn of touchCleanups) fn();
}

export function initInput(cbs = {}) {
  callbacks = cbs || {};
  touchVisible = detectTouchEnvironment();
  if (typeof document !== 'undefined' && document.body) {
    document.body.classList.toggle('bz-touch', touchVisible);
  }

  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const map = isDuoMode ? DUO_KEYS : SOLO_KEYS;
    const mapped = map[e.code];
    if (mapped || /^(Arrow|Space|Slash)/.test(e.code)) {
      if (document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
      }
    }
    if (mapped) {
      keysHeld.add(mapped);
      ownDriver[Number(mapped[0])] = true;
    }

    if (e.repeat) return;

    if (e.code === 'Escape' || e.code === 'KeyP') {
      callbacks.pause?.();
      return;
    }
    if (e.code === 'KeyM') {
      callbacks.mute?.();
      return;
    }
    if (e.code === 'KeyR') {
      callbacks.reset?.(0);
      return;
    }

    const navDir = NAV_KEYS[e.code];
    if (navDir) {
      callbacks.nav?.(navDir);
    }
  });

  window.addEventListener('keyup', (e) => {
    keysHeld.delete(SOLO_KEYS[e.code]);
    keysHeld.delete(DUO_KEYS[e.code]);
  });

  window.addEventListener('blur', releaseAll);
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'touch' && !touchVisible) {
        setTouchVisible(true);
      }
    },
    true
  );
}

export function bindTouchControls(containerEl, playerIndex = 0) {
  if (!containerEl) return;

  const steerPad = containerEl.querySelector('[data-ctrl="steer"]');
  if (steerPad) {
    const knob = steerPad.querySelector('.bz-steer-knob') || steerPad.firstElementChild;
    let activePid = null;
    let originX = 0;
    let reach = 48;

    const applySteer = (val) => {
      const s = clamp(val, -1, 1);
      const clamped = Math.abs(s) < 0.05 ? 0 : s;
      touchSteer[playerIndex] = clamped;
      if (knob) {
        knob.style.setProperty('--sx', String(clamped));
      }
      steerPad.setAttribute('aria-valuenow', String(Math.round(clamped * 100)));
      steerPad.classList.toggle('left', clamped < -0.2);
      steerPad.classList.toggle('right', clamped > 0.2);
      steerPad.classList.toggle('on', activePid !== null);
    };

    const resetSteer = (e) => {
      if (e && e.pointerId !== undefined && e.pointerId !== activePid) return;
      activePid = null;
      applySteer(0);
    };

    steerPad.addEventListener('pointerdown', (e) => {
      if (activePid !== null) return;
      e.preventDefault();
      activePid = e.pointerId;
      try {
        steerPad.setPointerCapture(activePid);
      } catch {
        // Synthetic test pointer events may not have active pointer capture
      }
      ownDriver[playerIndex] = false;
      // The stick appears under the thumb, wherever it lands, so nobody has to look down to find it.
      const rect = steerPad.getBoundingClientRect();
      const half = (knob?.parentElement?.offsetWidth || 150) / 2;
      reach = half * 0.62;
      originX = clamp(e.clientX, rect.left + half, Math.max(rect.left + half, rect.right - half));
      const y = clamp(e.clientY, rect.top + half * 0.6, rect.bottom - half * 0.6);
      steerPad.style.setProperty('--px', `${originX - rect.left}px`);
      steerPad.style.setProperty('--py', `${y - rect.top}px`);
      applySteer((e.clientX - originX) / reach);
      callbacks.gesture?.();
    });

    steerPad.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activePid) return;
      applySteer((e.clientX - originX) / reach);
    });

    for (const evt of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      steerPad.addEventListener(evt, resetSteer);
    }

    touchCleanups.push(() => {
      activePid = null;
      applySteer(0);
    });
  }

  const buttons = containerEl.querySelectorAll('button[data-ctrl]');
  for (const btn of buttons) {
    const ctrl = btn.dataset.ctrl;
    if (!ctrl || ctrl === 'steer') continue;

    const activePointers = new Set();
    const syncState = () => {
      const on = activePointers.size > 0;
      btn.classList.toggle('on', on);
      if (on) {
        touchButtons[playerIndex].add(ctrl);
      } else {
        touchButtons[playerIndex].delete(ctrl);
      }
    };

    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      activePointers.add(e.pointerId);
      try {
        btn.setPointerCapture(e.pointerId);
      } catch {
        // Ignore in synthetic tests
      }
      syncState();
      callbacks.gesture?.();
    });

    const releaseBtn = (e) => {
      if (e && e.pointerId !== undefined) {
        activePointers.delete(e.pointerId);
      } else {
        activePointers.clear();
      }
      syncState();
    };

    for (const evt of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      btn.addEventListener(evt, releaseBtn);
    }

    touchCleanups.push(() => {
      activePointers.clear();
      syncState();
    });
  }
}

function readGamepadList() {
  if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') {
    return [];
  }
  const raw = navigator.getGamepads() || [];
  const connected = [];
  for (let i = 0; i < raw.length; i++) {
    const pad = raw[i];
    if (pad && pad.connected !== false) {
      connected.push(pad);
    }
  }
  return connected;
}

export function pollInputs(playerCount = 1, airStates = []) {
  setPlayerCount(playerCount);
  const pads = readGamepadList();
  const out = [];

  for (let i = 0; i < playerCount; i++) {
    const hasKey = (k) => keysHeld.has(`${i}:${k}`);
    const tBtns = touchButtons[i];

    // Keyboard + touch steering (-1 left, +1 right)
    let steer = (hasKey('r') ? 1 : 0) - (hasKey('l') ? 1 : 0) + touchSteer[i];
    let gas = hasKey('u') || tBtns.has('gas') ? 1 : 0;
    let brake = hasKey('d') || tBtns.has('brake') ? 1 : 0;
    let boost = hasKey('boost') || tBtns.has('boost');
    let airBrakeL = hasKey('abl');
    let airBrakeR = hasKey('abr');
    let drift = hasKey('drift') || tBtns.has('drift') || airBrakeL || airBrakeR;
    let jump = hasKey('jump') || tBtns.has('jump');
    let pitch = airStates[i] ? (hasKey('d') ? 1 : 0) - (hasKey('u') ? 1 : 0) : 0;

    if (touchVisible && !ownDriver[i] && !pads[i] && !brake) gas = 1;

    // Gamepad API polling (indices locked in SPEC.md 4.3)
    const pad = pads[i];
    if (pad) {
      const btnPressed = (idx) => {
        const b = pad.buttons?.[idx];
        return Boolean(b && (b.pressed || b.value > 0.4));
      };
      const btnVal = (idx) => {
        const b = pad.buttons?.[idx];
        if (!b) return 0;
        return typeof b.value === 'number' ? b.value : b.pressed ? 1 : 0;
      };

      const ax0 = pad.axes?.[0] ?? 0;
      if (Math.abs(ax0) > 0.14) {
        steer += Math.sign(ax0) * ((Math.abs(ax0) - 0.14) / 0.86);
      }
      if (btnPressed(14)) steer -= 1; // D-pad Left
      if (btnPressed(15)) steer += 1; // D-pad Right

      const ax1 = pad.axes?.[1] ?? 0;
      if (airStates[i]) {
        if (Math.abs(ax1) > 0.2) {
          pitch += Math.sign(ax1) * ((Math.abs(ax1) - 0.2) / 0.8);
        }
        if (btnPressed(12)) pitch -= 1; // D-pad Up -> nose down
        if (btnPressed(13)) pitch += 1; // D-pad Down -> nose up
      }

      gas = Math.max(gas, btnVal(7), btnPressed(0) ? 1 : 0); // RT(7) or A(0)
      brake = Math.max(brake, btnVal(6), btnPressed(1) ? 1 : 0); // LT(6) or B(1)
      boost = boost || btnPressed(2); // X(2)
      jump = jump || btnPressed(3); // Y(3)

      const lb = btnPressed(4); // LB(4)
      const rb = btnPressed(5); // RB(5)
      if (lb) airBrakeL = true;
      if (rb) airBrakeR = true;
      drift = drift || lb || rb;

      // Never intercept Select(8)+Start(9) exit combo for /arcade/exit.js
      const selectAndStart = btnPressed(8) && btnPressed(9);
      const was = prevPad[i];
      const edge = (key, active, fn) => {
        if (active && !was[key]) fn();
        was[key] = active;
      };

      edge('start', !selectAndStart && btnPressed(9), () => callbacks.pause?.());
      edge('ok', btnPressed(0), () => callbacks.nav?.('ok'));
      edge('back', btnPressed(1), () => callbacks.nav?.('back'));
      edge('left', btnPressed(14) || ax0 < -0.6, () => callbacks.nav?.('left'));
      edge('right', btnPressed(15) || ax0 > 0.6, () => callbacks.nav?.('right'));
      edge('up', btnPressed(12) || ax1 < -0.6, () => callbacks.nav?.('up'));
      edge('down', btnPressed(13) || ax1 > 0.6, () => callbacks.nav?.('down'));
    }

    let state = {
      steer: clamp(steer, -1, 1),
      gas: clamp(gas, 0, 1),
      brake: clamp(brake, 0, 1),
      boost: Boolean(boost),
      drift: Boolean(drift),
      jump: Boolean(jump),
      airBrakeL: Boolean(airBrakeL),
      airBrakeR: Boolean(airBrakeR),
      pitch: clamp(pitch, -1, 1),
    };

    const ov = inputOverrides[i];
    if (ov) {
      state = {
        steer: ov.steer !== undefined ? clamp(ov.steer, -1, 1) : state.steer,
        gas: ov.gas !== undefined ? clamp(ov.gas, 0, 1) : state.gas,
        brake: ov.brake !== undefined ? clamp(ov.brake, 0, 1) : state.brake,
        boost: ov.boost !== undefined ? Boolean(ov.boost) : state.boost,
        drift: ov.drift !== undefined ? Boolean(ov.drift) : state.drift,
        jump: ov.jump !== undefined ? Boolean(ov.jump) : state.jump,
        airBrakeL: ov.airBrakeL !== undefined ? Boolean(ov.airBrakeL) : state.airBrakeL,
        airBrakeR: ov.airBrakeR !== undefined ? Boolean(ov.airBrakeR) : state.airBrakeR,
        pitch: ov.pitch !== undefined ? clamp(ov.pitch, -1, 1) : state.pitch,
      };
    }

    out.push(state);
  }

  return out;
}
