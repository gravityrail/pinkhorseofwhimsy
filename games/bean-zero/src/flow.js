// Grand Prix points and what is remembered between visits. No drawing and no browser needed, except to save.

export const POINTS = Object.freeze([10, 8, 6, 5, 4, 3, 2, 1, 0, 0]);
export const GP_TRACKS = Object.freeze(['city', 'planet', 'space']);

/** Three races, points for each finishing place, most points wins. */
export class GrandPrix {
  constructor(tracks = GP_TRACKS) {
    this.tracks = tracks;
    this.race = 0;
    this.total = new Map(); // racer id -> { id, name, isPlayer, playerIndex, points, last, wins }
  }

  get trackId() { return this.tracks[this.race]; }
  get isLast() { return this.race >= this.tracks.length - 1; }

  /** Adds one race's points. `cars` need id, name, place, isPlayer and playerIndex. */
  score(cars) {
    for (const c of cars) {
      const row = this.total.get(c.id) || { id: c.id, name: c.name, isPlayer: c.isPlayer, playerIndex: c.playerIndex, points: 0, wins: 0 };
      row.last = POINTS[c.place - 1] || 0;
      row.points += row.last;
      if (c.place === 1) row.wins++;
      row.place = c.place;
      this.total.set(c.id, row);
    }
    return this.standings();
  }

  /** Most points first; a tie goes to whoever won more races, then to whoever did better in the latest race. */
  standings() {
    return [...this.total.values()].sort((a, b) => b.points - a.points || b.wins - a.wins || a.place - b.place).map((row, i) => ({ ...row, rank: i + 1 }));
  }

  next() { this.race++; return this.trackId; }
}

function read(key, otherwise) {
  try { return JSON.parse(localStorage.getItem(key)) ?? otherwise; } catch { return otherwise; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private browsing: forgotten on closing */ }
}

/** Golden bones found so far on a circuit, as a list of their numbers. */
export const bonesFound = (track) => read('bz-bones', {})[track] || [];
export function rememberBone(track, index) {
  const all = read('bz-bones', {}), list = new Set(all[track] || []);
  list.add(index);
  all[track] = [...list].sort();
  write('bz-bones', all);
  return all[track].length;
}
export const trophies = () => read('bz-cups', 0);
export const addTrophy = () => write('bz-cups', trophies() + 1);
