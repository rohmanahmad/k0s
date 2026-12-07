const { test } = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../server');

test('healthz returns ok', async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  const res = await fetch(`http://127.0.0.1:${port}/healthz`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
  await new Promise((resolve) => server.close(resolve));
});
