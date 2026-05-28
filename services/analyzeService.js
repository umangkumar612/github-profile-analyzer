const { fetchUserRepos, fetchRepoLanguages } = require('./githubService');

function pickMostUsedLanguage(languageBytes) {
  // languageBytes is a map { lang: bytes }
  let maxLang = null;
  let maxBytes = 0;

  for (const [lang, bytes] of Object.entries(languageBytes)) {
    if (bytes > maxBytes) {
      maxBytes = bytes;
      maxLang = lang;
    }
  }

  return maxLang;
}

function computeTotalStars(repos) {
  return repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
}

async function analyzeLanguagesAndStars(username) {
  const repos = await fetchUserRepos(username);

  const languageBytes = {};
  for (const repo of repos) {
    if (!repo.owner?.login || !repo.name) continue;

    try {
      const langs = await fetchRepoLanguages(repo.owner.login, repo.name);
      for (const [lang, bytes] of Object.entries(langs || {})) {
        languageBytes[lang] = (languageBytes[lang] || 0) + (bytes || 0);
      }
    } catch (e) {
      // ignore per-repo errors (best-effort)
    }
  }

  const mostUsedLanguage = pickMostUsedLanguage(languageBytes);
  const totalStarsReceived = computeTotalStars(repos);

  return { mostUsedLanguage, totalStarsReceived };
}

function computeProfileScore({ followers, public_repos, totalStarsReceived }) {
  // Simple scoring heuristic (bonus). Tune later.
  const followersScore = Math.min(100, Number(followers || 0) / 50);
  const reposScore = Math.min(50, Number(public_repos || 0) / 2);
  const starsScore = Math.min(200, Number(totalStarsReceived || 0) / 10);
  return Math.round(followersScore + reposScore + starsScore);
}

async function analyzeProfileInsights(username) {
  const { mostUsedLanguage, totalStarsReceived } = await analyzeLanguagesAndStars(username);
  return { mostUsedLanguage, totalStarsReceived, computeProfileScore };
}

module.exports = {
  analyzeProfileInsights,
  computeProfileScore,
};

