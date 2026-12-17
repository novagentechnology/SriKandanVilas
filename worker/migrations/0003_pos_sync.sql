-- Migration 0003: Shared POS Sales & Special Offers tables for multi-device sync

CREATE TABLE IF NOT EXISTS pos_sales (
  id TEXT PRIMARY KEY,
  bill_no TEXT NOT NULL,
  order_type TEXT NOT NULL DEFAULT 'Dine-In',
  customer_name TEXT DEFAULT '',
  customer_phone TEXT DEFAULT '',
  items_json TEXT NOT NULL,
  subtotal REAL NOT NULL DEFAULT 0,
  discount_pct REAL NOT NULL DEFAULT 0,
  total REAL NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_pos_sales_created_at ON pos_sales(created_at DESC);

CREATE TABLE IF NOT EXISTS pos_offers (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  code TEXT DEFAULT '',
  discount_pct REAL NOT NULL DEFAULT 0,
  description TEXT DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_pos_offers_active ON pos_offers(active);
