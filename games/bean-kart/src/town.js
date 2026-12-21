// Pure map logic (no three.js): heights, road surfaces, collisions and routing.
// Metres; x = east, z = south, y = up.
const key = (i, j) => i * 4096 + j;

export function closestOnSeg(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-9;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l2));
  const x = ax + dx * t, z = az + dz * t;
  return { t, x, z, d: Math.hypot(px - x, pz - z) };
}

class Grid {
  constructor(size) { this.s = size; this.m = new Map(); }
  add(x0, z0, x1, z1, item) {
    const s = this.s;
    for (let i = Math.floor(x0 / s); i <= Math.floor(x1 / s); i++)
      for (let j = Math.floor(z0 / s); j <= Math.floor(z1 / s); j++) {
        const k = key(i + 2048, j + 2048), a = this.m.get(k);
        if (a) a.push(item); else this.m.set(k, [item]);
      }
  }
  at(x, z) { return this.m.get(key(Math.floor(x / this.s) + 2048, Math.floor(z / this.s) + 2048)) || []; }
}

const COST = { motorway: .75, trunk: .8, motorway_link: 1, trunk_link: 1, secondary: 1, tertiary: 1.05, pedestrian: 1.1, residential: 1.25, unclassified: 1.2, service: 2.2, track: 4 };

export class Town {
  constructor(json, height, trees) {
    Object.assign(this, json);
    this.hm = height; this.treeData = trees;
    this.w = this.nx * this.cell; this.h = this.nz * this.cell;
    this.x1 = this.x0 + this.w; this.z1 = this.z0 + this.h;
    this.ramps = [];
    this.segs = new Grid(32); this.walls = new Grid(24); this.trunks = new Grid(12); this.props = new Grid(12);
    this.adj = this.nodes.map(() => []);
    this.ways.forEach((w, wi) => {
      for (let i = 0; i + 1 < w.n.length; i++) {
        const [ax, az] = this.nodes[w.n[i]], [bx, bz] = this.nodes[w.n[i + 1]], r = w.w / 2 + 3;
        const len = Math.hypot(bx - ax, bz - az);
        const s = { ax, az, bx, bz, w: w.w, way: wi, ha: w.h?.[i], hb: w.h?.[i + 1], c: w.c };
        this.segs.add(Math.min(ax, bx) - r, Math.min(az, bz) - r, Math.max(ax, bx) + r, Math.max(az, bz) + r, s);
        const cost = len * (COST[w.c] || 1.5);
        this.adj[w.n[i]].push({ to: w.n[i + 1], cost, way: wi, len });
        this.adj[w.n[i + 1]].push({ to: w.n[i], cost: w.o && w.h ? cost * 6 : cost, way: wi, len });
      }
    });
    this.buildings.forEach((b, i) => {
      let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9, lo = 1e9, hi = -1e9;
      for (const [x, z] of b.p) {
        x0 = Math.min(x0, x); z0 = Math.min(z0, z); x1 = Math.max(x1, x); z1 = Math.max(z1, z);
        const h = this.terrain(x, z); lo = Math.min(lo, h); hi = Math.max(hi, h);
      }
      b.id = i; b.lo = lo; b.hi = hi; b.cx = (x0 + x1) / 2; b.cz = (z0 + z1) / 2; b.box = [x0, z0, x1, z1];
      b.floor = hi;
      if (b.k === 'brick' || b.lm) { // storefronts sit level with the street they face
        let near = 1e9; const d = b.p.map(([x, z]) => { let m = 1e9; for (const s of this.segs.at(x, z)) if (s.ha === undefined && s.c !== 'service') m = Math.min(m, closestOnSeg(x, z, s.ax, s.az, s.bx, s.bz).d); near = Math.min(near, m); return m; });
        if (near < 40) { const f = b.p.filter((_, k) => d[k] < near + 3).map(([x, z]) => this.terrain(x, z)); b.floor = f.reduce((a, c) => a + c, 0) / f.length + .15; }
      }
      if (b.k !== 'canopy') this.walls.add(x0 - 3, z0 - 3, x1 + 3, z1 + 3, b);
    });
    this.trees = [];
    for (let i = 0; i < trees.length; i += 4) {
      const t = { x: this.x0 + trees[i] / 10, z: this.z0 + trees[i + 1] / 10, k: trees[i + 2], s: trees[i + 3] / 200 };
      this.trees.push(t); this.trunks.add(t.x - 2, t.z - 2, t.x + 2, t.z + 2, t);
    }
    this.markMain();
  }

