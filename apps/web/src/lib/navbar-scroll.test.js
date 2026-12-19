import { expect, test } from 'bun:test';
import { watchNavbarScroll } from './navbar-scroll';

test('reads restored scroll on mount, tracks the threshold and detaches on cleanup', () => {
  const viewport = new EventTarget();
  viewport.scrollY = 280;
  const changes = [];
  const stop = watchNavbarScroll(viewport, value => changes.push(value));
  expect(changes).toEqual([true]);
  for (const y of [16, 17, 0]) {
    viewport.scrollY = y;
    viewport.dispatchEvent(new Event('scroll'));
  }
  stop();
  viewport.scrollY = 17;
  viewport.dispatchEvent(new Event('scroll'));
  expect(changes).toEqual([true, false, true, false]);
});
