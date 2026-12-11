import { CANVAS_H, CANVAS_W, ROOM_PROPS, RUG_BOUNDS } from './constants.js';

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.bgCache = null;
    this.snowflakes = Array.from({ length: 24 }, () => ({
      x: Math.random() * 140,
      y: Math.random() * 250,
      r: 1 + Math.random() * 2,
      speed: 18 + Math.random() * 24,
    }));
    this._buildStaticBackdrop();
  }

  _buildStaticBackdrop() {
    const off = document.createElement('canvas');
    off.width = CANVAS_W;
    off.height = CANVAS_H;
    const ctx = off.getContext('2d');

    // 1. Hardwood floor base
    const floorGrad = ctx.createLinearGradient(0, 290, 0, CANVAS_H);
    floorGrad.addColorStop(0, '#5a3a22');
    floorGrad.addColorStop(0.5, '#6e4729');
    floorGrad.addColorStop(1, '#4d2f1a');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, 290, CANVAS_W, CANVAS_H - 290);

    // Subtle hardwood planks
    ctx.strokeStyle = 'rgba(30, 16, 8, 0.25)';
    ctx.lineWidth = 1.5;
    for (let y = 305; y < CANVAS_H; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_W, y);
      ctx.stroke();
      for (let x = ((y * 17) % 140); x < CANVAS_W; x += 155) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 26);
        ctx.stroke();
      }
    }

    // 2. Sage-green back wall (matching photo)
    const wallGrad = ctx.createLinearGradient(0, 48, 0, 295);
    wallGrad.addColorStop(0, '#7c8475');
    wallGrad.addColorStop(0.65, '#8f9687');
    wallGrad.addColorStop(1, '#717869');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 48, CANVAS_W, 248);

    // Left room archway background (dim hallway/second living room)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(92, 345);
    ctx.lineTo(92, 168);
    ctx.quadraticCurveTo(186, 62, 282, 168);
    ctx.lineTo(282, 345);
    ctx.closePath();
    ctx.clip();

    const hallGrad = ctx.createLinearGradient(92, 90, 282, 345);
    hallGrad.addColorStop(0, '#0c0f15');
    hallGrad.addColorStop(0.6, '#151922');
    hallGrad.addColorStop(1, '#26211e');
    ctx.fillStyle = hallGrad;
    ctx.fillRect(85, 80, 205, 270);

    // Faint background table & couch silhouette inside dark room
    ctx.fillStyle = 'rgba(72, 54, 42, 0.35)';
    roundRectPath(ctx, 130, 240, 110, 42, 6);
    ctx.fill();
    ctx.fillStyle = 'rgba(20, 25, 36, 0.7)';
    roundRectPath(ctx, 110, 185, 145, 48, 10);
    ctx.fill();
    ctx.restore();

    // Archway trim
    ctx.strokeStyle = '#d4d6ce';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(92, 345);
    ctx.lineTo(92, 168);
    ctx.quadraticCurveTo(186, 62, 282, 168);
    ctx.lineTo(282, 345);
    ctx.stroke();

    // 3. Ceiling strip & crown molding
    const ceilGrad = ctx.createLinearGradient(0, 0, 0, 56);
    ceilGrad.addColorStop(0, '#4f5149');
    ceilGrad.addColorStop(1, '#787a71');
    ctx.fillStyle = ceilGrad;
    ctx.fillRect(0, 0, CANVAS_W, 56);

    ctx.fillStyle = '#dcded5';
    ctx.fillRect(0, 48, CANVAS_W, 9);

    // Baseboard along back wall
    ctx.fillStyle = '#d5d7ce';
    ctx.fillRect(284, 284, 520, 11);

    // Light switches on wall (faithful detail!)
    ctx.fillStyle = '#eaebe6';
    roundRectPath(ctx, 336, 178, 16, 22, 3);
    ctx.fill();
    roundRectPath(ctx, 764, 178, 18, 22, 3);
    ctx.fill();

    // 4. Center patterned area rug (perspective trapezoid matching room)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(495, 385);
    ctx.lineTo(925, 385);
    ctx.lineTo(970, 695);
    ctx.lineTo(445, 695);
    ctx.closePath();
    const rugGrad = ctx.createLinearGradient(0, 385, 0, 695);
    rugGrad.addColorStop(0, '#8d867e');
    rugGrad.addColorStop(0.5, '#7e776f');
    rugGrad.addColorStop(1, '#6f6962');
    ctx.fillStyle = rugGrad;
    ctx.fill();

    ctx.clip();
    // Distressed vintage geometric rug pattern
    ctx.strokeStyle = 'rgba(215, 206, 195, 0.14)';
    ctx.lineWidth = 2;
    for (let ry = 405; ry < 690; ry += 32) {
      for (let rx = 455; rx < 965; rx += 46) {
        ctx.strokeRect(rx, ry, 34, 22);
      }
    }
    ctx.strokeStyle = 'rgba(55, 48, 42, 0.25)';
    ctx.lineWidth = 10;
    ctx.strokeRect(470, 400, 475, 278);
    ctx.restore();

    // 5. Right Window frame
    ctx.fillStyle = '#e7e8e2';
    roundRectPath(ctx, 1138, 88, 146, 260, 4);
    ctx.fill();
    ctx.fillStyle = '#090e1c';
    ctx.fillRect(1152, 102, 128, 230);

    // 6. Fireplace wooden cabinet surround (corner upper-right)
    const woodGrad = ctx.createLinearGradient(812, 60, 1135, 355);
    woodGrad.addColorStop(0, '#5b2d19');
    woodGrad.addColorStop(0.5, '#733a21');
    woodGrad.addColorStop(1, '#4c2413');
    ctx.fillStyle = woodGrad;
    roundRectPath(ctx, 815, 62, 315, 292, 6);
    ctx.fill();
    ctx.strokeStyle = '#38190b';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Mantel shelf
    ctx.fillStyle = '#854527';
    roundRectPath(ctx, 804, 214, 336, 18, 4);
    ctx.fill();
    ctx.strokeStyle = '#3d1b0c';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Hearth dark opening
    ctx.fillStyle = '#181412';
    roundRectPath(ctx, 855, 248, 232, 95, 10);
    ctx.fill();
    ctx.strokeStyle = '#3f2214';
    ctx.lineWidth = 4;
    ctx.stroke();

    this.bgCache = off;
  }

  render(state, audio) {
    const ctx = this.ctx;
    ctx.save();

    // Screen shake offset
    if (state.shakeMag > 0.2) {
      const sx = (Math.random() - 0.5) * state.shakeMag * 2;
      const sy = (Math.random() - 0.5) * state.shakeMag * 2;
      ctx.translate(sx, sy);
    }

    // Draw cached architectural room
    ctx.drawImage(this.bgCache, 0, 0);

    // Window snow outside
    this._drawWindowSnow(ctx, state.dt);

    // Ceiling recessed pot-lights + center lens flare from photo
    this._drawCeilingLights(ctx, state.time, audio.beatPulse);

    // Three abstract geometric paintings (pulse subtly to music beat on high combos!)
    this._drawThreePaintings(ctx, state.time, state.combo, audio.beatPulse);

    // Archway secret glowing eyes or Roomba warning glow
    this._drawArchwayEvents(ctx, state);

    // Fireplace animated flames, glowing village house, fairy lights & swaying stockings
    this._drawFireplaceDetails(ctx, state, audio.beatPulse);

    // Live TV Jumbotron above fireplace
    this._drawTVJumbotron(ctx, state, audio);

    // Wi-Fi Router under TV (Level 3+)
    if (state.router.active) {
      this._drawRouter(ctx, state.router, state.time);
    }

    // Dynamic floor screen glows & fireplace ambient warmth
    this._drawFloorLighting(ctx, state);

    // Petting zones on the rug (pulsing golden heart rings when guys are distracted!)
    this._drawPettingZones(ctx, state);

    // Interactive props on floor/couches (Power cord, Loose mouse, Backpack)
    this._drawRoomProps(ctx, state);

    // Y-sorted main cast & entities: Left sofa, guys, Griff, Roombas, pickups
    this._drawSofasAndGuys(ctx, state);

    // Group chat arcs (Level 4+)
    this._drawGroupChatArcs(ctx, state);

    // Pickups (Candy canes, cookies, tennis balls, golden bones)
    this._drawPickups(ctx, state);

    // Rogue Roombas
    this._drawRoombas(ctx, state);

    // Griff (The Shaggy Brown Dog!)
    this._drawGriff(ctx, state);

    // Notification Orbs (flying messages with parry ring telegraph)
    this._drawNotifications(ctx, state);

    // Acoustic Bark & Super Bork shockwaves
    this._drawShockwaves(ctx, state);

    // Particles (hearts, sparks, confetti, fur puffs)
    this._drawParticles(ctx, state);

    // Foreground framing: Christmas tree boughs bottom-right & chair corner bottom-left
    this._drawForegroundFraming(ctx, state.time);

    // Diegetic Level 1 hints (clean floating arrows/tags)
    if (state.mode === 'playing' && state.levelId === 1) {
      this._drawOnboardingHints(ctx, state);
    }

    // Floating comic score popups
    this._drawPopups(ctx, state);

    // Zoomies golden vignette & hitstop flash
    if (state.griff.zoomiesTimer > 0) {
      const pulse = 0.16 + Math.sin(state.time * 12) * 0.05;
      const vig = ctx.createRadialGradient(
        CANVAS_W / 2,
        CANVAS_H / 2,
        240,
        CANVAS_W / 2,
        CANVAS_H / 2,
        740
      );
      vig.addColorStop(0, 'rgba(255, 215, 70, 0)');
      vig.addColorStop(1, `rgba(255, 195, 45, ${pulse})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    if (state.flashAlpha > 0.01) {
      ctx.fillStyle = `rgba(255, 245, 220, ${state.flashAlpha})`;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    ctx.restore();
  }

  _drawWindowSnow(ctx, dt) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(1152, 102, 128, 230);
    ctx.clip();

    // Subtle porch light silhouette + snow
    ctx.fillStyle = 'rgba(220, 235, 255, 0.78)';
    for (const f of this.snowflakes) {
      f.y += f.speed * dt;
      f.x += Math.sin(f.y * 0.05) * 10 * dt;
      if (f.y > 240) {
        f.y = -4;
        f.x = Math.random() * 135;
      }
      ctx.beginPath();
      ctx.arc(1152 + f.x, 102 + f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    // Window mullion crossbar
    ctx.fillStyle = '#e7e8e2';
    ctx.fillRect(1148, 224, 134, 10);
  }

  _drawCeilingLights(ctx, time, beatPulse) {
    const lights = [
      { x: 405, y: 24, flare: false },
      { x: 645, y: 24, flare: true },
      { x: 875, y: 24, flare: false },
    ];
    for (const l of lights) {
      const cone = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y + 85, 155);
      cone.addColorStop(0, 'rgba(255, 242, 208, 0.34)');
      cone.addColorStop(1, 'rgba(255, 242, 208, 0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.arc(l.x, l.y + 40, 150, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fff9e6';
      ctx.beginPath();
      ctx.ellipse(l.x, l.y, 13, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      if (l.flare) {
        // Signature diagonal lens flare streak from the photo!
        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(-0.48);
        const alpha = 0.22 + beatPulse * 0.08 + Math.sin(time * 2) * 0.03;
        const streak = ctx.createLinearGradient(-150, 0, 150, 0);
        streak.addColorStop(0, 'rgba(255, 250, 235, 0)');
        streak.addColorStop(0.5, `rgba(255, 250, 235, ${alpha})`);
        streak.addColorStop(1, 'rgba(255, 250, 235, 0)');
        ctx.fillStyle = streak;
        ctx.fillRect(-150, -3, 300, 6);
        ctx.restore();
      }
    }
  }

  _drawThreePaintings(ctx, time, combo, beatPulse) {
    const pulseScale = combo >= 5 ? 1 + beatPulse * 0.035 : 1;
    const baseY = 114;
    const xs = [414, 524, 634];
    const w = 86;
    const h = 112;

    xs.forEach((px, idx) => {
      ctx.save();
      const cx = px + w / 2;
      const cy = baseY + h / 2;
      ctx.translate(cx, cy);
      ctx.scale(pulseScale, pulseScale);
      if (combo >= 8) {
        ctx.rotate(Math.sin(time * 8 + idx) * 0.025);
      }
      ctx.translate(-w / 2, -h / 2);

      // Shadow + wooden thin frame
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(4, 5, w, h);
      ctx.fillStyle = '#e7decb';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#b99f7a';
      ctx.lineWidth = 3;
      ctx.strokeRect(0, 0, w, h);

      // Exact mid-century abstract curved shapes from photo
      ctx.save();
      ctx.beginPath();
      ctx.rect(3, 3, w - 6, h - 6);
      ctx.clip();
      ctx.fillStyle = '#e2d7c2';
      ctx.fillRect(3, 3, w - 6, h - 6);

      if (idx === 0) {
        ctx.fillStyle = '#9b744d';
        ctx.fillRect(10, 10, 66, 92);
        ctx.fillStyle = '#3b3738';
        ctx.beginPath();
        ctx.arc(36, 36, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(40, 82, 24, 0, Math.PI * 2);
        ctx.fill();
      } else if (idx === 1) {
        ctx.fillStyle = '#be966c';
        ctx.beginPath();
        ctx.arc(14, 56, 44, -Math.PI / 2, Math.PI / 2);
        ctx.fill();
        ctx.fillStyle = '#795134';
        ctx.beginPath();
        ctx.arc(76, 56, 38, Math.PI / 2, -Math.PI / 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#7d7a76';
        ctx.beginPath();
        ctx.arc(14, 56, 38, -Math.PI / 2, Math.PI / 2);
        ctx.fill();
        ctx.fillStyle = '#8b5732';
        ctx.beginPath();
        ctx.arc(76, 72, 40, Math.PI / 2, -Math.PI / 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.restore();
    });
  }

  _drawArchwayEvents(ctx, state) {
    // Warning glow when Roomba is spawning
    if (state.archWarning > 0) {
      const a = Math.min(0.6, state.archWarning * 0.5);
      ctx.fillStyle = `rgba(255, 75, 75, ${a})`;
      ctx.beginPath();
      ctx.arc(215, 290, 56, 0, Math.PI * 2);
      ctx.fill();
    }

    // Secret glowing eyes in the dark hallway!
    if (state.secretEyes.active) {
      const blink = Math.sin(state.time * 14) > -0.85;
      if (blink) {
        const ex = 195 + Math.sin(state.time * 2.5) * 6;
        const ey = 212;
        ctx.save();
        ctx.fillStyle = '#ffe066';
        ctx.shadowColor = '#ffd166';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.ellipse(ex - 11, ey, 4.5, 3, 0, 0, Math.PI * 2);
        ctx.ellipse(ex + 11, ey, 4.5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      // Subtle "?!" callout tag
      ctx.fillStyle = 'rgba(255, 224, 102, 0.9)';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BARK AT EYES!', 195, 192);
    }
  }

  _drawFireplaceDetails(ctx, state, beatPulse) {
    const t = state.time;

    // 1. Roaring animated fire inside hearth
    const fGlow = ctx.createRadialGradient(970, 310, 8, 970, 310, 120);
    const flicker = 0.28 + Math.sin(t * 14) * 0.05 + (state.miracleTimer > 0 ? 0.28 : 0);
    fGlow.addColorStop(0, `rgba(255, 145, 40, ${flicker})`);
    fGlow.addColorStop(1, 'rgba(255, 90, 10, 0)');
    ctx.fillStyle = fGlow;
    ctx.beginPath();
    ctx.arc(970, 310, 120, 0, Math.PI * 2);
    ctx.fill();

    // Logs
    ctx.fillStyle = '#3b2012';
    roundRectPath(ctx, 905, 318, 125, 16, 6);
    ctx.fill();

    // Animated flame tongues
    const flames = [925, 952, 975, 1002];
    flames.forEach((fx, i) => {
      const h = 30 + Math.sin(t * 13 + i * 1.9) * 10 + (state.miracleTimer > 0 ? 22 : 0);
      ctx.fillStyle = '#ff6d1f';
      ctx.beginPath();
      ctx.moveTo(fx - 15, 326);
      ctx.quadraticCurveTo(fx - 4, 326 - h, fx + Math.sin(t * 10 + i) * 5, 322 - h - 8);
      ctx.quadraticCurveTo(fx + 14, 326 - h * 0.5, fx + 15, 326);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.moveTo(fx - 7, 326);
      ctx.quadraticCurveTo(fx, 326 - h * 0.6, fx + 7, 326);
      ctx.closePath();
      ctx.fill();
    });

    // 2. Garland & twinkling fairy lights along mantel
    ctx.strokeStyle = '#2d5a34';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(815, 214);
    ctx.quadraticCurveTo(970, 224, 1125, 214);
    ctx.stroke();

    for (let i = 0; i < 16; i++) {
      const lx = 824 + i * 20;
      const ly = 216 + Math.sin(i * 0.6) * 3;
      const lit = Math.sin(t * 6 + i * 1.3 + beatPulse * 2) > -0.2;
      ctx.fillStyle = lit ? '#fff2b2' : '#736544';
      if (lit) {
        ctx.shadowColor = '#ffd166';
        ctx.shadowBlur = 8;
      }
      ctx.beginPath();
      ctx.arc(lx, ly, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // 3. Little white wooden glowing village house on mantel center (photo detail!)
    ctx.save();
    ctx.fillStyle = '#f2efe9';
    ctx.fillRect(950, 187, 38, 25);
    ctx.beginPath();
    ctx.moveTo(944, 188);
    ctx.lineTo(969, 169);
    ctx.lineTo(994, 188);
    ctx.closePath();
    ctx.fillStyle = '#e5dfd3';
    ctx.fill();
    // Warm lit tiny windows
    ctx.fillStyle = '#ffcf56';
    ctx.fillRect(957, 195, 7, 9);
    ctx.fillRect(973, 195, 7, 9);
    ctx.restore();

    // 4. Two Christmas Stockings (left red/white, right grey/white)
    const shake = state.stockingShake > 0 ? Math.sin(t * 42) * 0.22 : Math.sin(t * 2) * 0.03;
    this._drawStocking(ctx, 838, 226, '#c93838', '#f5f1ea', shake);
    this._drawStocking(ctx, 1085, 226, '#7b8794', '#f5f1ea', -shake);

    // Ready sparkle indicator when stockings can drop treats!
    if (state.stockingCooldown <= 0) {
      ctx.fillStyle = `rgba(255, 228, 120, ${0.55 + Math.sin(t * 5) * 0.35})`;
      ctx.beginPath();
      ctx.arc(838, 260, 4, 0, Math.PI * 2);
      ctx.arc(1085, 260, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawStocking(ctx, x, y, bodyColor, cuffColor, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = bodyColor;
    roundRectPath(ctx, -9, 6, 18, 34, 6);
    ctx.fill();
    roundRectPath(ctx, -9, 28, 26, 14, 7);
    ctx.fill();
    ctx.fillStyle = cuffColor;
    roundRectPath(ctx, -11, 0, 22, 10, 3);
    ctx.fill();
    ctx.restore();
  }

  _drawTVJumbotron(ctx, state, audio) {
    const x = 858;
    const y = 76;
    const w = 230;
    const h = 114;

    // TV bezel
    ctx.fillStyle = '#0e1118';
    roundRectPath(ctx, x, y, w, h, 8);
    ctx.fill();
    ctx.strokeStyle = '#2b3242';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Inner glowing screen
    const isAlert = state.bossMode || state.miracleTimer > 0 || state.router.charging > 0.7;
    const bg = ctx.createLinearGradient(x, y, x + w, y + h);
    if (state.miracleTimer > 0) {
      bg.addColorStop(0, '#462604');
      bg.addColorStop(1, '#7a4908');
    } else if (isAlert) {
      bg.addColorStop(0, '#3a0b16');
      bg.addColorStop(1, '#1d0b24');
    } else {
      bg.addColorStop(0, '#0c1c2c');
      bg.addColorStop(1, '#16243d');
    }
    ctx.fillStyle = bg;
    roundRectPath(ctx, x + 7, y + 7, w - 14, h - 14, 5);
    ctx.fill();

    // Live audio equalizer bars
    const bars = audio.eqBars;
    const barW = 11;
    for (let i = 0; i < bars.length; i++) {
      const bh = 8 + bars[i] * 30;
      ctx.fillStyle = state.miracleTimer > 0 ? '#ffd166' : isAlert ? '#ff5c7a' : '#38bdf8';
      ctx.fillRect(x + 22 + i * 16, y + h - 14 - bh, barW, bh);
    }

    // Jumbotron text readout
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e2f6ff';
    ctx.font = '800 12px system-ui, sans-serif';
    const banner =
      state.miracleTimer > 0
        ? 'CHRISTMAS MIRACLE!'
        : state.router.pulseFlash > 0
          ? 'WIFI REBOOTED!'
          : state.tvBanner;
    ctx.fillText(banner, x + w / 2, y + 29);

    // Big Combo counter on TV right side
    ctx.fillStyle = state.combo >= 5 ? '#ffe066' : '#67e8f9';
    ctx.font = '900 32px system-ui, sans-serif';
    ctx.fillText(`x${state.combo}`, x + w - 54, y + 72);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 10px system-ui, sans-serif';
    ctx.fillText('COMBO', x + w - 54, y + 86);
  }

  _drawRouter(ctx, router, time) {
    const rx = ROOM_PROPS.router.x;
    const ry = 232;
    ctx.fillStyle = '#1f2937';
    roundRectPath(ctx, rx - 18, ry - 8, 36, 12, 3);
    ctx.fill();
    // Antennas
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rx - 10, ry - 8);
    ctx.lineTo(rx - 14, ry - 20);
    ctx.moveTo(rx + 10, ry - 8);
    ctx.lineTo(rx + 14, ry - 20);
    ctx.stroke();

    // Status LED & charge ring
    const ratio = router.charge / ROOM_PROPS.router.chargeInterval;
    const blink = Math.sin(time * (6 + ratio * 16)) > 0;
    ctx.fillStyle = ratio > 0.72 ? (blink ? '#ff4d6d' : '#ff9e00') : '#22d3ee';
    ctx.beginPath();
    ctx.arc(rx, ry - 2, 3.5, 0, Math.PI * 2);
    ctx.fill();

    if (ratio > 0.45) {
      ctx.strokeStyle = ratio > 0.75 ? 'rgba(255, 77, 109, 0.75)' : 'rgba(34, 211, 238, 0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(rx, ry - 2, 16 + Math.sin(time * 8) * 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
      ctx.stroke();
    }
  }

  _drawFloorLighting(ctx, state) {
    // Alan's electric-cyan RGB glow pool
    if (!state.guys.find((g) => g.id === 'alan')?.unplugged) {
      const rgb = ctx.createRadialGradient(970, 505, 10, 970, 505, 130);
      rgb.addColorStop(0, 'rgba(0, 238, 255, 0.22)');
      rgb.addColorStop(1, 'rgba(0, 238, 255, 0)');
      ctx.fillStyle = rgb;
      ctx.beginPath();
      ctx.arc(970, 505, 130, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawPettingZones(ctx, state) {
    for (const guy of state.guys) {
      if (guy.stunTimer <= 0) continue;
      const pz = guy.petZone;
      const pulse = 1 + Math.sin(state.time * 8) * 0.08;
      ctx.save();
      ctx.translate(pz.x, pz.y);
      ctx.scale(pulse, pulse * 0.78);

      ctx.fillStyle = 'rgba(255, 209, 102, 0.16)';
      ctx.beginPath();
      ctx.arc(0, 0, pz.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 224, 102, 0.85)';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, pz.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Progress ring if Griff is inside getting belly rubs!
      if (guy.petProgress > 0) {
        ctx.strokeStyle = '#ff6b9d';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(0, 0, pz.r - 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * guy.petProgress);
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = '#ffe066';
      ctx.font = '800 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BELLY RUB!', pz.x, pz.y - pz.r * 0.72);
    }
  }

  _drawRoomProps(ctx, state) {
    // 1. Alan's tangled power cord & brick across the rug/floor
    const alan = state.guys.find((g) => g.id === 'alan');
    const cordReady = alan && !alan.unplugged;
    ctx.save();
    ctx.strokeStyle = cordReady ? '#20242c' : '#4a4e58';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (cordReady) {
      ctx.moveTo(985, 505);
      ctx.bezierCurveTo(920, 535, 880, 568, 822, 554);
      ctx.bezierCurveTo(790, 545, 768, 570, 745, 560);
    } else {
      ctx.moveTo(985, 505);
      ctx.quadraticCurveTo(945, 540, 912, 558);
    }
    ctx.stroke();

    // Glowing charging brick + plug tip
    const bx = cordReady ? 842 : 910;
    const by = cordReady ? 556 : 558;
    ctx.fillStyle = '#111827';
    roundRectPath(ctx, bx - 14, by - 8, 28, 16, 4);
    ctx.fill();
    ctx.fillStyle = cordReady ? '#22d3ee' : '#ef4444';
    ctx.beginPath();
    ctx.arc(bx, by, 3.5, 0, Math.PI * 2);
    ctx.fill();

    if (cordReady) {
      ctx.strokeStyle = `rgba(0, 240, 255, ${0.4 + Math.sin(state.time * 7) * 0.3})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bx, by, 18 + Math.sin(state.time * 6) * 3, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Grey backpack by Alan's feet (bottom-right)
    const bp = ROOM_PROPS.backpack;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(bp.x, bp.y + 18, 28, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6c727a';
    roundRectPath(ctx, bp.x - 24, bp.y - 16, 48, 36, 12);
    ctx.fill();
    ctx.fillStyle = '#4e545c';
    roundRectPath(ctx, bp.x - 16, bp.y - 2, 32, 18, 6);
    ctx.fill();
    if (state.backpackCooldown <= 0) {
      ctx.fillStyle = '#bef264';
      ctx.beginPath();
      ctx.arc(bp.x + 14, bp.y - 12, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawSofasAndGuys(ctx, state) {
    // 1. Back-center armchair (Greg)
    ctx.save();
    ctx.fillStyle = '#6d6660';
    roundRectPath(ctx, 588, 288, 174, 118, 18);
    ctx.fill();
    ctx.fillStyle = '#7e7770';
    roundRectPath(ctx, 608, 345, 134, 68, 10);
    ctx.fill();

    // Green/tan plaid blanket draped over Greg's chair
    const greg = state.guys.find((g) => g.id === 'greg');
    const tugOffset = greg?.propCooldown > 0 ? Math.sin(state.time * 28) * 4 : 0;
    ctx.fillStyle = '#7c7858';
    roundRectPath(ctx, 594 + tugOffset, 368, 162, 42, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(235, 224, 185, 0.42)';
    ctx.lineWidth = 2;
    for (let px = 606; px < 746; px += 18) {
      ctx.beginPath();
      ctx.moveTo(px + tugOffset, 370);
      ctx.lineTo(px + tugOffset, 408);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Left L-sectional back/mid section (Marcus & Dave)
    ctx.save();
    ctx.fillStyle = '#66605b';
    roundRectPath(ctx, 72, 336, 256, 210, 22);
    ctx.fill();
    roundRectPath(ctx, 220, 328, 240, 128, 20);
    ctx.fill();

    // Cushions
    ctx.fillStyle = '#8b837c';
    roundRectPath(ctx, 130, 388, 175, 138, 14);
    ctx.fill();
    roundRectPath(ctx, 275, 355, 175, 95, 14);
    ctx.fill();

    // Marcus's loose wireless mouse on cushion!
    const marcus = state.guys.find((g) => g.id === 'marcus');
    const mx = marcus?.propCooldown > 0 ? 372 + Math.sin(state.time * 20) * 18 : 372;
    const my = marcus?.propCooldown > 0 ? 446 - Math.abs(Math.cos(state.time * 16)) * 14 : 446;
    ctx.fillStyle = '#1f2937';
    ctx.beginPath();
    ctx.ellipse(mx, my, 10, 6.5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    if (marcus?.propCooldown <= 0) {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(mx + 2, my - 1, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Draw Marcus & Greg before foreground ottoman
    this._drawGuy(ctx, state.guys.find((g) => g.id === 'marcus'), state.time);
    this._drawGuy(ctx, state.guys.find((g) => g.id === 'greg'), state.time);

    // 3. Bottom-left foreground L-sectional chaise & Dave's tan pillow
    ctx.save();
    ctx.fillStyle = '#6e6862';
    roundRectPath(ctx, 54, 520, 476, 198, 22);
    ctx.fill();
    ctx.fillStyle = '#7e7770';
    roundRectPath(ctx, 76, 535, 195, 155, 14);
    ctx.fill();
    roundRectPath(ctx, 276, 535, 232, 155, 14);
    ctx.fill();

    // Spare dark laptop resting on the middle couch cushion (photo detail!)
    ctx.fillStyle = '#252932';
    roundRectPath(ctx, 350, 502, 54, 30, 4);
    ctx.fill();
    ctx.fillStyle = '#363b47';
    roundRectPath(ctx, 352, 526, 50, 12, 3);
    ctx.fill();

    // Dave's tan textured pillow on far-left couch arm
    const dave = state.guys.find((g) => g.id === 'dave');
    const pBounce = dave?.propCooldown > 0 ? Math.sin(state.time * 24) * 5 : 0;
    ctx.fillStyle = '#c8a684';
    ctx.beginPath();
    ctx.ellipse(132 + pBounce, 478, 48, 26, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ab8764';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    this._drawGuy(ctx, dave, state.time);

    // 4. Bottom-right dark navy armchair (Alan)
    ctx.save();
    ctx.fillStyle = '#151c2c';
    roundRectPath(ctx, 985, 420, 290, 265, 26);
    ctx.fill();
    ctx.fillStyle = '#1e283d';
    roundRectPath(ctx, 1015, 445, 220, 200, 18);
    ctx.fill();
    ctx.restore();

    this._drawGuy(ctx, state.guys.find((g) => g.id === 'alan'), state.time);
  }

  _drawGuy(ctx, guy, time) {
    if (!guy) return;
    ctx.save();
    ctx.translate(guy.seatX, guy.seatY);

    const stunned = guy.stunTimer > 0;
    const bob = stunned ? Math.sin(time * 12) * 2.5 : Math.sin(time * 3 + guy.seatX) * 1.2;

    // Legs / pants / shoes
    ctx.fillStyle = guy.pantsColor;
    if (guy.id === 'alan') {
      // Stretched legs onto rug + brown boots
      roundRectPath(ctx, -110, 26, 105, 26, 10);
      ctx.fill();
      roundRectPath(ctx, -104, 48, 100, 24, 10);
      ctx.fill();
      ctx.fillStyle = '#7c5333';
      roundRectPath(ctx, -132, 22, 28, 20, 6);
      ctx.fill();
      roundRectPath(ctx, -126, 48, 28, 20, 6);
      ctx.fill();
    } else if (guy.id === 'greg') {
      roundRectPath(ctx, -28, 24, 22, 48, 8);
      ctx.fill();
      roundRectPath(ctx, 6, 24, 22, 48, 8);
      ctx.fill();
      // Sneakers
      ctx.fillStyle = '#18181b';
      roundRectPath(ctx, -30, 66, 22, 13, 5);
      ctx.fill();
      roundRectPath(ctx, 8, 66, 22, 13, 5);
      ctx.fill();
    } else if (guy.id === 'marcus') {
      roundRectPath(ctx, 10, 22, 62, 22, 9);
      ctx.fill();
      // Socks
      ctx.fillStyle = '#1e293b';
      roundRectPath(ctx, 68, 30, 14, 14, 4);
      ctx.fill();
    } else {
      roundRectPath(ctx, 18, 20, 56, 24, 9);
      ctx.fill();
    }

    // Torso
    ctx.fillStyle = guy.shirtColor;
    roundRectPath(ctx, -26, -18 + bob, 52, 48, 14);
    ctx.fill();

    // White collar detail for Alan
    if (guy.hasCollar) {
      ctx.fillStyle = '#f1f5f9';
      ctx.beginPath();
      ctx.moveTo(-10, -18 + bob);
      ctx.lineTo(0, -6 + bob);
      ctx.lineTo(10, -18 + bob);
      ctx.closePath();
      ctx.fill();
    }

    // Tattoo forearm for Marcus
    if (guy.hasTattoo) {
      ctx.fillStyle = guy.skinColor;
      roundRectPath(ctx, 10, 2 + bob, 24, 11, 5);
      ctx.fill();
      ctx.fillStyle = 'rgba(30, 41, 59, 0.45)';
      ctx.fillRect(14, 4 + bob, 14, 7);
    }

    // Greg's signature thoughtful hand-to-neck pose!
    if (guy.id === 'greg' && !stunned) {
      ctx.fillStyle = guy.shirtColor;
      roundRectPath(ctx, -28, -16 + bob, 14, 26, 6);
      ctx.fill();
      ctx.fillStyle = guy.skinColor;
      ctx.beginPath();
      ctx.arc(-10, -18 + bob, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Head
    ctx.fillStyle = guy.skinColor;
    ctx.beginPath();
    ctx.arc(0, -34 + bob, 18, 0, Math.PI * 2);
    ctx.fill();

    // Hair / Cap / Beard
    if (guy.hasCap) {
      ctx.fillStyle = '#181b22';
      ctx.beginPath();
      ctx.arc(0, -40 + bob, 18, Math.PI, 0);
      ctx.fill();
      // Cap visor
      ctx.fillStyle = '#101218';
      roundRectPath(ctx, 2, -42 + bob, 24, 7, 3);
      ctx.fill();
      // Tiny green emblem on cap
      ctx.fillStyle = '#6ee7b7';
      ctx.fillRect(-3, -51 + bob, 6, 6);
    } else {
      ctx.fillStyle = guy.hairColor;
      ctx.beginPath();
      ctx.arc(0, -40 + bob, 17, Math.PI * 0.92, Math.PI * 2.08);
      ctx.fill();
    }

    if (guy.hasBeard) {
      ctx.fillStyle = guy.hairColor;
      ctx.beginPath();
      ctx.arc(0, -29 + bob, 15, 0.15, Math.PI - 0.15);
      ctx.fill();
    }

    // Glasses
    if (guy.hasGlasses) {
      ctx.strokeStyle = '#1f2937';
      ctx.lineWidth = 2;
      ctx.strokeRect(-11, -39 + bob, 9, 6);
      ctx.strokeRect(2, -39 + bob, 9, 6);
      ctx.beginPath();
      ctx.moveTo(-2, -36 + bob);
      ctx.lineTo(2, -36 + bob);
      ctx.stroke();
    }

    // Screen glow cast onto face when not stunned/unplugged
    if (!stunned && !guy.unplugged) {
      ctx.fillStyle = guy.device === 'rgbLaptop' ? 'rgba(0, 240, 255, 0.25)' : 'rgba(110, 225, 255, 0.18)';
      ctx.beginPath();
      ctx.arc(0, -32 + bob, 17, 0, Math.PI * 2);
      ctx.fill();
    }

    // Device (Phone, Laptop, RGB Laptop)
    if (guy.device === 'phone') {
      const px = 26;
      const py = -12 + bob;
      ctx.fillStyle = '#0f172a';
      roundRectPath(ctx, px - 7, py - 11, 14, 22, 3);
      ctx.fill();
      ctx.fillStyle = stunned ? '#334155' : '#38bdf8';
      ctx.fillRect(px - 5, py - 8, 10, 16);
    } else if (guy.device === 'rgbLaptop') {
      const lx = -48;
      const ly = -4 + bob;
      ctx.fillStyle = '#0f172a';
      roundRectPath(ctx, lx, ly - 18, 34, 24, 4);
      ctx.fill();
      ctx.fillStyle = guy.unplugged ? '#1e293b' : '#00f5ff';
      ctx.fillRect(lx + 3, ly - 15, 28, 18);
      // Glowing cyan RGB keyboard base!
      ctx.fillStyle = guy.unplugged ? '#334155' : '#06b6d4';
      roundRectPath(ctx, lx - 10, ly + 4, 44, 10, 3);
      ctx.fill();
    } else {
      const lx = guy.id === 'greg' ? -22 : 16;
      const ly = 6 + bob;
      ctx.fillStyle = '#1e293b';
      roundRectPath(ctx, lx, ly - 14, 42, 22, 4);
      ctx.fill();
      ctx.fillStyle = stunned ? '#334155' : guy.screenColor;
      ctx.fillRect(lx + 3, ly - 11, 36, 16);
    }

    // Focus Shield ring (e.g. Greg's 2-hit shield or Boss Hyper-Focus)
    if (!stunned && guy.shield > 0) {
      ctx.strokeStyle = guy.shield >= 2 ? '#a855f7' : '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -14, 42, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Status Overhead Gauge (Trance Meter or Dizzy Stars!)
    if (stunned) {
      for (let i = 0; i < 3; i++) {
        const ang = time * 5 + (i * Math.PI * 2) / 3;
        const sx = Math.cos(ang) * 22;
        const sy = -64 + Math.sin(ang) * 7;
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(sx, sy, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      const pct = Math.min(1, guy.trance / 100);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      roundRectPath(ctx, -26, -68, 52, 8, 4);
      ctx.fill();
      ctx.fillStyle = pct > 0.75 ? '#ef4444' : pct > 0.45 ? '#f59e0b' : '#38bdf8';
      roundRectPath(ctx, -25, -67, 50 * pct, 6, 3);
      ctx.fill();
    }

    // Comic speech bubble line
    if (guy.speechTimer > 0 && guy.speechText) {
      ctx.font = '700 12px system-ui, sans-serif';
      const tw = ctx.measureText(guy.speechText).width + 18;
      const bx = Math.max(-95, Math.min(20, -tw / 2));
      ctx.fillStyle = '#fffbeb';
      roundRectPath(ctx, bx, -98, tw, 24, 10);
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.fillText(guy.speechText, bx + tw / 2, -82);
    }

    ctx.restore();
  }

  _drawGroupChatArcs(ctx, state) {
    for (const arc of state.groupChats) {
      // Faint dashed arc path
      ctx.save();
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.35)';
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      ctx.moveTo(arc.x1, arc.y1);
      ctx.quadraticCurveTo(arc.cx, arc.cy, arc.x2, arc.y2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Current orb along quadratic bezier
      const t = arc.progress;
      const inv = 1 - t;
      const px = inv * inv * arc.x1 + 2 * inv * t * arc.cx + t * t * arc.x2;
      const py = inv * inv * arc.y1 + 2 * inv * t * arc.cy + t * t * arc.y2;

      ctx.fillStyle = '#c084fc';
      ctx.shadowColor = '#a855f7';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(px, py, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('@all', px, py + 4);
      ctx.restore();
    }
  }

  _drawPickups(ctx, state) {
    for (const p of state.pickups) {
      const bob = Math.sin(state.time * 6 + p.x) * 4;
      ctx.save();
      ctx.translate(p.x, p.y + bob);

      // Soft shadow
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.ellipse(0, 14 - bob, 14, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      if (p.type === 'tennisBall') {
        ctx.fillStyle = '#bef264';
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(-5, 0, 8, -0.8, 0.8);
        ctx.stroke();
      } else if (p.type === 'goldenBone') {
        ctx.fillStyle = '#ffe066';
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 14;
        roundRectPath(ctx, -13, -4, 26, 8, 4);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(-13, -4, 5, 0, Math.PI * 2);
        ctx.arc(-13, 4, 5, 0, Math.PI * 2);
        ctx.arc(13, -4, 5, 0, Math.PI * 2);
        ctx.arc(13, 4, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      } else if (p.type === 'candyCane') {
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(4, 12);
        ctx.lineTo(4, -4);
        ctx.arc(-2, -4, 6, 0, Math.PI, true);
        ctx.stroke();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        // Gingerbread cookie
        ctx.fillStyle = '#b46936';
        ctx.beginPath();
        ctx.arc(0, -6, 6, 0, Math.PI * 2);
        ctx.fill();
        roundRectPath(ctx, -7, -1, 14, 12, 4);
        ctx.fill();
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.arc(0, 3, 2, 0, Math.PI * 2);
        ctx.arc(0, 8, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  _drawRoombas(ctx, state) {
    for (const r of state.roombas) {
      ctx.save();
      ctx.translate(r.x, r.y);

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.beginPath();
      ctx.ellipse(0, 5, 25, 16, 0, 0, Math.PI * 2);
      ctx.fill();

      // Spinning side whisker brush
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const a = state.time * 14 + (i * Math.PI * 2) / 3;
        ctx.beginPath();
        ctx.moveTo(15, 0);
        ctx.lineTo(15 + Math.cos(a) * 14, Math.sin(a) * 14);
        ctx.stroke();
      }

      // Disc body
      ctx.fillStyle = r.launchedTimer > 0 ? '#f59e0b' : '#1e293b';
      ctx.beginPath();
      ctx.ellipse(0, 0, 23, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = r.launchedTimer > 0 ? '#fef08a' : '#475569';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Glowing red / amber power LED
      ctx.fillStyle = r.launchedTimer > 0 ? '#fde047' : '#ef4444';
      ctx.beginPath();
      ctx.arc(0, -2, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  _drawGriff(ctx, state) {
    const g = state.griff;
    const isZoomies = g.zoomiesTimer > 0;
    const isInvuln = g.invulnTimer > 0 && Math.floor(state.time * 18) % 2 === 0;

    // Dash / Zoomies golden afterimage trail
    for (const tr of g.trail) {
      ctx.save();
      ctx.globalAlpha = tr.alpha * (isZoomies ? 0.55 : 0.35);
      ctx.fillStyle = isZoomies ? '#fde047' : '#a46a3f';
      ctx.beginPath();
      ctx.ellipse(tr.x, tr.y - 10, 24, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (isInvuln && !isZoomies) return;

    ctx.save();
    // Contact shadow on floor/rug
    ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
    ctx.beginPath();
    ctx.ellipse(g.x, g.y + 8, 28 - g.hopZ * 0.3, 14 - g.hopZ * 0.15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Charge Bark ring under Griff
    if (g.barkCharge > 0.08) {
      const pct = Math.min(1, g.barkCharge / 0.35);
      ctx.strokeStyle = pct >= 1 ? '#ffe066' : '#67e8f9';
      ctx.lineWidth = pct >= 1 ? 4 : 2.5;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y + 6, 34 + pct * 14, 20 + pct * 8, 0, 0, Math.PI * 2 * pct);
      ctx.stroke();
    }

    // Dash cooldown tiny arc
    if (g.dashCooldown > 0) {
      const readyPct = 1 - g.dashCooldown / 1.05;
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(g.x, g.y + 8, 30, 0, Math.PI * 2 * readyPct);
      ctx.stroke();
    }

    // Translate up by hop arc
    const squashX = g.dashTimer > 0 ? 1.18 : 1;
    const squashY = g.dashTimer > 0 ? 0.86 : 1;
    ctx.translate(g.x, g.y - g.hopZ);
    ctx.scale(squashX, squashY);

    if (isZoomies) {
      ctx.shadowColor = '#fde047';
      ctx.shadowBlur = 18;
    }

    const dirX = Math.cos(g.facing);
    const dirY = Math.sin(g.facing);
    const speed = Math.hypot(g.vx, g.vy);
    const trot = speed > 20 ? Math.sin(state.time * 18) : 0;

    // Animated wagging fluffy tail (faster with combo!)
    const wagSpeed = 9 + Math.min(18, state.combo * 1.5);
    const wag = Math.sin(state.time * wagSpeed) * 0.55;
    ctx.save();
    ctx.translate(-dirX * 22, -6 - dirY * 10);
    ctx.rotate(g.facing + Math.PI + wag);
    ctx.fillStyle = isZoomies ? '#fbbf24' : '#734224';
    ctx.beginPath();
    ctx.ellipse(10, 0, 12, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Animated trotting paws
    ctx.fillStyle = '#4e2c18';
    ctx.beginPath();
    ctx.arc(-14 + trot * 5, 6, 5.5, 0, Math.PI * 2);
    ctx.arc(14 - trot * 5, 6, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Shaggy multi-tuft body (faithful to the big fluffy brown dog in the center of the rug!)
    const furMain = isZoomies ? '#f59e0b' : '#6c3e23';
    const furHighlight = isZoomies ? '#fde68a' : '#8a5434';
    ctx.fillStyle = furMain;
    ctx.beginPath();
    ctx.ellipse(0, -6, 25, 17, 0, 0, Math.PI * 2);
    ctx.fill();

    // Shaggy fur tufts around body
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6 + 0.3;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 19, -6 + Math.sin(a) * 12, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Chest highlight tuft
    ctx.fillStyle = furHighlight;
    ctx.beginPath();
    ctx.ellipse(dirX * 8, -4 + dirY * 5, 13, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head shifted slightly toward facing direction
    const hx = dirX * 14;
    const hy = -18 + dirY * 8;
    ctx.fillStyle = furMain;
    ctx.beginPath();
    ctx.arc(hx, hy, 15, 0, Math.PI * 2);
    ctx.fill();

    // Bouncy floppy shaggy ears
    const earBounce = Math.abs(trot) * 3 + (g.barkAnim > 0 ? -4 : 0);
    ctx.fillStyle = '#4f2b16';
    ctx.beginPath();
    ctx.ellipse(hx - 13, hy + 2 + earBounce, 6, 10, 0.3, 0, Math.PI * 2);
    ctx.ellipse(hx + 13, hy + 2 + earBounce, 6, 10, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Red holiday collar + gold bell tag!
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(hx, hy + 11, 10, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(hx + dirX * 3, hy + 17, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Scruffy muzzle & nose
    ctx.fillStyle = furHighlight;
    ctx.beginPath();
    ctx.ellipse(hx + dirX * 5, hy + 3 + dirY * 3, 8, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#18181b';
    ctx.beginPath();
    ctx.ellipse(hx + dirX * 8, hy + 1 + dirY * 3, 4, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Expressive eyes
    ctx.fillStyle = '#111827';
    if (g.happyTimer > 0) {
      // Happy curved ^ ^ eyes when getting belly rubs!
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(hx - 5, hy - 2, 3, Math.PI, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(hx + 5, hy - 2, 3, Math.PI, 0);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(hx - 5 + dirX * 2, hy - 3, 2.5, 0, Math.PI * 2);
      ctx.arc(hx + 5 + dirX * 2, hy - 3, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(hx - 5.5 + dirX * 2, hy - 4, 0.9, 0, Math.PI * 2);
      ctx.arc(hx + 4.5 + dirX * 2, hy - 4, 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Open barking mouth / happy pink tongue
    if (g.barkAnim > 0) {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(hx + dirX * 6, hy + 6, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (g.happyTimer > 0 || isZoomies) {
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.ellipse(hx + dirX * 6, hy + 7, 3, 4.5, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.shadowBlur = 0;
    ctx.restore();
  }

  _drawNotifications(ctx, state) {
    for (const n of state.notifications) {
      ctx.save();
      ctx.translate(n.x, n.y);

      const distToGriff = Math.hypot(n.x - state.griff.x, n.y - state.griff.y);
      const parryable = !n.parried && distToGriff < 152;

      // Golden parry telegraph ring when inside quick-bark range!
      if (parryable) {
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 22 + Math.sin(state.time * 18) * 2, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = n.parried ? '#fde047' : n.color;
      ctx.shadowColor = n.parried ? '#fde047' : n.color;
      ctx.shadowBlur = 10;
      roundRectPath(ctx, -17, -13, 34, 26, 8);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = n.parried ? '#0f172a' : '#ffffff';
      ctx.font = '800 10px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, 0, 4);
      ctx.restore();
    }
  }

  _drawShockwaves(ctx, state) {
    for (const w of state.shockwaves) {
      ctx.save();
      ctx.strokeStyle = w.color;
      ctx.globalAlpha = w.alpha;
      ctx.lineWidth = w.lineWidth;
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawParticles(ctx, state) {
    for (const p of state.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.translate(p.x, p.y);
      if (p.shape === 'heart') {
        ctx.fillStyle = p.color;
        ctx.font = `${Math.round(p.size * 2.2)}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('♥', 0, 0);
      } else if (p.shape === 'rect') {
        ctx.rotate(p.rot || 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  _drawForegroundFraming(ctx, time) {
    // Bottom-left chair rim (exact subtle silhouette from photo bottom-left corner)
    ctx.fillStyle = '#0f131a';
    ctx.beginPath();
    ctx.ellipse(52, 710, 92, 42, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Bottom-right Christmas tree pine boughs + ornaments
    ctx.save();
    const sway = Math.sin(time * 1.8) * 3;
    const boughs = [
      { x: 1215, y: 695, r: 58, c: '#1f4d2c' },
      { x: 1265, y: 635, r: 54, c: '#255c35' },
      { x: 1165, y: 715, r: 46, c: '#29693b' },
      { x: 1240, y: 575, r: 40, c: '#1d4729' },
    ];
    for (const b of boughs) {
      ctx.fillStyle = b.c;
      ctx.beginPath();
      ctx.arc(b.x + sway, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Ornaments
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(1210 + sway, 665, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(1252 + sway, 610, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawOnboardingHints(ctx, state) {
    if (state.elapsed > 22) return;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '800 13px system-ui, sans-serif';
    if (!state.hintsDone.bark) {
      this._drawHintPill(ctx, state.griff.x, state.griff.y - 54, 'SPACE / CLICK: BARK!');
    } else if (!state.hintsDone.dash) {
      this._drawHintPill(ctx, 845, 524, 'SHIFT: YANK POWER CORD!');
    } else if (!state.hintsDone.pet) {
      const stunned = state.guys.find((g) => g.stunTimer > 0);
      if (stunned) {
        this._drawHintPill(ctx, stunned.petZone.x, stunned.petZone.y - 42, 'STAND IN RING: BELLY RUB!');
      }
    }
    ctx.restore();
  }

  _drawHintPill(ctx, x, y, text) {
    const w = ctx.measureText(text).width + 22;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    roundRectPath(ctx, x - w / 2, y - 14, w, 26, 13);
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.fillText(text, x, y + 3);
  }

  _drawPopups(ctx, state) {
    for (const p of state.popups) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life * 2);
      ctx.font = `900 ${p.size || 18}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 4;
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.color || '#ffe066';
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }
  }
}
