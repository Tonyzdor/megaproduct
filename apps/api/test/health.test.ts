import { describe, it, expect } from 'vitest';
import { getTestApp } from './setup.js';

describe('Health endpoints', () => {
  it('GET /api/health returns ok', async () => {
    const app = await getTestApp();
    const res = await app.inject({ method: 'GET', url: '/api/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toHaveProperty('status', 'ok');
  });
});
