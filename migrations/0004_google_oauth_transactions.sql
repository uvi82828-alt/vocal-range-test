CREATE TABLE IF NOT EXISTS shipsite_oauth_transactions (
  state_hash TEXT PRIMARY KEY,
  browser_hash TEXT NOT NULL,
  return_to TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS shipsite_oauth_transactions_expiry ON shipsite_oauth_transactions(expires_at);
