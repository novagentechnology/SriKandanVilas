-- Sri Kandan Villas — Cloudflare D1 Database Schema

CREATE TABLE IF NOT EXISTS menu (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  tamilName TEXT DEFAULT '',
  sinhalaName TEXT DEFAULT '',
  category TEXT NOT NULL,
  price REAL NOT NULL DEFAULT 0,
  description TEXT DEFAULT '',
  isVeg TEXT DEFAULT 'TRUE',
  isPopular TEXT DEFAULT 'FALSE',
  spiceLevel INTEGER DEFAULT 0,
  image TEXT DEFAULT '',
  portion TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS loyalty (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  signup_date TEXT NOT NULL,
  sms_consent TEXT DEFAULT 'NOT_PROVIDED',
  consent_date TEXT DEFAULT '',
  consent_source TEXT DEFAULT '',
  unsubscribed_at TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5,
  comment TEXT DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sms_campaigns (
  id TEXT PRIMARY KEY,
  campaign_name TEXT NOT NULL,
  message TEXT NOT NULL,
  sender_id TEXT DEFAULT '',
  total_recipients INTEGER DEFAULT 0,
  sent_count INTEGER DEFAULT 0,
  delivered_count INTEGER DEFAULT 0,
  failed_count INTEGER DEFAULT 0,
  status TEXT DEFAULT 'DRAFT',
  created_at TEXT NOT NULL,
  completed_at TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS sms_delivery_reports (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL,
  customer_id TEXT NOT NULL,
  provider_message_id TEXT DEFAULT '',
  status TEXT NOT NULL,
  sent_at TEXT DEFAULT '',
  delivered_at TEXT DEFAULT '',
  error_message TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS sms_consent_logs (
  id TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL,
  phone_fingerprint TEXT NOT NULL,
  consent_status TEXT NOT NULL,
  consent_source TEXT DEFAULT '',
  consent_timestamp TEXT NOT NULL,
  consent_text_version TEXT DEFAULT 'v1.0'
);

CREATE TABLE IF NOT EXISTS sms_usage (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL,
  sms_count INTEGER DEFAULT 0,
  segment_count INTEGER DEFAULT 0,
  total_cost REAL DEFAULT 0,
  created_at TEXT NOT NULL
);
