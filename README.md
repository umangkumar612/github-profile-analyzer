# GitHub Profile Analyzer API

Backend service to fetch and analyze GitHub public profiles using the GitHub Public API, and store insights in **MySQL**.

## Tech Stack
- Node.js
- Express.js
- MySQL
- Axios
- dotenv
- cors

## Project Setup

### 1) Create MySQL database
Run:
```sql
CREATE DATABASE IF NOT EXISTS github_analyzer;
```

Then import the schema:
- `db/schema.sql`

### 2) Configure environment variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit:
- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- optional `GITHUB_TOKEN` (recommended to increase rate limits)

### 3) Install dependencies
```bash
npm install
```

## Run
Dev:
```bash
npm run dev
```

Prod:
```bash
npm start
```

Server defaults to `http://localhost:5000`.

## API Endpoints
Base path: `/api/github`

### 1) Analyze and store a GitHub profile
**GET** `/api/github/analyze/:username`

- Fetches GitHub user data
- Computes most-used language + total stars received (best-effort)
- Upserts into MySQL (prevents duplicates)

### 2) Fetch all analyzed profiles (with pagination)
**GET** `/api/github/profiles?page=1&limit=10&search=react`

- `page`: default `1`
- `limit`: default `10` (max `50`)
- `search` (optional): matches username/name/bio

### 3) Fetch one analyzed profile by username
**GET** `/api/github/profiles/:username`

## Swagger
Docs at:
- `GET /api-docs`

## Deployment Notes
- Use environment variables for DB + optional GitHub token
- Ensure MySQL schema is imported before running
- Consider adding a process manager (PM2) for production

