import {
  ARENA_BOUNDS,
  CANVAS_H,
  CANVAS_W,
  ENDLESS_CONFIG,
  FURNITURE_COLLIDERS,
  GRIFF_START,
  GUYS_CONFIG,
  LEVELS,
  RANKS,
  ROOM_PROPS,
  RUG_BOUNDS,
  SCORES,
} from './constants.js';

const NOTIF_TYPES = [
  { label: '@here', color: '#3b82f6' },
  { label: 'SLACK', color: '#ec4899' },
  { label: '404', color: '#f97316' },
  { label: 'P0!', color: '#ef4444' },
  { label: 'PING', color: '#06b6d4' },
];

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function dist(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

export class GameEngine {
  constructor(audio, renderer, onEvent) {
    this.audio = audio;
    this.renderer = renderer;
    this.onEvent = onEvent;

    this.keys = new Set();
    this.screenShakeEnabled = true;

    this.state = this._createInitialState();
    this._resetEntitiesForTitle();
  }

  _createInitialState() {
    return {
      mode: 'title', // 'title' | 'playing' | 'paused' | 'levelComplete' | 'gameOver' | 'victory'
      playType: 'story', // 'story' | 'endless'
      levelId: 1,
      wave: 1,
      time: 0,
      dt: 0.016,
      elapsed: 0,
      timeLeft: 65,
      score: 0,
      combo: 1,
      maxCombo: 1,
      comboTimer: 0,
      hearts: 3,
      maxHearts: 3,
      hitstop: 0,
      shakeMag: 0,
      flashAlpha: 0,
      bossMode: false,
      tvBanner: 'PAWS VS. PIXELS',
      miracleTimer: 0,
      miracleCount: 0,
      parryCount: 0,
      petCount: 0,
      stockingCooldown: 0,
      stockingShake: 0,
      backpackCooldown: 0,
      archWarning: 0,
      notifTimer: 2.0,
      groupChatTimer: 7.0,
      secretTimer: 12.0,
      treatTimer: 5.5,
      hintsDone: { bark: false, dash: false, pet: false },
      router: { active: false, charge: 0, pulseFlash: 0 },
      secretEyes: { active: false, timer: 0 },
      griff: this._createGriff(),
      guys: [],
      roombas: [],
      notifications: [],
      groupChats: [],
      pickups: [],
      shockwaves: [],
      particles: [],
      popups: [],
    };
  }

  _createGriff() {
    return {
      x: GRIFF_START.x,
      y: GRIFF_START.y,
      vx: 0,
      vy: 0,
      facing: Math.PI / 2,
      hopZ: 0,
      barkCharge: 0,
      chargingBark: false,
      barkAnim: 0,
      dashTimer: 0,
      dashCooldown: 0,
      dashDirX: 1,
      dashDirY: 0,
      invulnTimer: 0,
      happyTimer: 0,
      zoomiesMeter: 0,
      zoomiesTimer: 0,
      trail: [],
    };
  }

  _createGuys(levelCfg) {
    return GUYS_CONFIG.map((cfg) => ({
      ...cfg,
      trance: 22 + Math.random() * 18,
      shield: levelCfg.bossMode && cfg.id !== 'dave' ? 2 : cfg.shieldMax,
      stunTimer: 0,
      petProgress: 0,
      propCooldown: 0,
      unplugged: false,
      unplugTimer: 0,
      speechText: '',
      speechTimer: 0,
    }));
  }

  _resetEntitiesForTitle() {
    const s = this.state;
    s.mode = 'title';
    s.tvBanner = 'LIVING ROOM LAN';
    s.guys = this._createGuys(LEVELS[0]);
    s.griff = this._createGriff();
    s.roombas = [];
    s.notifications = [];
    s.groupChats = [];
    s.pickups = [];
    s.shockwaves = [];
    s.particles = [];
    s.popups = [];
  }

  startStoryLevel(levelId, carryScore = 0) {
    const cfg = LEVELS.find((l) => l.id === levelId) || LEVELS[0];
    const s = this.state;
    this._clearTransientEntities();
    s.mode = 'playing';
    s.playType = 'story';
    s.levelId = cfg.id;
    s.wave = cfg.id;
    s.elapsed = 0;
    s.timeLeft = cfg.duration;
    s.score = carryScore;
    s.combo = 1;
    s.maxCombo = 1;
    s.comboTimer = 0;
    s.hearts = 3;
    s.bossMode = cfg.bossMode;
    s.tvBanner = cfg.tvBanner;
    s.miracleTimer = 0;
    s.miracleCount = 0;
    s.parryCount = 0;
    s.petCount = 0;
    s.stockingCooldown = 0;
    s.backpackCooldown = 0;
    s.notifTimer = 1.6;
    s.groupChatTimer = 5.0;
    s.secretTimer = 10.0;
    s.treatTimer = 4.5;
    s.hintsDone = { bark: false, dash: false, pet: false };
    s.router = { active: cfg.routerActive, charge: 2, pulseFlash: 0 };
    s.secretEyes = { active: false, timer: 0 };
    s.griff = this._createGriff();
    s.guys = this._createGuys(cfg);

    for (let i = 0; i < cfg.roombaCount; i++) {
      this._spawnRoomba(cfg.roombaSpeed, i);
    }

    this.audio.init();
    this.audio.setMode(cfg.bossMode ? 'boss' : 'gameplay');
    this._spawnAmbientTreats(2);
    this.onEvent('stateChange', s.mode);
  }

  startEndless() {
    const s = this.state;
    this._clearTransientEntities();
    s.mode = 'playing';
    s.playType = 'endless';
    s.levelId = 0;
    s.wave = 1;
    s.elapsed = 0;
    s.timeLeft = ENDLESS_CONFIG.waveDuration;
    s.score = 0;
    s.combo = 1;
    s.maxCombo = 1;
    s.comboTimer = 0;
    s.hearts = 3;
    s.bossMode = false;
    s.tvBanner = 'ENDLESS WAVE 1';
    s.miracleTimer = 0;
    s.miracleCount = 0;
    s.parryCount = 0;
    s.petCount = 0;
    s.stockingCooldown = 0;
    s.backpackCooldown = 0;
    s.notifTimer = 1.6;
    s.groupChatTimer = 8.0;
    s.secretTimer = 11.0;
    s.treatTimer = 4.0;
    s.hintsDone = { bark: true, dash: true, pet: true };
    s.router = { active: false, charge: 0, pulseFlash: 0 };
    s.secretEyes = { active: false, timer: 0 };
    s.griff = this._createGriff();
    s.guys = this._createGuys(LEVELS[1]);
    this._spawnRoomba(130, 0);

    this.audio.init();
    this.audio.setMode('gameplay');
    this._spawnAmbientTreats(2);
    this.onEvent('stateChange', s.mode);
  }

  _clearTransientEntities() {
    const s = this.state;
    s.roombas = [];
    s.notifications = [];
    s.groupChats = [];
    s.pickups = [];
    s.shockwaves = [];
    s.particles = [];
    s.popups = [];
    s.hitstop = 0;
    s.shakeMag = 0;
    s.flashAlpha = 0;
  }

  returnToTitle() {
    this._resetEntitiesForTitle();
    this.audio.setMode('title');
    this.onEvent('stateChange', 'title');
  }

  togglePause() {
    if (this.state.mode === 'playing') {
      this.state.mode = 'paused';
      this.onEvent('stateChange', 'paused');
    } else if (this.state.mode === 'paused') {
      this.state.mode = 'playing';
      this.onEvent('stateChange', 'playing');
    }
  }

  // ---- Input Handlers ----

  handleKeyDown(code) {
    this.keys.add(code);
    if (this.state.mode !== 'playing') return;

    if (code === 'Space') {
      this.beginBarkCharge();
    } else if (code === 'ShiftLeft' || code === 'ShiftRight' || code === 'KeyE') {
      this.triggerDash();
    } else if (code === 'KeyF' || code === 'KeyQ') {
      this.triggerZoomies();
    }
  }

  handleKeyUp(code) {
    this.keys.delete(code);
    if (code === 'Space' && this.state.mode === 'playing') {
      this.releaseBark();
    }
  }

  beginBarkCharge() {
    if (this.state.mode !== 'playing') return;
    const g = this.state.griff;
    if (!g.chargingBark) {
      g.chargingBark = true;
      g.barkCharge = 0;
    }
  }

  releaseBark() {
    const g = this.state.griff;
    if (!g.chargingBark) return;
    const isSuper = g.barkCharge >= 0.35;
    g.chargingBark = false;
    g.barkCharge = 0;
    if (this.state.mode === 'playing') {
      this._executeBark(isSuper);
    }
  }

  triggerDash() {
    if (this.state.mode !== 'playing') return;
    const g = this.state.griff;
    if (g.dashCooldown > 0 || g.dashTimer > 0) return;

    const move = this._getMoveVector();
    let dx = move.x;
    let dy = move.y;
    if (dx === 0 && dy === 0) {
      dx = Math.cos(g.facing);
      dy = Math.sin(g.facing);
    }
    const len = Math.hypot(dx, dy) || 1;
    g.dashDirX = dx / len;
    g.dashDirY = dy / len;
    g.facing = Math.atan2(g.dashDirY, g.dashDirX);
    g.dashTimer = 0.2;
    g.dashCooldown = 1.05;
    g.invulnTimer = Math.max(g.invulnTimer, 0.24);
    this.audio.dash();
    this._spawnParticles(g.x, g.y, '#e7decb', 8, 130);
  }

  triggerZoomies() {
    if (this.state.mode !== 'playing') return;
    const g = this.state.griff;
    if (g.zoomiesMeter < 100 || g.zoomiesTimer > 0) return;

    g.zoomiesMeter = 0;
    g.zoomiesTimer = 8.0;
    g.invulnTimer = 8.0;
    this.state.flashAlpha = 0.45;
    this._addShake(9);
    this.audio.zoomiesStart();
    this.audio.setMode('zoomies');
    this._spawnPopup(g.x, g.y - 45, 'ZOOMIES OVERDRIVE!!', '#fde047', 24);
    this._spawnShockwave(g.x, g.y, 290, '#fde047', 7);
    this._spawnParticles(g.x, g.y, '#fde047', 28, 260, 'rect');
  }

  // ---- Main Simulation Step ----

  update(rawDt) {
    const dt = Math.min(0.05, Math.max(0.001, rawDt));
    const s = this.state;
    s.dt = dt;
    s.time += dt;
    this.audio.updateBeat(dt);

    // Ambient title screen animation
    if (s.mode === 'title') {
      this._updateAmbientTitle(dt);
      return;
    }

    if (s.mode !== 'playing') {
      this._updateParticlesAndPopups(dt);
      return;
    }

    // Decay screen FX
    s.shakeMag = Math.max(0, s.shakeMag - dt * 28);
    s.flashAlpha = Math.max(0, s.flashAlpha - dt * 2.2);

    if (s.hitstop > 0) {
      s.hitstop -= dt;
      return;
    }

    s.elapsed += dt;
    s.timeLeft = Math.max(0, s.timeLeft - dt);
    if (s.miracleTimer > 0) s.miracleTimer -= dt;
    if (s.stockingCooldown > 0) s.stockingCooldown -= dt;
    if (s.stockingShake > 0) s.stockingShake -= dt;
    if (s.backpackCooldown > 0) s.backpackCooldown -= dt;
    if (s.archWarning > 0) s.archWarning -= dt;

    // Combo timer decay
    if (s.combo > 1) {
      s.comboTimer -= dt;
      if (s.comboTimer <= 0) {
        s.combo = 1;
      }
    }

    this._updateGriff(dt);
    this._updateGuys(dt);
    this._updateRouter(dt);
    this._updateNotifications(dt);
    this._updateGroupChats(dt);
    this._updateRoombas(dt);
    this._updatePickups(dt);
    this._updateSecretEyes(dt);
    this._updateShockwaves(dt);
    this._updateParticlesAndPopups(dt);
    this._checkChristmasMiracle();
    this._checkLevelOrWaveEnd();
  }

  _updateAmbientTitle(dt) {
    const s = this.state;
    // Gentle cozy fireplace embers & Griff tail/breathing
    if (Math.random() < dt * 7) {
      this._spawnParticles(960 + (Math.random() - 0.5) * 80, 315, '#ff9f43', 1, 45);
    }
    this._updateParticlesAndPopups(dt);
  }

  _getCurrentDifficulty() {
    const s = this.state;
    if (s.playType === 'story') {
      return LEVELS.find((l) => l.id === s.levelId) || LEVELS[0];
    }
    const w = s.wave;
    return {
      notifInterval: Math.max(1.4, ENDLESS_CONFIG.baseNotifInterval - (w - 1) * 0.28),
      notifSpeed: Math.min(280, ENDLESS_CONFIG.baseNotifSpeed + (w - 1) * 14),
      roombaSpeed: Math.min(215, 130 + (w - 1) * 10),
      routerActive: w >= 2,
      groupChatActive: w >= 3,
      secretEyesActive: w >= 2,
      tranceMult: 1 + (w - 1) * 0.14,
      bossMode: w >= 5,
    };
  }

  _getMoveVector() {
    let x = 0;
    let y = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y += 1;
    return { x, y };
  }

  _updateGriff(dt) {
    const s = this.state;
    const g = s.griff;

    if (g.barkAnim > 0) g.barkAnim -= dt;
    if (g.dashCooldown > 0) g.dashCooldown -= dt;
    if (g.invulnTimer > 0) g.invulnTimer -= dt;
    if (g.happyTimer > 0) g.happyTimer -= dt;

    if (g.chargingBark) {
      g.barkCharge += dt;
    }

    // Zoomies timer
    if (g.zoomiesTimer > 0) {
      g.zoomiesTimer -= dt;
      if (Math.random() < dt * 26) {
        this._spawnParticles(g.x, g.y - 6, '#fde047', 1, 60);
      }
      if (g.zoomiesTimer <= 0) {
        const cfg = this._getCurrentDifficulty();
        this.audio.setMode(cfg.bossMode ? 'boss' : 'gameplay');
      }
    }

    const onRug =
      g.x >= RUG_BOUNDS.minX &&
      g.x <= RUG_BOUNDS.maxX &&
      g.y >= RUG_BOUNDS.minY &&
      g.y <= RUG_BOUNDS.maxY;

    if (g.dashTimer > 0) {
      g.dashTimer -= dt;
      const dashSpeed = g.zoomiesTimer > 0 ? 790 : 660;
      g.vx = g.dashDirX * dashSpeed;
      g.vy = g.dashDirY * dashSpeed;
      g.hopZ = Math.sin((g.dashTimer / 0.2) * Math.PI) * 18;
      g.trail.push({ x: g.x, y: g.y, alpha: 0.9 });
      this._checkDashInteractions();
    } else {
      g.hopZ = Math.max(0, g.hopZ - dt * 120);
      const move = this._getMoveVector();
      const mag = Math.hypot(move.x, move.y);
      const maxSpeed = g.zoomiesTimer > 0 ? 450 : 305;
      const accel = onRug ? 2300 : 1750;
      const friction = onRug ? 12 : 8.5;

      if (mag > 0) {
        const nx = move.x / mag;
        const ny = move.y / mag;
        g.vx += nx * accel * dt;
        g.vy += ny * accel * dt;
        const spd = Math.hypot(g.vx, g.vy);
        if (spd > maxSpeed) {
          g.vx = (g.vx / spd) * maxSpeed;
          g.vy = (g.vy / spd) * maxSpeed;
        }
        g.facing = Math.atan2(ny, nx);
      } else {
        g.vx -= g.vx * Math.min(1, friction * dt);
        g.vy -= g.vy * Math.min(1, friction * dt);
      }

      if (g.zoomiesTimer > 0 && Math.random() < dt * 20) {
        g.trail.push({ x: g.x, y: g.y, alpha: 0.8 });
      }
    }

    // Fade trail
    for (let i = g.trail.length - 1; i >= 0; i--) {
      g.trail[i].alpha -= dt * 4.5;
      if (g.trail[i].alpha <= 0) g.trail.splice(i, 1);
    }

    // Move & resolve smooth sliding collisions
    g.x += g.vx * dt;
    g.y += g.vy * dt;
    this._resolveArenaCollisions(g, 20);

    // Passive interactions while walking/zooming: Alan's power cord + backpack + Zoomies aura!
    const alan = s.guys.find((guy) => guy.id === 'alan');
    if (alan && !alan.unplugged && dist(g.x, g.y, alan.prop.x, alan.prop.y) < alan.prop.r + 12) {
      this._triggerGuyProp(alan);
    }
    if (s.backpackCooldown <= 0 && dist(g.x, g.y, ROOM_PROPS.backpack.x, ROOM_PROPS.backpack.y) < ROOM_PROPS.backpack.r) {
      this._triggerBackpack();
    }

    // Zoomies overdrive contact disruption aura
    if (g.zoomiesTimer > 0) {
      for (const guy of s.guys) {
        if (guy.stunTimer <= 0 && dist(g.x, g.y, guy.petZone.x, guy.petZone.y) < 76) {
          this._disruptGuy(guy, 100, true);
        }
      }
    }
  }

  _resolveArenaCollisions(ent, radius) {
    ent.x = clamp(ent.x, ARENA_BOUNDS.minX + radius, ARENA_BOUNDS.maxX - radius);
    ent.y = clamp(ent.y, ARENA_BOUNDS.minY + radius, ARENA_BOUNDS.maxY - radius);

    for (const box of FURNITURE_COLLIDERS) {
      const closestX = clamp(ent.x, box.x, box.x + box.w);
      const closestY = clamp(ent.y, box.y, box.y + box.h);
      const dx = ent.x - closestX;
      const dy = ent.y - closestY;
      const d = Math.hypot(dx, dy);

      if (d < radius) {
        if (d > 0.001) {
          const push = radius - d;
          ent.x += (dx / d) * push;
          ent.y += (dy / d) * push;
        } else {
          // Inside box fallback: push toward nearest horizontal edge
          const leftDist = ent.x - box.x;
          const rightDist = box.x + box.w - ent.x;
          if (leftDist < rightDist) ent.x = box.x - radius;
          else ent.x = box.x + box.w + radius;
        }
      }
    }
  }

  _checkDashInteractions() {
    const s = this.state;
    const g = s.griff;

    for (const guy of s.guys) {
      if (guy.propCooldown <= 0 && dist(g.x, g.y, guy.prop.x, guy.prop.y) < guy.prop.r + 22) {
        this._triggerGuyProp(guy);
        s.hintsDone.dash = true;
      }
      // Snuggle Crit when dashing into a distracted guy's Golden Petting Zone!
      if (guy.stunTimer > 0 && dist(g.x, g.y, guy.petZone.x, guy.petZone.y) < guy.petZone.r + 12) {
        this._completePetBurst(guy, true);
      }
    }
  }

  _executeBark(isSuper) {
    const s = this.state;
    const g = s.griff;
    const radius = isSuper ? 265 : 150;

    s.hintsDone.bark = true;
    g.barkAnim = isSuper ? 0.34 : 0.2;
    this.audio.bark(isSuper);
    this._spawnShockwave(g.x, g.y, radius, isSuper ? '#ffe066' : '#67e8f9', isSuper ? 7 : 4);
    this._addShake(isSuper ? 8 : 3.5);

    // 1. Parry incoming Notification Orbs!
    let parriedAny = false;
    for (const n of s.notifications) {
      if (!n.parried && dist(g.x, g.y, n.x, n.y) <= radius) {
        n.parried = true;
        n.speed = 460;
        const target = this._findNearestFocusedGuy(n.x, n.y);
        if (target) {
          const ang = Math.atan2(target.seatY - n.y, target.seatX - n.x);
          n.vx = Math.cos(ang) * n.speed;
          n.vy = Math.sin(ang) * n.speed;
        } else {
          const ang = Math.atan2(n.y - g.y, n.x - g.x);
          n.vx = Math.cos(ang) * n.speed;
          n.vy = Math.sin(ang) * n.speed;
        }
        parriedAny = true;
        s.parryCount++;
        this._awardPoints(n.x, n.y, SCORES.parry, 'PARRY CRIT!', '#fde047', 19);
        this._addZoomies(14);
      }
    }
    if (parriedAny) {
      s.hitstop = 0.045;
      this.audio.parry(s.combo);
    }

    // 2. Disrupt guys in bark range
    for (const guy of s.guys) {
      const d = Math.min(
        dist(g.x, g.y, guy.seatX, guy.seatY),
        dist(g.x, g.y, guy.petZone.x, guy.petZone.y)
      );
      if (d <= radius + 24) {
        this._disruptGuy(guy, isSuper ? 95 : 55, isSuper);
      }
      // Super Bork also triggers nearby couch props!
      if (isSuper && guy.propCooldown <= 0 && dist(g.x, g.y, guy.prop.x, guy.prop.y) <= radius) {
        this._triggerGuyProp(guy);
      }
    }

    // 3. Blast Roombas into pinball projectiles!
    for (const r of s.roombas) {
      const d = dist(g.x, g.y, r.x, r.y);
      if (d <= radius + 16) {
        const ang = Math.atan2(r.y - g.y, r.x - g.x);
        const speed = isSuper ? 520 : 370;
        r.vx = Math.cos(ang) * speed;
        r.vy = Math.sin(ang) * speed;
        r.launchedTimer = isSuper ? 2.2 : 1.4;
        this.audio.roombaBump();
        this._spawnPopup(r.x, r.y - 24, 'ROOMBA BLAST!', '#fb923c', 16);
      }
    }

    // 4. Intercept Group Chat Arcs in bark range!
    for (let i = s.groupChats.length - 1; i >= 0; i--) {
      const arc = s.groupChats[i];
      const pos = this._evalArcPos(arc);
      if (dist(g.x, g.y, pos.x, pos.y) <= radius) {
        s.groupChats.splice(i, 1);
        this.audio.parry(s.combo + 2);
        this._awardPoints(pos.x, pos.y, SCORES.groupChatIntercept, 'CHAT INTERCEPT!', '#e879f9', 20);
        this._addZoomies(16);
        this._spawnParticles(pos.x, pos.y, '#e879f9', 16, 170);
      }
    }

    // 5. Shake Fireplace Stockings for treats!
    if (s.stockingCooldown <= 0 && dist(g.x, g.y, ROOM_PROPS.stockings.x, ROOM_PROPS.stockings.y) <= radius + 45) {
      s.stockingCooldown = ROOM_PROPS.stockings.cooldown;
      s.stockingShake = 1.1;
      this.audio.treat();
      this._spawnPickup(835, 368, 'candyCane');
      this._spawnPickup(955, 372, 'cookie');
      this._spawnPopup(910, 320, 'STOCKING TREATS!', '#fca5a5', 17);
    }

    // 6. Reboot Wi-Fi Router under TV!
    if (s.router.active && dist(g.x, g.y, ROOM_PROPS.router.x, ROOM_PROPS.router.y) <= radius + 48) {
      if (s.router.charge > 2.5) {
        s.router.charge = 0;
        s.router.pulseFlash = 1.6;
        this.audio.routerReset();
        this._awardPoints(ROOM_PROPS.router.x, 265, SCORES.routerReboot, 'WIFI REBOOT!', '#22d3ee', 19);
        this._addZoomies(15);
      }
    }

    // 7. Hallway Secret Glowing Eyes!
    if (s.secretEyes.active && dist(g.x, g.y, ROOM_PROPS.archway.x, ROOM_PROPS.archway.y) <= radius + 55) {
      s.secretEyes.active = false;
      this.audio.secretEyes();
      this._awardPoints(220, 270, SCORES.hallwaySecret, 'SQUIRREL ALERT!!', '#fde047', 22);
      this._spawnPickup(275, 375, 'goldenBone');
      this._addZoomies(25);
    }
  }

  _findNearestFocusedGuy(x, y) {
    let best = null;
    let bestD = Infinity;
    for (const guy of this.state.guys) {
      if (guy.stunTimer > 0) continue;
      const d = dist(x, y, guy.seatX, guy.seatY);
      if (d < bestD) {
        bestD = d;
        best = guy;
      }
    }
    return best;
  }

  _disruptGuy(guy, amount, breakShield) {
    if (guy.stunTimer > 0) return;

    if (guy.shield > 0) {
      guy.shield -= breakShield ? 2 : 1;
      this._spawnParticles(guy.seatX, guy.seatY - 20, '#38bdf8', 10, 130);
      if (guy.shield > 0) {
        this._sayLine(guy, guy.lines.bark);
        this._spawnPopup(guy.seatX, guy.seatY - 68, 'SHIELD CRACK!', '#67e8f9', 16);
        return;
      }
    }

    guy.trance = Math.max(0, guy.trance - amount);
    if (guy.trance <= 0) {
      this._stunGuy(guy, 6.2);
      this._awardPoints(guy.seatX, guy.seatY - 45, SCORES.barkDisrupt, 'TRANCE BROKEN!', '#7dd3fc', 18);
      this._sayLine(guy, guy.lines.bark);
      this._addZoomies(10);
    } else {
      this._awardPoints(guy.seatX, guy.seatY - 45, 50, 'WOOF!', '#bae6fd', 14);
      this._sayLine(guy, guy.lines.bark);
    }
  }

  _stunGuy(guy, duration) {
    guy.stunTimer = duration;
    guy.trance = 0;
    guy.petProgress = 0;
    this._spawnParticles(guy.seatX, guy.seatY - 30, '#ffe066', 12, 120);
  }

  _triggerGuyProp(guy) {
    const s = this.state;
    guy.propCooldown = 7.5;
    s.hintsDone.dash = true;

    if (guy.id === 'alan') {
      guy.unplugged = true;
      guy.unplugTimer = 8.5;
      guy.shield = 0;
      this._stunGuy(guy, 7.2);
      this.audio.unplug();
      this._addShake(7);
      s.hitstop = 0.04;
      this._spawnParticles(guy.prop.x, guy.prop.y, '#00f0ff', 22, 220);
      this._awardPoints(guy.prop.x, guy.prop.y - 28, SCORES.propUnplug, guy.prop.actionText, '#22d3ee', 22);
      this._sayLine(guy, guy.lines.prop);
      this._addZoomies(20);
    } else if (guy.id === 'marcus') {
      guy.shield = 0;
      this._stunGuy(guy, 6.2);
      this.audio.mouseBat();
      this._spawnParticles(guy.prop.x, guy.prop.y, '#fbbf24', 12, 160);
      this._awardPoints(guy.prop.x, guy.prop.y - 24, SCORES.propMouse, guy.prop.actionText, '#fde047', 19);
      this._sayLine(guy, guy.lines.prop);
      this._addZoomies(14);
    } else if (guy.id === 'greg') {
      guy.shield = 0;
      this._stunGuy(guy, 6.5);
      this.audio.dash();
      this._spawnParticles(guy.prop.x, guy.prop.y, '#a7f3d0', 14, 150);
      this._awardPoints(guy.prop.x, guy.prop.y - 24, SCORES.propBlanket, guy.prop.actionText, '#6ee7b7', 19);
      this._sayLine(guy, guy.lines.prop);
      this._addZoomies(15);
    } else {
      guy.shield = 0;
      this._stunGuy(guy, 6.0);
      this.audio.mouseBat();
      this._spawnParticles(guy.prop.x, guy.prop.y, '#e7decb', 12, 140);
      this._awardPoints(guy.prop.x, guy.prop.y - 24, SCORES.propPillow, guy.prop.actionText, '#fed7aa', 19);
      this._sayLine(guy, guy.lines.prop);
      this._addZoomies(14);
    }
  }

  _triggerBackpack() {
    this.state.backpackCooldown = ROOM_PROPS.backpack.cooldown;
    this.audio.treat();
    this._spawnPickup(885, 625, 'tennisBall');
    this._spawnPopup(ROOM_PROPS.backpack.x, ROOM_PROPS.backpack.y - 35, 'TENNIS BALL!', '#bef264', 17);
  }

  _updateGuys(dt) {
    const s = this.state;
    const g = s.griff;
    const diff = this._getCurrentDifficulty();

    for (const guy of s.guys) {
      if (guy.propCooldown > 0) guy.propCooldown -= dt;
      if (guy.speechTimer > 0) guy.speechTimer -= dt;
      if (guy.unplugged) {
        guy.unplugTimer -= dt;
        if (guy.unplugTimer <= 0) {
          guy.unplugged = false;
        }
      }

      if (guy.stunTimer > 0) {
        guy.stunTimer -= dt;
        // Check if Griff is inside Golden Petting Zone!
        if (dist(g.x, g.y, guy.petZone.x, guy.petZone.y) <= guy.petZone.r) {
          guy.petProgress += dt / 0.55;
          if (Math.random() < dt * 10) {
            this._spawnParticles(guy.petZone.x, guy.petZone.y - 12, '#ff6b9d', 1, 55, 'heart');
          }
          if (guy.petProgress >= 1) {
            this._completePetBurst(guy, false);
          }
        } else {
          guy.petProgress = Math.max(0, guy.petProgress - dt * 1.4);
        }

        if (guy.stunTimer <= 0) {
          guy.shield = diff.bossMode && guy.id !== 'dave' ? 2 : guy.shieldMax;
          guy.trance = 25;
        }
      } else {
        // Screen Trance fills up gradually!
        guy.trance = Math.min(100, guy.trance + guy.tranceRate * diff.tranceMult * dt);
        if (guy.trance >= 100) {
          // Guy hits max screen trance & fires a heavy notification burst!
          guy.trance = 48;
          this._spawnNotificationFromGuy(guy, diff.notifSpeed * 1.15);
        }
      }
    }
  }

  _completePetBurst(guy, isCrit) {
    const s = this.state;
    s.hintsDone.pet = true;
    s.petCount++;
    guy.petProgress = 0;
    guy.stunTimer = 0;
    const diff = this._getCurrentDifficulty();
    guy.shield = diff.bossMode && guy.id !== 'dave' ? 2 : guy.shieldMax;
    guy.trance = 15;

    s.griff.happyTimer = 1.2;
    this.audio.petBurst(s.combo);
    this._sayLine(guy, guy.lines.pet);
    this._spawnParticles(guy.petZone.x, guy.petZone.y - 15, '#ff6b9d', 14, 150, 'heart');
    this._awardPoints(
      guy.petZone.x,
      guy.petZone.y - 26,
      isCrit ? SCORES.snuggleCrit : SCORES.petBurst,
      isCrit ? 'SNUGGLE CRIT!' : 'BELLY RUBS!',
      '#fda4af',
      20
    );
    this._addZoomies(22);
  }

  _checkChristmasMiracle() {
    const s = this.state;
    if (s.miracleTimer > 0) return;
    if (s.guys.every((g) => g.stunTimer > 0)) {
      s.miracleTimer = 4.5;
      s.miracleCount++;
      s.flashAlpha = 0.55;
      this._addShake(11);
      this.audio.miracle();
      this._awardPoints(CANVAS_W / 2, 360, SCORES.christmasMiracle, 'CHRISTMAS MIRACLE!!', '#ffe066', 28);
      this._spawnParticles(CANVAS_W / 2, 300, '#ffe066', 36, 300, 'rect');
      this._spawnParticles(CANVAS_W / 2, 300, '#ef4444', 24, 280, 'rect');
      this._spawnParticles(CANVAS_W / 2, 300, '#22c55e', 24, 280, 'rect');
      this._spawnAmbientTreats(3);
      this._addZoomies(45);
    }
  }

  _updateRouter(dt) {
    const s = this.state;
    if (s.router.pulseFlash > 0) s.router.pulseFlash -= dt;
    if (!s.router.active) return;

    s.router.charge += dt;
    if (s.router.charge >= ROOM_PROPS.router.chargeInterval) {
      s.router.charge = 0;
      this._spawnShockwave(ROOM_PROPS.router.x, 232, 420, '#38bdf8', 5);
      // Sync pulse boosts all guys' screen trance unless stunned!
      for (const guy of s.guys) {
        if (guy.stunTimer <= 0) {
          guy.trance = Math.min(98, guy.trance + 28);
        }
      }
      this._spawnPopup(ROOM_PROPS.router.x, 265, 'WIFI SYNC SURGE!', '#38bdf8', 17);
    }
  }

  _updateNotifications(dt) {
    const s = this.state;
    const g = s.griff;
    const diff = this._getCurrentDifficulty();

    s.notifTimer -= dt;
    if (s.notifTimer <= 0) {
      s.notifTimer = diff.notifInterval * (0.8 + Math.random() * 0.4);
      const focused = s.guys.filter((guy) => guy.stunTimer <= 0);
      if (focused.length > 0) {
        const sender = focused[Math.floor(Math.random() * focused.length)];
        this._spawnNotificationFromGuy(sender, diff.notifSpeed);
      }
    }

    for (let i = s.notifications.length - 1; i >= 0; i--) {
      const n = s.notifications[i];
      n.x += n.vx * dt;
      n.y += n.vy * dt;
      n.life -= dt;

      if (n.parried) {
        // Check hit on any focused guy!
        let hitGuy = false;
        for (const guy of s.guys) {
          if (guy.stunTimer <= 0 && dist(n.x, n.y, guy.seatX, guy.seatY) < 42) {
            this._disruptGuy(guy, 100, true);
            this._sayLine(guy, guy.lines.parry);
            this._spawnParticles(n.x, n.y, '#fde047', 12, 160);
            hitGuy = true;
            break;
          }
        }
        if (hitGuy || n.life <= 0) {
          s.notifications.splice(i, 1);
          continue;
        }
      } else {
        // Hit Griff?
        if (dist(n.x, n.y, g.x, g.y - 8) < 28) {
          if (g.zoomiesTimer > 0) {
            this._awardPoints(n.x, n.y, SCORES.zoomiesOrb, 'ZOOMIES ZAP!', '#fde047', 16);
            this.audio.treat();
            s.notifications.splice(i, 1);
            continue;
          } else if (g.invulnTimer <= 0) {
            this._damageGriff(n.x, n.y);
            s.notifications.splice(i, 1);
            continue;
          }
        }
      }

      if (n.life <= 0 || n.x < 40 || n.x > CANVAS_W - 40 || n.y < 100 || n.y > CANVAS_H + 30) {
        s.notifications.splice(i, 1);
      }
    }
  }

  _spawnNotificationFromGuy(guy, speed) {
    const g = this.state.griff;
    const ang = Math.atan2(g.y - guy.seatY, g.x - guy.seatX) + (Math.random() - 0.5) * 0.25;
    const meta = NOTIF_TYPES[Math.floor(Math.random() * NOTIF_TYPES.length)];
    this.state.notifications.push({
      x: guy.seatX,
      y: guy.seatY - 10,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed,
      speed,
      label: meta.label,
      color: meta.color,
      parried: false,
      life: 6.0,
    });
  }

  _updateGroupChats(dt) {
    const s = this.state;
    const diff = this._getCurrentDifficulty();
    if (!diff.groupChatActive) return;

    s.groupChatTimer -= dt;
    if (s.groupChatTimer <= 0) {
      s.groupChatTimer = 7.5 + Math.random() * 4;
      const focused = s.guys.filter((g) => g.stunTimer <= 0);
      if (focused.length >= 2) {
        const a = focused[Math.floor(Math.random() * focused.length)];
        const others = focused.filter((o) => o !== a);
        const b = others[Math.floor(Math.random() * others.length)];
        s.groupChats.push({
          x1: a.seatX,
          y1: a.seatY,
          x2: b.seatX,
          y2: b.seatY,
          cx: (a.seatX + b.seatX) / 2,
          cy: Math.min(a.seatY, b.seatY) - 40 + 130,
          progress: 0,
          targetId: b.id,
        });
      }
    }

    for (let i = s.groupChats.length - 1; i >= 0; i--) {
      const arc = s.groupChats[i];
      arc.progress += dt * 0.48;
      const pos = this._evalArcPos(arc);

      if (dist(s.griff.x, s.griff.y, pos.x, pos.y) < 38) {
        s.groupChats.splice(i, 1);
        this.audio.parry(s.combo + 1);
        this._awardPoints(pos.x, pos.y, SCORES.groupChatIntercept, 'CHAT INTERCEPT!', '#e879f9', 20);
        this._addZoomies(16);
        this._spawnParticles(pos.x, pos.y, '#e879f9', 14, 150);
        continue;
      }

      if (arc.progress >= 1) {
        const receiver = s.guys.find((g) => g.id === arc.targetId);
        if (receiver && receiver.stunTimer <= 0) {
          receiver.trance = Math.min(99, receiver.trance + 30);
        }
        s.groupChats.splice(i, 1);
      }
    }
  }

  _evalArcPos(arc) {
    const t = arc.progress;
    const inv = 1 - t;
    return {
      x: inv * inv * arc.x1 + 2 * inv * t * arc.cx + t * t * arc.x2,
      y: inv * inv * arc.y1 + 2 * inv * t * arc.cy + t * t * arc.y2,
    };
  }

  _spawnRoomba(speed, index = 0) {
    this.state.archWarning = 1.4;
    this.state.roombas.push({
      x: 295 + index * 55,
      y: 365 + index * 35,
      vx: speed * (index % 2 === 0 ? 1 : -0.7),
      vy: speed * 0.65,
      baseSpeed: speed,
      launchedTimer: 0,
    });
  }

  _updateRoombas(dt) {
    const s = this.state;
    const g = s.griff;

    for (const r of s.roombas) {
      if (r.launchedTimer > 0) {
        r.launchedTimer -= dt;
        // Pinball launched Roomba hits guys or power cords!
        for (const guy of s.guys) {
          if (guy.stunTimer <= 0 && dist(r.x, r.y, guy.petZone.x, guy.petZone.y) < 54) {
            this._disruptGuy(guy, 100, true);
            this._awardPoints(r.x, r.y - 24, SCORES.roombaAssist, 'ROOMBA ASSIST!!', '#fb923c', 20);
            r.vx *= -0.8;
            r.vy *= -0.8;
          }
        }
      } else {
        // Gentle homing steering toward Griff
        const ang = Math.atan2(g.y - r.y, g.x - r.x);
        r.vx += Math.cos(ang) * 95 * dt;
        r.vy += Math.sin(ang) * 95 * dt;
        const spd = Math.hypot(r.vx, r.vy) || 1;
        r.vx = (r.vx / spd) * r.baseSpeed;
        r.vy = (r.vy / spd) * r.baseSpeed;

        // Hazard check against Griff
        if (dist(r.x, r.y, g.x, g.y) < 36) {
          if (g.zoomiesTimer > 0) {
            const kickAng = Math.atan2(r.y - g.y, r.x - g.x);
            r.vx = Math.cos(kickAng) * 480;
            r.vy = Math.sin(kickAng) * 480;
            r.launchedTimer = 1.8;
            this.audio.roombaBump();
          } else if (g.invulnTimer <= 0) {
            this._damageGriff(r.x, r.y);
            r.vx *= -1;
            r.vy *= -1;
          }
        }
      }

      r.x += r.vx * dt;
      r.y += r.vy * dt;

      // Bounce off arena edges
      if (r.x < ARENA_BOUNDS.minX + 24 || r.x > ARENA_BOUNDS.maxX - 24) {
        r.vx *= -1;
        r.x = clamp(r.x, ARENA_BOUNDS.minX + 24, ARENA_BOUNDS.maxX - 24);
      }
      if (r.y < ARENA_BOUNDS.minY + 20 || r.y > ARENA_BOUNDS.maxY - 20) {
        r.vy *= -1;
        r.y = clamp(r.y, ARENA_BOUNDS.minY + 20, ARENA_BOUNDS.maxY - 20);
      }
      // Bounce softly off furniture colliders
      for (const box of FURNITURE_COLLIDERS) {
        const cx = clamp(r.x, box.x, box.x + box.w);
        const cy = clamp(r.y, box.y, box.y + box.h);
        const dx = r.x - cx;
        const dy = r.y - cy;
        const d = Math.hypot(dx, dy);
        if (d < 24 && d > 0.001) {
          const nx = dx / d;
          const ny = dy / d;
          r.x += nx * (24 - d);
          r.y += ny * (24 - d);
          const dot = r.vx * nx + r.vy * ny;
          if (dot < 0) {
            r.vx -= 2 * dot * nx;
            r.vy -= 2 * dot * ny;
          }
        }
      }
    }
  }

  _updatePickups(dt) {
    const s = this.state;
    const g = s.griff;

    s.treatTimer -= dt;
    if (s.treatTimer <= 0 && s.pickups.length < 5) {
      s.treatTimer = 5.5 + Math.random() * 3.0;
      const type = Math.random() < 0.14 ? 'goldenBone' : Math.random() < 0.5 ? 'candyCane' : 'cookie';
      this._spawnAmbientTreats(1, type);
    }

    for (let i = s.pickups.length - 1; i >= 0; i--) {
      const p = s.pickups[i];
      p.life -= dt;
      // Zoomies magnet pull!
      const d = dist(g.x, g.y, p.x, p.y);
      if (g.zoomiesTimer > 0 && d < 190) {
        p.x += ((g.x - p.x) / (d || 1)) * 420 * dt;
        p.y += ((g.y - p.y) / (d || 1)) * 420 * dt;
      }

      if (d < 34) {
        s.pickups.splice(i, 1);
        this.audio.treat();
        if (p.type === 'tennisBall') {
          this._awardPoints(p.x, p.y, SCORES.tennisBall, 'SQUEAKY BALL!', '#bef264', 19);
          this._addZoomies(35);
        } else if (p.type === 'goldenBone') {
          if (s.hearts < s.maxHearts) {
            s.hearts++;
            this._awardPoints(p.x, p.y, SCORES.goldenBone, '+1 HEART & BONE!', '#ffe066', 20);
          } else {
            this._awardPoints(p.x, p.y, SCORES.goldenBone, 'GOLDEN BONE!', '#ffe066', 20);
          }
          this._addZoomies(30);
        } else {
          this._awardPoints(p.x, p.y, SCORES.treat, 'YUM TREAT!', '#fed7aa', 16);
          this._addZoomies(12);
        }
        this._spawnParticles(p.x, p.y, '#ffe066', 10, 120);
        continue;
      }

      if (p.life <= 0) {
        s.pickups.splice(i, 1);
      }
    }
  }

  _spawnAmbientTreats(count = 1, forcedType = null) {
    for (let i = 0; i < count; i++) {
      const x = RUG_BOUNDS.minX + 35 + Math.random() * (RUG_BOUNDS.maxX - RUG_BOUNDS.minX - 70);
      const y = RUG_BOUNDS.minY + 35 + Math.random() * (RUG_BOUNDS.maxY - RUG_BOUNDS.minY - 85);
      const type = forcedType || (Math.random() < 0.5 ? 'candyCane' : 'cookie');
      this._spawnPickup(x, y, type);
    }
  }

  _spawnPickup(x, y, type) {
    this.state.pickups.push({
      x,
      y,
      type,
      life: 16.0,
    });
  }

  _updateSecretEyes(dt) {
    const s = this.state;
    const diff = this._getCurrentDifficulty();
    if (!diff.secretEyesActive) return;

    if (s.secretEyes.active) {
      s.secretEyes.timer -= dt;
      if (s.secretEyes.timer <= 0) {
        s.secretEyes.active = false;
      }
    } else {
      s.secretTimer -= dt;
      if (s.secretTimer <= 0) {
        s.secretTimer = 15 + Math.random() * 8;
        s.secretEyes.active = true;
        s.secretEyes.timer = 4.6;
      }
    }
  }

  _damageGriff(hx, hy) {
    const s = this.state;
    const g = s.griff;
    s.hearts = Math.max(0, s.hearts - 1);
    g.invulnTimer = 1.6;
    s.combo = 1;
    s.comboTimer = 0;
    s.hitstop = 0.05;
    this._addShake(9);
    this.audio.hurt();
    this._spawnParticles(g.x, g.y, '#ef4444', 16, 160);
    this._spawnPopup(g.x, g.y - 38, 'BONK! -1 HEART', '#fca5a5', 18);

    // Push slightly away from hazard
    const ang = Math.atan2(g.y - hy, g.x - hx);
    g.vx = Math.cos(ang) * 240;
    g.vy = Math.sin(ang) * 240;

    if (s.hearts <= 0) {
      s.mode = 'gameOver';
      this.audio.gameOver();
      this.audio.setMode('title');
      this.onEvent('gameOver', {
        playType: s.playType,
        score: s.score,
        levelId: s.levelId,
        wave: s.wave,
        maxCombo: s.maxCombo,
        rank: this.computeRank(s.score, s.playType === 'story' ? LEVELS[s.levelId - 1]?.targetScore || 5000 : 12000),
      });
    }
  }

  _checkLevelOrWaveEnd() {
    const s = this.state;
    if (s.timeLeft > 0) return;

    if (s.playType === 'story') {
      const cfg = LEVELS[s.levelId - 1];
      const passed = s.score >= cfg.targetScore;
      if (passed) {
        const stars = cfg.starThresholds.filter((t) => s.score >= t).length;
        const rank = this.computeRank(s.score, cfg.targetScore);
        const isFinal = s.levelId === LEVELS.length;
        s.mode = isFinal ? 'victory' : 'levelComplete';
        this.audio.levelWin();
        if (isFinal) this.audio.setMode('victory');
        this.onEvent(isFinal ? 'victory' : 'levelComplete', {
          levelId: s.levelId,
          levelName: cfg.name,
          score: s.score,
          targetScore: cfg.targetScore,
          stars,
          rank,
          maxCombo: s.maxCombo,
          miracles: s.miracleCount,
          parries: s.parryCount,
          pets: s.petCount,
        });
      } else {
        s.mode = 'gameOver';
        this.audio.gameOver();
        this.audio.setMode('title');
        this.onEvent('gameOver', {
          playType: 'story',
          score: s.score,
          targetScore: cfg.targetScore,
          levelId: s.levelId,
          wave: s.levelId,
          maxCombo: s.maxCombo,
          rank: 'C',
          reason: `Missed target score (${cfg.targetScore.toLocaleString()})`,
        });
      }
    } else {
      // Endless Wave advance!
      s.wave++;
      s.timeLeft = ENDLESS_CONFIG.waveDuration;
      s.tvBanner = `ENDLESS WAVE ${s.wave}`;
      this.audio.levelWin();
      this._spawnPopup(CANVAS_W / 2, 320, `WAVE ${s.wave}!!`, '#67e8f9', 26);
      if (s.wave === 2 || s.wave === 5) {
        this._spawnRoomba(130 + s.wave * 10, s.roombas.length);
      }
      if (s.wave === 2) s.router.active = true;
      if (s.wave >= 5) {
        s.bossMode = true;
        this.audio.setMode('boss');
      }
      this._spawnAmbientTreats(2, 'goldenBone');
    }
  }

  computeRank(score, target) {
    const ratio = score / Math.max(1, target);
    for (const r of RANKS) {
      if (ratio >= r.ratio) return r.grade;
    }
    return 'C';
  }

  _awardPoints(x, y, base, label, color, size = 18) {
    const s = this.state;
    const zoomMult = s.griff.zoomiesTimer > 0 ? 2 : 1;
    const pts = Math.round(base * s.combo * zoomMult);
    s.score += pts;
    s.combo = Math.min(25, s.combo + 1);
    s.maxCombo = Math.max(s.maxCombo, s.combo);
    s.comboTimer = 5.5;
    this._spawnPopup(x, y, `${label} +${pts}`, color, size);
  }

  _addZoomies(amount) {
    const g = this.state.griff;
    if (g.zoomiesTimer > 0) return;
    g.zoomiesMeter = Math.min(100, g.zoomiesMeter + amount);
  }

  _sayLine(guy, options) {
    guy.speechText = options[Math.floor(Math.random() * options.length)];
    guy.speechTimer = 2.0;
  }

  _addShake(mag) {
    if (!this.screenShakeEnabled) return;
    this.state.shakeMag = Math.max(this.state.shakeMag, mag);
  }

  _spawnShockwave(x, y, maxRadius, color, lineWidth = 4) {
    this.state.shockwaves.push({
      x,
      y,
      radius: 18,
      maxRadius,
      color,
      lineWidth,
      alpha: 0.95,
    });
  }

  _spawnParticles(x, y, color, count, speed, shape = 'circle') {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.75) * speed;
      const life = 0.38 + Math.random() * 0.45;
      this.state.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        size: shape === 'rect' ? 7 + Math.random() * 5 : 3 + Math.random() * 3.5,
        color,
        shape,
        rot: Math.random() * Math.PI,
        life,
        maxLife: life,
      });
    }
  }

  _spawnPopup(x, y, text, color = '#ffe066', size = 18) {
    this.state.popups.push({
      x: clamp(x, 120, CANVAS_W - 120),
      y: clamp(y, 80, CANVAS_H - 60),
      text,
      color,
      size,
      life: 1.05,
    });
  }

  _updateShockwaves(dt) {
    const waves = this.state.shockwaves;
    for (let i = waves.length - 1; i >= 0; i--) {
      const w = waves[i];
      w.radius += (w.maxRadius - w.radius) * Math.min(1, dt * 13) + 120 * dt;
      w.alpha -= dt * 3.1;
      if (w.alpha <= 0 || w.radius >= w.maxRadius) {
        waves.splice(i, 1);
      }
    }
  }

  _updateParticlesAndPopups(dt) {
    const parts = this.state.particles;
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 180 * dt;
      p.rot += dt * 6;
      p.life -= dt;
      if (p.life <= 0) parts.splice(i, 1);
    }

    const pops = this.state.popups;
    for (let i = pops.length - 1; i >= 0; i--) {
      const pop = pops[i];
      pop.y -= 36 * dt;
      pop.life -= dt;
      if (pop.life <= 0) pops.splice(i, 1);
    }
  }
}
