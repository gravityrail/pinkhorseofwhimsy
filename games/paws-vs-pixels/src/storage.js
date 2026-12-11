import { DEFAULT_LEADERBOARDS, LEVELS, STORAGE_KEY } from './constants.js';

function cloneDefaults() {
  const levels = {};
  for (const lvl of LEVELS) {
    levels[lvl.id] = {
      unlocked: lvl.id === 1,
      bestScore: 0,
      stars: 0,
      bestRank: null,
    };
  }
  return {
    leaderboards: {
      story: DEFAULT_LEADERBOARDS.story.map((e) => ({ ...e })),
      endless: DEFAULT_LEADERBOARDS.endless.map((e) => ({ ...e })),
    },
    levels,
    settings: {
      musicVol: 0.55,
      sfxVol: 0.78,
      muted: false,
      screenShake: true,
    },
  };
}

class StorageManager {
  constructor() {
    this.data = this._load();
  }

  _load() {
    const fallback = cloneDefaults();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return fallback;

      const merged = cloneDefaults();
      if (parsed.leaderboards) {
        if (Array.isArray(parsed.leaderboards.story)) {
          merged.leaderboards.story = parsed.leaderboards.story.slice(0, 10);
        }
        if (Array.isArray(parsed.leaderboards.endless)) {
          merged.leaderboards.endless = parsed.leaderboards.endless.slice(0, 10);
        }
      }
      if (parsed.levels && typeof parsed.levels === 'object') {
        for (const lvl of LEVELS) {
          const savedLvl = parsed.levels[lvl.id];
          if (savedLvl && typeof savedLvl === 'object') {
            merged.levels[lvl.id] = {
              unlocked: lvl.id === 1 || Boolean(savedLvl.unlocked),
              bestScore: Number(savedLvl.bestScore) || 0,
              stars: Number(savedLvl.stars) || 0,
              bestRank: savedLvl.bestRank || null,
            };
          }
        }
      }
      if (parsed.settings && typeof parsed.settings === 'object') {
        merged.settings = {
          ...merged.settings,
          ...parsed.settings,
        };
      }
      return merged;
    } catch {
      return fallback;
    }
  }

  _save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Ignore private browsing / storage quota errors gracefully
    }
  }

  getSettings() {
    return { ...this.data.settings };
  }

  saveSettings(partial) {
    this.data.settings = { ...this.data.settings, ...partial };
    this._save();
    return this.getSettings();
  }

  getLevelsState() {
    return this.data.levels;
  }

  getHighestUnlockedLevel() {
    let highest = 1;
    for (const lvl of LEVELS) {
      if (this.data.levels[lvl.id]?.unlocked) highest = lvl.id;
    }
    return highest;
  }

  getTotalStoryScore() {
    let total = 0;
    for (const lvl of LEVELS) {
      total += this.data.levels[lvl.id]?.bestScore || 0;
    }
    return total;
  }

  recordLevelResult(levelId, score, stars, rank) {
    const current = this.data.levels[levelId] || {
      unlocked: true,
      bestScore: 0,
      stars: 0,
      bestRank: null,
    };
    const isNewBest = score > current.bestScore;
    current.unlocked = true;
    current.bestScore = Math.max(current.bestScore, score);
    current.stars = Math.max(current.stars, stars);

    const rankOrder = { 'S+': 5, S: 4, A: 3, B: 2, C: 1 };
    if (!current.bestRank || (rankOrder[rank] || 0) > (rankOrder[current.bestRank] || 0)) {
      current.bestRank = rank;
    }
    this.data.levels[levelId] = current;

    if (stars >= 1 && levelId < LEVELS.length) {
      const next = this.data.levels[levelId + 1] || {
        unlocked: true,
        bestScore: 0,
        stars: 0,
        bestRank: null,
      };
      next.unlocked = true;
      this.data.levels[levelId + 1] = next;
    }

    this._save();
    return { isNewBest, totalStoryScore: this.getTotalStoryScore() };
  }

  getLeaderboard(mode) {
    const list = this.data.leaderboards[mode] || [];
    return [...list].sort((a, b) => b.score - a.score).slice(0, 10);
  }

  qualifiesForLeaderboard(mode, score) {
    if (score <= 0) return false;
    const list = this.getLeaderboard(mode);
    if (list.length < 10) return true;
    return score > list[list.length - 1].score;
  }

  addLeaderboardEntry(mode, entry) {
    const sanitizedInitials = (entry.initials || 'GRF')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 3)
      .padEnd(3, 'A');

    const record = {
      initials: sanitizedInitials,
      score: Math.round(entry.score),
      rank: entry.rank || 'B',
      date: new Date().toISOString().slice(0, 10),
    };
    if (mode === 'story') record.level = entry.level || 1;
    if (mode === 'endless') record.wave = entry.wave || 1;

    const list = this.getLeaderboard(mode);
    list.push(record);
    list.sort((a, b) => b.score - a.score);
    this.data.leaderboards[mode] = list.slice(0, 10);
    this._save();
    return this.getLeaderboard(mode);
  }

  resetLeaderboards() {
    const defaults = cloneDefaults();
    this.data.leaderboards = defaults.leaderboards;
    this._save();
  }
}

export const storage = new StorageManager();