  // Terrain height, matching the rendered triangles exactly.
  terrain(x, z) {
    const u0 = Math.max(0, Math.min(this.nx - 1e-4, (x - this.x0) / this.cell)), v0 = Math.max(0, Math.min(this.nz - 1e-4, (z - this.z0) / this.cell));
    const i = u0 | 0, j = v0 | 0, u = u0 - i, v = v0 - j, n = this.nx + 1, k = j * n + i, h = this.hm;
    const a = h[k], b = h[k + 1], c = h[k + n], d = h[k + n + 1];
    return (u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v)) / 100;
  }

  /** Highest drivable surface reachable from height y (omit y for the topmost). */
  surface(x, z, y = 1e9, out = {}) {
    out.h = this.terrain(x, z); out.road = false; out.way = -1; out.deck = false; out.ramp = false;
    let best = 1e9;
    for (const s of this.segs.at(x, z)) {
      const c = closestOnSeg(x, z, s.ax, s.az, s.bx, s.bz);
      if (c.d > s.w / 2 + .6) continue;
      if (s.ha !== undefined) {
        const dh = s.ha + (s.hb - s.ha) * c.t + .16;
        if (y > dh - 2.4 && dh > out.h - .8) { if (dh > out.h) { out.h = dh; } out.road = out.deck = true; out.way = s.way; best = -1; }
      } else if (!out.deck) { out.road = true; if (c.d < best) { best = c.d; out.way = s.way; } }
    }
    if (out.road && !out.deck) out.h += .14;
    for (const r of this.ramps) {
      const dx = x - r.x, dz = z - r.z; if (dx * dx + dz * dz > 100) continue;
      const f = dx * Math.sin(r.a) + dz * Math.cos(r.a), l = dx * Math.cos(r.a) - dz * Math.sin(r.a);
      if (f > 0 && f < r.len && Math.abs(l) < r.w / 2) {
        const rh = r.y + r.h * f / r.len;
        if (y > rh - 1.3 && rh > out.h) { out.h = rh; out.ramp = out.road = true; }
      }
    }
    return out;
  }

  /** Push a circle out of buildings, trunks and props. Returns the contact normal or null. */
  collide(p, r, y) {
    let hit = null;
    for (const b of this.walls.at(p.x, p.z)) {
      if (p.x < b.box[0] - r || p.x > b.box[2] + r || p.z < b.box[1] - r || p.z > b.box[3] + r) continue;
      if (y > b.hi + (b.top || 6)) continue;
      const c = this.nearestWall(b, p.x, p.z);
      if (!c.inside && c.d >= r) continue;
      let nx = p.x - c.x, nz = p.z - c.z; const l = Math.hypot(nx, nz) || 1e-6; nx /= l; nz /= l;
      if (c.inside) { nx = -nx; nz = -nz; }
      p.x = c.x + nx * r; p.z = c.z + nz * r; hit = { nx, nz, kind: 'wall' };
    }
    for (const s of this.segs.at(p.x, p.z)) { // bridge parapets
      if (s.ha === undefined || !this.ways[s.way].b) continue;
      const c = closestOnSeg(p.x, p.z, s.ax, s.az, s.bx, s.bz), lim = s.w / 2 - r * .9;
      if (c.t <= 0 || c.t >= 1 || c.d < lim || c.d > s.w / 2 + 1 || Math.abs(y - (s.ha + (s.hb - s.ha) * c.t)) > 1.3) continue;
      const nx = (c.x - p.x) / c.d, nz = (c.z - p.z) / c.d, o = this.surface(p.x - nx * 3, p.z - nz * 3, y + .5, {});
      if (o.road && Math.abs(o.h - y) < 1.5) continue; // another lane joins here
      p.x = c.x - nx * lim; p.z = c.z - nz * lim; hit = { nx, nz, kind: 'rail' };
    }
    const round = (t, rad, kind) => {
      const dx = p.x - t.x, dz = p.z - t.z, d = Math.hypot(dx, dz);
      if (d < r + rad) { const nx = dx / (d || 1), nz = dz / (d || 1); p.x = t.x + nx * (r + rad); p.z = t.z + nz * (r + rad); hit = { nx, nz, kind }; }
    };
    if (y < this.terrain(p.x, p.z) + 5) for (const t of this.trunks.at(p.x, p.z)) if (!t.gone) round(t, .38 * t.s, 'tree');
    for (const t of this.props.at(p.x, p.z)) if (y < t.y + (t.h || 3)) round(t, t.r, 'prop');
    return hit;
  }
  addProp(x, z, r, h = 3) { this.props.add(x - r - 2, z - r - 2, x + r + 2, z + r + 2, { x, z, r, h, y: this.terrain(x, z) }); }

  nearestWall(b, x, z) {
    let best = { d: 1e9 }, inside = false; const P = b.p;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const [ax, az] = P[j], [bx, bz] = P[i], c = closestOnSeg(x, z, ax, az, bx, bz);
      if (c.d < best.d) best = c;
      if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) inside = !inside;
    }
    best.inside = inside; return best;
  }
  inBuilding(x, z, m = 0) {
    for (const b of this.walls.at(x, z)) { const c = this.nearestWall(b, x, z); if (c.inside || c.d < m) return b; }
    return null;
  }

  // ---- routing -----------------------------------------------------------
  markMain() {
    const comp = new Int32Array(this.nodes.length).fill(-1); let best = -1, size = 0;
    for (let s = 0, c = 0; s < comp.length; s++) {
      if (comp[s] >= 0) continue;
      const st = [s]; comp[s] = c; let n = 0;
      while (st.length) { const a = st.pop(); n++; for (const e of this.adj[a]) if (comp[e.to] < 0) { comp[e.to] = c; st.push(e.to); } }
      if (n > size) { size = n; best = c; } c++;
    }
    this.main = Array.from(comp, c => c === best);
  }
  nearestNode(x, z, y = null, any = false) {
    let b = -1, bd = 1e18;
    for (let i = 0; i < this.nodes.length; i++) {
      if (!this.main[i]) continue;
      const n = this.nodes[i]; let d = (n[0] - x) ** 2 + (n[1] - z) ** 2;
      if (d < bd && any) { bd = d; b = i; } else if (d < bd) {
        if (y !== null && this.adj[i].every(e => this.ways[e.way].h)) { const w = this.ways[this.adj[i][0].way]; if (Math.abs(w.h[w.n.indexOf(i)] - y) > 3) d += 6400; }
        else if (y === null && this.adj[i].every(e => this.ways[e.way].h)) d += 2500;
        if (d < bd) { bd = d; b = i; }
      }
    }
    return b;
  }
  route(a, b) {
    const N = this.nodes, T = N[b], g = new Map([[a, 0]]), from = new Map(), heap = [[0, a]], done = new Set();
    const H = i => Math.hypot(N[i][0] - T[0], N[i][1] - T[1]) * .75;
    while (heap.length) {
      const top = heap[0], last = heap.pop();
      if (heap.length) { heap[0] = last; for (let i = 0; ;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= heap[i][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } }
      const u = top[1]; if (u === b) break; if (done.has(u)) continue; done.add(u);
      for (const e of this.adj[u]) {
        const ng = g.get(u) + e.cost; if (ng >= (g.get(e.to) ?? 1e18)) continue;
        g.set(e.to, ng); from.set(e.to, { u, way: e.way }); heap.push([ng + H(e.to), e.to]);
        for (let i = heap.length - 1; i > 0;) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; }
      }
    }
    if (a !== b && !from.has(b)) return null;
    const out = [b]; let c = b; while (c !== a) { c = from.get(c).u; out.push(c); }
    return out.reverse();
  }
  /** Node ids -> evenly spaced, corner-rounded points {x,y,z}. */
  path(ids, { closed = false, step = 4, smooth = 3 } = {}) {
    let P = ids.map((n, i) => {
      // Height from the way actually travelled, so bridges keep their deck height.
      const m = ids[i + 1] ?? ids[i - 1]; let y = null;
      for (const e of this.adj[n]) if (e.to === m) { const w = this.ways[e.way]; if (w.h) y = w.h[w.n.indexOf(n)] + .16; }
      return { x: this.nodes[n][0], z: this.nodes[n][1], y: y ?? this.terrain(...this.nodes[n]) + .14 };
    }).filter((p, i, a) => !i || Math.hypot(p.x - a[i - 1].x, p.z - a[i - 1].z) > .5);
    P = resample(P, step, closed);
    for (let k = 0; k < smooth; k++) P = P.map((p, i) => {
      const n = P.length, a = closed ? P[(i + n - 1) % n] : P[Math.max(0, i - 1)], b = closed ? P[(i + 1) % n] : P[Math.min(n - 1, i + 1)];
      return { x: (a.x + 2 * p.x + b.x) / 4, y: p.y, z: (a.z + 2 * p.z + b.z) / 4 };
    });
    P = resample(P, step, closed);
    for (const p of P) p.y = this.surface(p.x, p.z, p.y + 1.6).h;
    return P;
  }
  loop(waypoints) {
    const ids = waypoints.map(([x, z]) => this.nearestNode(x, z, null, true)); let all = [];
    ids.forEach((a, i) => { const r = this.route(a, ids[(i + 1) % ids.length]); if (r) all = all.concat(r.slice(0, -1)); });
    // Trim accidental out-and-back spurs caused by a waypoint sitting just off the line.
    for (let go = true; go;) { go = false; const n = all.length; for (let i = 0; i < n; i++) if (all[(i + n - 1) % n] === all[(i + 1) % n]) { const kill = new Set([i, (i + 1) % n]); all = all.filter((_, k) => !kill.has(k)); go = true; break; } }
    return this.path(all, { closed: true });
  }
}

export function resample(P, step, closed) {
  const Q = closed ? [...P, P[0]] : P, L = [0];
  for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i].x - Q[i - 1].x, Q[i].z - Q[i - 1].z));
  const T = L[L.length - 1], n = Math.max(2, Math.round(T / step)), out = [];
  for (let k = 0, i = 0; k < (closed ? n : n + 1); k++) {
    const s = Math.min(T, k * T / n); while (i < Q.length - 2 && L[i + 1] < s) i++;
    const t = (s - L[i]) / (L[i + 1] - L[i] || 1), a = Q[i], b = Q[i + 1];
    out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t });
  }
  return out;
}
