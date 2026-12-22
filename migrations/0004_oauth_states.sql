CREATE TABLE IF NOT EXISTS shipsite_oauth_states (
  state_hash TEXT PRIMARY KEY,
  proof_hash TEXT NOT NULL,
  return_to TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS shipsite_oauth_states_expiry ON shipsite_oauth_states(expires_at);
