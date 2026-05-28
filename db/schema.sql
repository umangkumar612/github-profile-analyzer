-- GitHub Profile Analyzer DB schema (PostgreSQL)
-- Create database: github_analyzer
-- Run this file against your PostgreSQL server.

CREATE DATABASE IF NOT EXISTS github_analyzer;

\connect github_analyzer;

CREATE TABLE IF NOT EXISTS profiles (
  id BIGSERIAL PRIMARY KEY,
  github_username VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(255),
  bio TEXT,

  public_repos INT NOT NULL DEFAULT 0,
  followers BIGINT NOT NULL DEFAULT 0,
  following BIGINT NOT NULL DEFAULT 0,

  avatar_url TEXT,
  profile_url TEXT,
  account_created TIMESTAMP NULL,

  most_used_language VARCHAR(100),
  total_stars_received BIGINT NOT NULL DEFAULT 0,

  profile_score INT NOT NULL DEFAULT 0,

  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- updated_at trigger
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS profiles_set_updated_at ON profiles;
CREATE TRIGGER profiles_set_updated_at
BEFORE UPDATE ON profiles
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

