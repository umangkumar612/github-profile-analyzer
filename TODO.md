# TODO - GitHub Profile Analyzer API

## 1) Project structure + middleware
- [ ] Add `middleware/errorHandler.js`
- [ ] Add `middleware/validateUsername.js`
- [ ] Add `middleware/pagination.js`
- [ ] Add `middleware/asyncHandler.js`
- [ ] Add `middleware/rateLimit.js`

## 2) Services + utilities
- [ ] Add `services/githubService.js` (GitHub API calls)
- [ ] Add `services/analyzeService.js` (compute language/stars/score)
- [ ] Add `utils/language.js` and `utils/strings.js`

## 3) Database schema + upsert
- [ ] Add `db/schema.sql` creating DB objects and `profiles` table
- [ ] Add unique constraint on `github_username`
- [ ] Add timestamps columns and ensure upsert updates them

## 4) DB config
- [ ] Update `config/db.js` to use `mysql2/promise` pool + better error handling

## 5) Controller updates
- [ ] Update `controllers/githubController.js` to:
  - [ ] analyze endpoint: validate username, fetch GitHub, compute insights, upsert into DB
  - [ ] profiles list endpoint: pagination + optional search
  - [ ] single profile endpoint by username

## 6) Routes updates
- [ ] Update `routes/githubRoutes.js` to:
  - [ ] mount new pagination/search params
  - [ ] apply rate limiting to analyze endpoint

## 7) Swagger
- [ ] Add `docs/swagger.js`
- [ ] Mount `/api-docs` in `server.js`

## 8) README + env
- [ ] Create professional `README.md`
- [ ] Create `.env.example`

## 9) Run & test
- [ ] `npm install` (if needed)
- [ ] Start server and verify endpoints:
  - [ ] GET /api/github/analyze/:username
  - [ ] GET /api/github/profiles
  - [ ] GET /api/github/profiles/:username
  - [ ] GET /api-docs

