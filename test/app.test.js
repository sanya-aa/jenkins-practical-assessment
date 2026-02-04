const request = require('supertest');
const app = require('../app');

test('GET / returns correct message', async () => {
  const res = await request(app).get('/');
  expect(res.text).toBe('Jenkins Practical Assessment');
});


