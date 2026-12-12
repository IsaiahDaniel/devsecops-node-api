
const test = require('node:test');
const assert = require('node:assert/strict');
const server = require('../src/index');

test('GET / should return a healthy API response', async (t) => {
    await new Promise((resolve) => {
        server.listen(0, '127.0.0.1', resolve);
    });

    t.after(async () => {
        await new Promise((resolve, reject) => {
            server.close((error) => {
                if (error) reject(error);
                else resolve();
            });
        });
    });

    const port = server.address().port;

    const response = await fetch(`http://127.0.0.1:${port}`);

    assert.equal(response.status, 200);

    const body = await response.json();

    assert.deepEqual(body, {
        message: 'DevSecOps API is running!',
        status: 'healthy'
    });
});
