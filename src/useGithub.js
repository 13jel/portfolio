import { useEffect, useState } from "react";

const API = "https://api.github.com";
const CACHE_KEY = "github_repos_v1";
const CACHE_TIME = 60 * 60 * 1000; // 1 hour

// "https://github.com/13jel/contact.list.git" -> "13jel/contact.list"
export function repoKey(url) {
  const match = /github\.com\/([^/]+)\/([^/?#]+)/i.exec(url ?? "");
  return match ? `${match[1]}/${match[2].replace(/\.git$/i, "")}`.toLowerCase() : null;
}

// Keep only the fields the page uses.
function pickFields(repo) {
  return {
    name: repo.name,
    fullName: repo.full_name.toLowerCase(),
    description: repo.description,
    language: repo.language,
    url: repo.html_url,
    pushedAt: repo.pushed_at,
    hidden: repo.fork || repo.archived,
  };
}

async function getJson(path) {
  const res = await fetch(`${API}${path}`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`GitHub responded with ${res.status}`);
  return res.json();
}

function readCache(id) {
  try {
    const cache = JSON.parse(localStorage.getItem(CACHE_KEY));
    return cache?.id === id ? cache : null;
  } catch {
    return null;
  }
}

function writeCache(cache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Storage is full or blocked. The page works without the cache.
  }
}

async function loadRepos(username, projectKeys) {
  const own = (await getJson(`/users/${username}/repos?per_page=100&sort=pushed`)).map(pickFields);
  const byKey = Object.fromEntries(own.map((repo) => [repo.fullName, repo]));

  // Group projects live on other accounts, so they are fetched one by one.
  const missing = projectKeys.filter((key) => !byKey[key]);
  const extra = await Promise.allSettled(missing.map((key) => getJson(`/repos/${key}`)));
  extra.forEach((result, i) => {
    if (result.status === "fulfilled") byKey[missing[i]] = pickFields(result.value);
  });

  return { own, byKey };
}

// Shared between renders, so the same request is never sent twice.
let pending = null;

function getRepos(username, projectKeys) {
  const id = [username, ...projectKeys].join("|");
  const cache = readCache(id);
  if (cache && Date.now() - cache.savedAt < CACHE_TIME) return Promise.resolve(cache.data);

  pending ??= loadRepos(username, projectKeys)
    .then((data) => {
      writeCache({ id, savedAt: Date.now(), data });
      return data;
    })
    .catch((err) => {
      pending = null;
      console.warn("Could not load GitHub data:", err.message);
      return cache?.data ?? null; // Old data is better than none.
    });
  return pending;
}

/**
 * Returns { own, byKey }, or null while loading and if GitHub can't be reached.
 * own:   the user's public repos, latest push first
 * byKey: repos by "owner/name", including group projects on other accounts
 */
export function useGithub(profileUrl, projects) {
  const [data, setData] = useState(null);

  const username = /github\.com\/([^/?#]+)/i.exec(profileUrl ?? "")?.[1];
  const keys = [...new Set(projects.flatMap((p) => [repoKey(p.repo), repoKey(p.repoApp)]).filter(Boolean))].join(",");

  useEffect(() => {
    if (!username) return;
    let active = true;
    getRepos(username, keys ? keys.split(",") : []).then((result) => {
      if (active) setData(result);
    });
    return () => {
      active = false;
    };
  }, [username, keys]);

  return data;
}