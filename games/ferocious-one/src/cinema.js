// Slow camera flights for the title, the opening and the ending. A flight is a list of [time, x, y, z, look at x, y, z].
const { min, max, atan2, hypot, sin } = Math;
const spline = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
export function flight(keys, t) { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const k = n => keys[max(0, min(keys.length - 1, n))], a = k(i), b = k(i + 1), f = max(0, min(1, (t - a[0]) / (b[0] - a[0]))), v = [1, 2, 3, 4, 5, 6].map(j => spline(k(i - 1)[j], a[j], b[j], k(i + 2)[j], f)), dx = v[3] - v[0], dy = v[4] - v[1], dz = v[5] - v[2]; return { x: v[0] + sin(t * .7) * .05, y: v[1] + sin(t * .9) * .04, z: v[2], yaw: atan2(-dx, -dz), pitch: atan2(dy, hypot(dx, dz)), roll: sin(t * .31) * .012, wide: -12 }; }
/** Through the sunset canopy, down past the oak, low over the lawn, and home to the back step. */
export const OPENING = { long: 33, keys: [
  [0, 30, 31, -26, 6, 33, -70], [6, 17, 22, -20, 9, 17, -52], [12, 1, 6.5, -17, 12, 5, -44], [17, -14, 2.3, -12, -23, 2.6, -21], [21.5, -30, 1.7, 3, -38, 3.8, -8], [26, -14, 1.9, 18.5, -21, 2.6, 20.8], [30, -3, 2.1, 38, 0, 3.4, 54], [33, 0, 3.6, 53.4, 0, 3.5, 40]],
  lines: [[1.6, 'intro1'], [10.6, 'intro2'], [22, 'intro3']] };
export const TITLE = { long: 70, keys: [[0, -9, 1.5, 27, -22, 3.2, 14], [18, -14, 1.7, 24.5, -22.5, 3.4, 18], [36, -9, 2.2, 20, -2, 4.5, -14], [54, -2, 1.6, 23, 9, 7, -32], [70, -9, 1.5, 27, -22, 3.2, 14]] };
/** The queen rises, the whole yard glows, and the moon looks in. */
export const ENDING = { long: 27, keys: [[0, 15, 34.6, -37, 10.5, 34.2, -44], [5, 18, 37, -33, 9, 38, -46], [11, 24, 31, -18, 4, 22, -48], [17, 14, 12, 4, 6, 14, -46], [22, 3, 3.4, 30, 6, 13, -40], [27, 0, 3.4, 50, 5, 11, -30]], lines: [[7, 'win1'], [17.5, 'win2']] };
