import assert from 'node:assert/strict';
import test from 'node:test';
import worker from './worker.mjs';

function visit(path, options = {}) {
  const points = [];
  const request = new Request('https://example.com/' + path, options);
  const response = worker.fetch(request, { CLICKS: { writeDataPoint: p => points.push(p) } });
  return { response, points };
}

test('redirects to fixed destinations without passing query parameters', () => {
  for (const [link, target] of Object.entries({
    cv: 'https://theisensanders.com/Theisen_Sanders_CV.pdf',
    github: 'https://github.com/tsand',
    linkedin: 'https://linkedin.com/in/theisensanders',
    calendar: 'https://calendar.app.google/6ffs3d3XKguYKkHS7',
    cove: 'https://covetogether.com/',
    workiva: 'https://www.workiva.com/',
  })) {
    const { response, points } = visit(link + '/?from=website&url=https://example.org/');
    assert.equal(response.status, 302);
    assert.equal(response.headers.get('Location'), target);
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    assert.equal(response.headers.get('Referrer-Policy'), 'no-referrer');
    assert.deepEqual(points, [{ indexes: [link], blobs: ['website'] }]);
  }
});

test('only records recognized source labels', () => {
  for (const from of ['cv', 'startup-cto', 'fractional-cto', 'principal-engineer', 'short', 'test']) {
    assert.deepEqual(visit('calendar?from=' + from).points, [{ indexes: ['calendar'], blobs: [from] }]);
  }
  for (const params of ['', '?from=unknown&name=someone']) {
    assert.deepEqual(visit('cv' + params).points, [{ indexes: ['cv'], blobs: ['direct'] }]);
  }
});

test('rejects unknown paths and unsupported methods without counting them', () => {
  for (const path of ['', 'unknown', 'constructor', 'cv/extra', 'https://example.org/']) {
    const { response, points } = visit(path);
    assert.equal(response.status, 404);
    assert.equal(response.headers.get('Location'), null);
    assert.deepEqual(points, []);
  }
  const { response, points } = visit('github', { method: 'POST' });
  assert.equal(response.status, 405);
  assert.deepEqual(points, []);
});

test('redirects probes and prefetches without counting them', () => {
  for (const options of [
    { method: 'HEAD' },
    { headers: { Purpose: 'prefetch' } },
    { headers: { 'Sec-Purpose': 'prefetch;prerender' } },
  ]) {
    const { response, points } = visit('cv', options);
    assert.equal(response.status, 302);
    assert.deepEqual(points, []);
  }
});

test('redirects even if the analytics binding fails', () => {
  const request = new Request('https://example.com/github');
  const response = worker.fetch(request, { CLICKS: { writeDataPoint() { throw Error(); } } });
  assert.equal(response.headers.get('Location'), 'https://github.com/tsand');
});
