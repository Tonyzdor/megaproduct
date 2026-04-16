export async function apiFetch<T>(path: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...opts?.headers },
    ...opts,
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json() as Promise<T>;
}

export async function lockRequirement(projectId: string, reqId: string) {
  const res = await fetch(
    `/api/projects/${projectId}/requirements/${reqId}/lock`,
    { method: 'POST', credentials: 'include' },
  );
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function unlockRequirement(projectId: string, reqId: string) {
  const res = await fetch(
    `/api/projects/${projectId}/requirements/${reqId}/unlock`,
    { method: 'POST', credentials: 'include' },
  );
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function lockMilestone(projectId: string, milestoneId: string) {
  const res = await fetch(
    `/api/projects/${projectId}/milestones/${milestoneId}/lock`,
    { method: 'POST', credentials: 'include' },
  );
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function unlockMilestone(projectId: string, milestoneId: string) {
  const res = await fetch(
    `/api/projects/${projectId}/milestones/${milestoneId}/unlock`,
    { method: 'POST', credentials: 'include' },
  );
  if (!res.ok) throw await res.json();
  return res.json();
}
