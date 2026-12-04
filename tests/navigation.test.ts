import { resolveHash } from '@/app/navigation';
import { PAGE_IDS } from '@/config/navigation';
import assert from 'node:assert/strict';
import { test } from 'node:test';

test('every page supports a direct hash URL', () => {
  for (const page of PAGE_IDS) assert.deepEqual(resolveHash('#' + page), { page });
});
test('empty and unknown URLs return home rather than retaining a stale page', () => {
  for (const hash of ['', '#', '#missing']) assert.deepEqual(resolveHash(hash), { page: 'home' });
});
test('section links select the correct page and anchor', () => {
  assert.deepEqual(resolveHash('#why-seawise'), { page: 'about', anchor: 'why-seawise' });
  assert.deepEqual(resolveHash('#core-services'), { page: 'home', anchor: 'core-services' });
});
