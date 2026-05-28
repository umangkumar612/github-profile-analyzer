const axios = require('axios');

const db = require('../config/db');
const { fetchUser } = require('../services/githubService');
const { analyzeProfileInsights } = require('../services/analyzeService');
const asyncHandler = require('../middleware/asyncHandler');

// GET /api/github/analyze/:username
exports.analyzeProfile = asyncHandler(async (req, res) => {
  const username = req.username;

  // 1) Fetch basic user data
  let user;
  try {
    user = await fetchUser(username);
  } catch (err) {
    const status = err?.response?.status;
    if (status === 404) {
      return res.status(404).json({ message: 'GitHub user not found' });
    }
    return res.status(502).json({ message: 'GitHub API error', details: status || err.message });
  }

  // 2) Analyze extra insights
  const { mostUsedLanguage, totalStarsReceived } = await analyzeProfileInsights(username);

  const profileScore = Math.round(
    (Number(user.followers || 0) / 50) + (Number(user.public_repos || 0) / 2) + (Number(totalStarsReceived || 0) / 10)
  );

  const params = [
    user.login,
    user.name,
    user.bio,
    user.public_repos || 0,
    user.followers || 0,
    user.following || 0,
    user.avatar_url,
    user.html_url,
    user.created_at ? new Date(user.created_at) : null,
    mostUsedLanguage,
    totalStarsReceived || 0,
    profileScore,
  ];

// 3) Upsert into PostgreSQL (prevents duplicates)
  const sql = `
    INSERT INTO profiles (
      github_username,
      name,
      bio,
      public_repos,
      followers,
      following,
      avatar_url,
      profile_url,
      account_created,
      most_used_language,
      total_stars_received,
      profile_score
    ) VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12
    )
    ON CONFLICT (github_username) DO UPDATE SET
      name = EXCLUDED.name,
      bio = EXCLUDED.bio,
      public_repos = EXCLUDED.public_repos,
      followers = EXCLUDED.followers,
      following = EXCLUDED.following,
      avatar_url = EXCLUDED.avatar_url,
      profile_url = EXCLUDED.profile_url,
      account_created = EXCLUDED.account_created,
      most_used_language = EXCLUDED.most_used_language,
      total_stars_received = EXCLUDED.total_stars_received,
      profile_score = EXCLUDED.profile_score,
      updated_at = CURRENT_TIMESTAMP
  `;

  await db.query(sql, params);

  res.json({
    message: 'Profile analyzed and stored successfully',
    data: {
      username: user.login,
      mostUsedLanguage,
      totalStarsReceived,
      profileScore,
    },
  });
});

// GET /api/github/profiles?page=&limit=&search=
exports.getAllProfiles = asyncHandler(async (req, res) => {
  const { page, limit, offset } = req.pagination;
  const search = (req.query.search || '').toString().trim();

  let where = '';
  const values = [];
  if (search) {
    where = `
      WHERE github_username ILIKE ?
         OR name ILIKE ?
         OR bio ILIKE ?
    `;
    const q = `%${search}%`;
    values.push(q, q, q);
  }

  const [rows] = await db.pool.query(`
    SELECT *
    FROM profiles
    ${where}
    ORDER BY updated_at DESC
    LIMIT $${values.length + 1} OFFSET $${values.length + 2}
  `, [...values, limit, offset]);

  const [countRows] = await db.pool.query(`
    SELECT COUNT(*) AS total
    FROM profiles
    ${where}
  `, values);

  const total = countRows[0]?.total ?? 0;

  res.json({
    page,
    limit,
    total,
    results: rows,
  });
});

// GET /api/github/profiles/:username
exports.getSingleProfile = asyncHandler(async (req, res) => {
  const username = req.username;

  const [rows] = await db.pool.query(
    'SELECT * FROM profiles WHERE github_username = ? LIMIT 1',
    [username]
  );

  if (!rows.length) {
    return res.status(404).json({ message: 'Profile not found in database. Call analyze endpoint first.' });
  }

  res.json(rows[0]);
});

