const axios = require('axios');

const github = axios.create({
  baseURL: 'https://api.github.com',
  timeout: 20000,
  headers: {
    'Accept': 'application/vnd.github+json',
  },
});

function getAuthHeaders() {
  if (process.env.GITHUB_TOKEN) {
    return {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    };
  }
  return {};
}

async function fetchUser(username) {
  const res = await github.get(`/users/${encodeURIComponent(username)}`, {
    headers: getAuthHeaders(),
  });
  return res.data;
}

async function fetchUserRepos(username) {
  // Grab enough repos; if user has many, this still works reasonably for “most used language”.
  const res = await github.get(`/users/${encodeURIComponent(username)}/repos`, {
    headers: getAuthHeaders(),
    params: { per_page: 100, page: 1, sort: 'updated' },
  });
  return res.data;
}

async function fetchRepoLanguages(owner, repo) {
  const res = await github.get(`/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/languages`, {
    headers: getAuthHeaders(),
  });
  return res.data; // object: { language: bytes }
}

module.exports = {
  fetchUser,
  fetchUserRepos,
  fetchRepoLanguages,
};

