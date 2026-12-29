const API_BASE = 'https://api.github.com';

async function request(url, signal) {
  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    signal
  });
  if (!response.ok) {
    const error = new Error(response.status === 404 ? 'GitHub user not found.' : `GitHub request failed (${response.status}).`);
    error.status = response.status;
    error.rateLimited = response.status === 403 || response.status === 429;
    throw error;
  }
  return response.json();
}

export async function getUser(username, signal) {
  return request(`${API_BASE}/users/${encodeURIComponent(username.trim())}`, signal);
}

export async function getRepositories(reposUrl, signal) {
  const url = new URL(reposUrl);
  url.searchParams.set('per_page', '100');
  url.searchParams.set('sort', 'updated');
  url.searchParams.set('direction', 'desc');
  return request(url.toString(), signal);
}

export function totalStars(repositories) {
  return repositories.reduce((total, repository) => total + (Number(repository.stargazers_count) || 0), 0);
}