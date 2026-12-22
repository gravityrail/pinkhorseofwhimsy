// Written by tools/split-data.py
const SPLIT = {"data/games/queen/queen.1c": 3, "data/games/sky/sky.dsk": 3}, SIZES = {"data/fonts.dat": 6449829, "data/games/lure/Manual.pdf": 2207929, "data/games/queen/queen.1c": 51222412, "data/games/sky/sky.dsk": 72395713, "data/games/soltys/vol.dat": 8430868, "data/queen.tbl": 1100505, "data/translations.dat": 3722762};
export const size = p => SIZES[p] || 0;
export const pieces = p => SPLIT[p] ? [...Array(SPLIT[p])].map((_, i) => `${p}.${i}.part`) : [p];
