-- FormCoach veritabanı şeması (Cloudflare D1 / SQLite)
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  pass_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  plan TEXT NOT NULL DEFAULT 'free',          -- 'free' | 'pro' | 'coach'
  created_at INTEGER NOT NULL,
  failed_logins INTEGER NOT NULL DEFAULT 0,
  locked_until INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,                -- çerezdeki token'ın SHA-256 özeti (token'ın kendisi saklanmaz)
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

-- Kullanıcı verisi: profile, checkins, analyses, flags (JSON). Video/görüntü ASLA saklanmaz.
CREATE TABLE IF NOT EXISTS user_data (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, key)
);

-- Yarış sayacı (anonim): cihaz başına bir hedef yarış
CREATE TABLE IF NOT EXISTS race_goals (device TEXT PRIMARY KEY, race TEXT NOT NULL, race_date TEXT, updated INTEGER NOT NULL);
