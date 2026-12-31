let cache = null;
const CACHE_TTL_MS = 15 * 60 * 1000;

async function fetchGitHubActivity(username) {
  const cleanUser = String(username || '').trim().replace(/^@/, '');
  if (!cleanUser) return null;

  if (
    cache &&
    cache.username.toLowerCase() === cleanUser.toLowerCase() &&
    Date.now() - cache.fetchedAt < CACHE_TTL_MS
  ) {
    return cache.data;
  }

  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-app',
  };

  const [profileRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`, { headers }),
    fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=6`, { headers }),
  ]);

  if (!profileRes.ok) return null;

  const profileJson = await profileRes.json();
  const reposJson = reposRes.ok ? await reposRes.json() : [];

  const data = {
    profile: {
      login: String(profileJson.login ?? cleanUser),
      name: profileJson.name ?? null,
      avatarUrl: String(profileJson.avatar_url ?? ''),
      htmlUrl: String(profileJson.html_url ?? `https://github.com/${cleanUser}`),
      bio: profileJson.bio ?? null,
      publicRepos: Number(profileJson.public_repos ?? 0),
      followers: Number(profileJson.followers ?? 0),
      following: Number(profileJson.following ?? 0),
    },
    repos: reposJson
      .filter((r) => !r.fork)
      .slice(0, 6)
      .map((r) => ({
        id: Number(r.id),
        name: String(r.name),
        description: r.description ?? null,
        htmlUrl: String(r.html_url),
        language: r.language ?? null,
        stars: Number(r.stargazers_count ?? 0),
        forks: Number(r.forks_count ?? 0),
        updatedAt: String(r.updated_at ?? ''),
      })),
  };

  cache = { username: cleanUser, fetchedAt: Date.now(), data };
  return data;
}

module.exports = { fetchGitHubActivity };
