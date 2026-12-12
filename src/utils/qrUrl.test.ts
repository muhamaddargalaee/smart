import test from 'node:test';
import assert from 'node:assert/strict';
import {FALLBACK_SHARED_APP_URL, resolveDirectAppUrl} from './qrUrl';

test('converts ais-dev preview URL to shared ais-pre direct URL', () => {
  const devOrigin =
    'https://ais-dev-bu7y2kgk2f5jptuqfdxjy6-918789270521.europe-west2.run.app';
  assert.equal(
    resolveDirectAppUrl(devOrigin),
    'https://ais-pre-bu7y2kgk2f5jptuqfdxjy6-918789270521.europe-west2.run.app'
  );
});

test('keeps custom deployed or local origins intact', () => {
  assert.equal(
    resolveDirectAppUrl('https://smartphone-soran.com'),
    'https://smartphone-soran.com'
  );
  assert.equal(resolveDirectAppUrl('http://localhost:3000'), 'http://localhost:3000');
});

test('falls back to shared app URL when origin is missing', () => {
  assert.equal(resolveDirectAppUrl(''), FALLBACK_SHARED_APP_URL);
  assert.equal(resolveDirectAppUrl(undefined), FALLBACK_SHARED_APP_URL);
});
