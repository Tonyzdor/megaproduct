import type { EdgeType, Milestone } from './types';

export async function apiFetch<T>(path: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...opts?.headers },
    ...opts,
  });
  if (!res.ok) {
    let body: { error?: string; message?: string } | null = null;
    try {
      body = await res.json();
    } catch {
      body = null;
    }
    throw new Error(body?.message ?? body?.error ?? `API error: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function createMilestone(
  projectId: string,
  body: { name: string; description?: string; hardCap?: number; targetDate?: string },
): Promise<Milestone> {
  return apiFetch<Milestone>(`/projects/${projectId}/milestones`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

async function parseLockResponse(res: Response): Promise<unknown> {
  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    body = {
      error: 'invalid_response',
      message: `Server returned ${res.status} with non-JSON body`,
    };
  }
  if (!res.ok) throw body;
  return body;
}

export async function lockRequirement(projectId: string, reqId: string) {
  const res = await fetch(
    `/api/projects/${projectId}/requirements/${reqId}/lock`,
    { method: 'POST', credentials: 'include' },
  );
  return parseLockResponse(res);
}

export async function unlockRequirement(projectId: string, reqId: string) {
  const res = await fetch(
    `/api/projects/${projectId}/requirements/${reqId}/unlock`,
    { method: 'POST', credentials: 'include' },
  );
  return parseLockResponse(res);
}

export async function lockMilestone(projectId: string, milestoneId: string) {
  const res = await fetch(
    `/api/projects/${projectId}/milestones/${milestoneId}/lock`,
    { method: 'POST', credentials: 'include' },
  );
  return parseLockResponse(res);
}

export async function unlockMilestone(projectId: string, milestoneId: string) {
  const res = await fetch(
    `/api/projects/${projectId}/milestones/${milestoneId}/unlock`,
    { method: 'POST', credentials: 'include' },
  );
  return parseLockResponse(res);
}

export async function createEdge(
  projectId: string,
  body: {
    fromReqId: string;
    toReqId: string;
    type: EdgeType;
    description?: string;
  },
) {
  const res = await fetch(`/api/projects/${projectId}/edges`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return parseLockResponse(res);
}
