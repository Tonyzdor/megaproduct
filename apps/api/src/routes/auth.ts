import type { FastifyInstance } from 'fastify';
import { getGitHubAuthUrl, exchangeCodeForToken, getGitHubUser, getGitHubEmails } from '../lib/github-oauth.js';
import { env } from '../env.js';

export async function authRoutes(app: FastifyInstance) {
  app.get('/auth/github', async (_req, reply) => {
    reply.redirect(getGitHubAuthUrl());
  });

  app.get('/auth/github/callback', async (req, reply) => {
    const { code } = req.query as { code?: string };
    if (!code) return reply.status(400).send({ error: 'Missing code parameter' });

    const accessToken = await exchangeCodeForToken(code);
    const ghUser = await getGitHubUser(accessToken);
    const email = ghUser.email ?? (await getGitHubEmails(accessToken));

    const user = await app.prisma.user.upsert({
      where: { githubId: String(ghUser.id) },
      update: { email, avatarUrl: ghUser.avatar_url, displayName: ghUser.name, lastActiveAt: new Date() },
      create: { email, githubId: String(ghUser.id), avatarUrl: ghUser.avatar_url, displayName: ghUser.name },
    });

    const token = app.jwt.sign({ userId: user.id, email: user.email }, { expiresIn: '7d' });
    reply
      .setCookie('token', token, { path: '/', httpOnly: true, sameSite: 'lax', maxAge: 7 * 24 * 60 * 60 })
      .redirect(env.WEB_URL);
  });

  app.get('/auth/me', async (req, reply) => {
    if (env.DEV_AUTH_BYPASS) {
      const devUser = await app.prisma.user.upsert({
        where: { email: 'demo@megaproduct.app' },
        update: { lastActiveAt: new Date() },
        create: { email: 'demo@megaproduct.app', displayName: 'Local Dev', tier: 'pro' },
      });
      const token = app.jwt.sign({ userId: devUser.id, email: devUser.email }, { expiresIn: '30d' });
      reply.setCookie('token', token, { path: '/', httpOnly: true, sameSite: 'lax', maxAge: 30 * 24 * 60 * 60 });
      return { id: devUser.id, email: devUser.email, displayName: devUser.displayName, avatarUrl: devUser.avatarUrl, tier: devUser.tier };
    }

    try {
      const token = req.cookies.token;
      if (!token) return reply.status(401).send({ error: 'Not authenticated' });
      const payload = app.jwt.verify<{ userId: string }>(token);
      const user = await app.prisma.user.findUnique({ where: { id: payload.userId } });
      if (!user) return reply.status(401).send({ error: 'User not found' });
      return { id: user.id, email: user.email, displayName: user.displayName, avatarUrl: user.avatarUrl, tier: user.tier };
    } catch {
      return reply.status(401).send({ error: 'Invalid token' });
    }
  });

  app.post('/auth/logout', async (_req, reply) => {
    reply.clearCookie('token', { path: '/' }).send({ ok: true });
  });
}
