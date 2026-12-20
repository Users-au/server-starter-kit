import assert from 'node:assert/strict';
import { test } from 'node:test';
import { listUsers } from '../src/users.mjs';

test('requests only users:read and sends the short-lived token to the directory API', async (t) => {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url: new URL(url), options });
    return Response.json(calls.length === 1
      ? { access_token: 'fixture-token', token_type: 'Bearer', expires_in: 3600 }
      : { data: [{ id: '1', name: 'Demo user', email: 'demo@example.test' }], next_cursor: null });
  });

  const page = await listUsers({
    USERSAU_ISSUER: 'https://identity.example.com',
    USERSAU_CLIENT_ID: 'fixture-client',
    USERSAU_CLIENT_SECRET: 'fixture-secret',
  }, { search: 'demo@example.test' });

  assert.equal(page.data[0].name, 'Demo user');
  assert.equal(calls[0].url.pathname, '/oauth/token');
  assert.equal(new URLSearchParams(calls[0].options.body).get('scope'), 'users:read');
  assert.equal(calls[1].url.pathname, '/api/management/v1/users');
  assert.equal(calls[1].url.searchParams.get('search'), 'demo@example.test');
  assert.equal(new Headers(calls[1].options.headers).get('Authorization'), 'Bearer fixture-token');
});

test('gives an actionable error when server credentials are missing', () => {
  assert.throws(() => listUsers({}), /Set USERSAU_ISSUER/);
});
