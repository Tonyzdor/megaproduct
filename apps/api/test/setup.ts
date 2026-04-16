import { buildApp } from '../src/app.js';
import type { FastifyInstance } from 'fastify';

let app: FastifyInstance;

export async function getTestApp() {
  if (!app) {
    app = await buildApp();
    await app.ready();
  }
  return app;
}
