import test from 'node:test'; import assert from 'node:assert/strict'; import { play } from './story.js';
test('the whole story can be finished with a player\'s buttons (seed 21)', () => { const b = play(21, assert.ok); assert.ok(b.p.lives >= 1); assert.ok(b.has('win')); });
