CREATE TABLE IF NOT EXISTS shipsite_users (
  sub TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT,
  picture TEXT
);
CREATE TABLE IF NOT EXISTS shipsite_sessions (
  token_hash TEXT PRIMARY KEY,
  user_sub TEXT NOT NULL,
  user_email TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  FOREIGN KEY (user_sub) REFERENCES shipsite_users(sub) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS shipsite_sessions_expiry ON shipsite_sessions(expires_at);
CREATE TABLE IF NOT EXISTS shipsite_entitlements (
  user_sub TEXT NOT NULL,
  tier_id TEXT NOT NULL,
  status TEXT NOT NULL,
  PRIMARY KEY (user_sub, tier_id)
);
