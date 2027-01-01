import { repoKey } from "./useGithub";
import "./Github.css";

const MAX_REPOS = 6;
const UNITS = [
  ["year", 31536000],
  ["month", 2592000],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];
const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

function timeAgo(date) {
  const seconds = Math.max(0, (Date.now() - new Date(date)) / 1000);
  const [unit, size] = UNITS.find(([, s]) => seconds >= s) ?? ["minute", 60];
  return relative.format(-Math.floor(seconds / size), unit);
}

function Updated({ date }) {
  return <time dateTime={date} title={new Date(date).toLocaleDateString("en-GB")}>updated {timeAgo(date)}</time>;
}

// The line with language and latest update on a project card.
export function RepoMeta({ project, github }) {
  const repos = [project.repo, project.repoApp]
    .map((url) => github?.byKey[repoKey(url)])
    .filter((repo) => repo?.pushedAt);
  if (repos.length === 0) return null;

  const languages = [...new Set(repos.map((repo) => repo.language).filter(Boolean))];
  const latest = repos.map((repo) => repo.pushedAt).sort().at(-1);

  return (
    <p className="gh-meta">
      {languages.length > 0 && <span className="gh-lang">{languages.join(" + ")}</span>}
      <Updated date={latest} />
    </p>
  );
}

// Latest public repos that aren't already shown as projects.
export function getMoreRepos(github, projects) {
  if (!github) return [];
  const shown = new Set(projects.flatMap((p) => [repoKey(p.repo), repoKey(p.repoApp)]));
  return github.own
    .filter((repo) => {
      const [owner, name] = repo.fullName.split("/");
      return repo.pushedAt && !repo.hidden && owner !== name && !shown.has(repo.fullName);
    })
    .slice(0, MAX_REPOS);
}

export function RepoList({ repos }) {
  return (
    <>
      <ul className="gh-list">
        {repos.map((repo) => (
          <li key={repo.fullName}>
            <a className="gh-name" href={repo.url} target="_blank" rel="noreferrer">{repo.name}</a>
            {repo.description && <p className="gh-desc">{repo.description}</p>}
            <p className="gh-meta">
              {repo.language && <span className="gh-lang">{repo.language}</span>}
              <Updated date={repo.pushedAt} />
            </p>
          </li>
        ))}
      </ul>
      <p className="gh-credit">
        <img src="/github-mark-white.svg" alt="" width="16" height="16" />
        Live data from the GitHub API
      </p>
    </>
  );
}