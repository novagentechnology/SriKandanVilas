/**
 * Safe SheetDB -> Cloudflare D1 SQL Export & Validation Script
 *
 * Reads from SheetDB (read-only, never modifies SheetDB), validates records,
 * preserves IDs, deduplicates, and generates idempotent INSERT OR IGNORE SQL
 * for `npx wrangler d1 execute srikandanvilas-db --remote --file=...`.
 *
 * Usage:
 *   SHEETDB_API_URL=https://sheetdb.io/api/v1/YOUR_ID node scripts/migrate-sheetdb-to-d1.mjs
 */

import fs from 'node:fs';

const BASE_URL = (process.env.SHEETDB_API_URL || '').replace(/\/$/, '');
if (!BASE_URL) {
  console.error('Error: Set SHEETDB_API_URL environment variable.');
  process.exit(1);
}

const SHEETS = [
  { sheet: 'menu', table: 'menu', cols: ['id', 'name', 'tamilName', 'sinhalaName', 'category', 'price', 'description', 'isVeg', 'isPopular', 'spiceLevel', 'image', 'portion'] },
  { sheet: 'loyalty', table: 'loyalty', cols: ['id', 'name', 'phone', 'signup_date', 'sms_consent', 'consent_date', 'consent_source', 'unsubscribed_at'] },
  { sheet: 'reviews', table: 'reviews', cols: ['id', 'name', 'rating', 'comment', 'created_at'] },
  { sheet: 'SMSCampaigns', table: 'sms_campaigns', cols: ['id', 'campaign_name', 'message', 'sender_id', 'total_recipients', 'sent_count', 'delivered_count', 'failed_count', 'status', 'created_at', 'completed_at'] },
  { sheet: 'SMSDeliveryReports', table: 'sms_delivery_reports', cols: ['id', 'campaign_id', 'customer_id', 'provider_message_id', 'status', 'sent_at', 'delivered_at', 'error_message'] },
  { sheet: 'SMSConsentLogs', table: 'sms_consent_logs', cols: ['id', 'customer_id', 'phone_fingerprint', 'consent_status', 'consent_source', 'consent_timestamp', 'consent_text_version'] },
  { sheet: 'SMSUsage', table: 'sms_usage', cols: ['id', 'campaign_id', 'sms_count', 'segment_count', 'total_cost', 'created_at'] }
];

function sqlEscape(val) {
  if (val === null || val === undefined) return "''";
  return "'" + String(val).replace(/'/g, "''") + "'";
}

const sqlLines = ['-- Generated SheetDB -> D1 idempotent import (INSERT OR IGNORE)'];
const report = [];

for (const s of SHEETS) {
  const res = await fetch(`${BASE_URL}?sheet=${encodeURIComponent(s.sheet)}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${s.sheet}: HTTP ${res.status}`);
  }
  const rows = await res.json();
  const seenIds = new Set();
  let exported = 0;
  let skippedDup = 0;

  for (const r of Array.isArray(rows) ? rows : []) {
    const id = String(r.id || '').trim();
    if (!id || seenIds.has(id)) {
      skippedDup++;
      continue;
    }
    seenIds.add(id);
    const vals = s.cols.map((c) => sqlEscape(c === 'phone' ? String(r[c] || '').replace(/^'/, '') : r[c]));
    sqlLines.push(`INSERT OR IGNORE INTO ${s.table} (${s.cols.join(', ')}) VALUES (${vals.join(', ')});`);
    exported++;
  }

  report.push({ sheet: s.sheet, table: s.table, total: rows.length, exported, skippedDup });
}

fs.writeFileSync('worker/migrations/import-data.sql', sqlLines.join('\n') + '\n', 'utf8');
console.table(report);
console.log('Generated worker/migrations/import-data.sql successfully.');
