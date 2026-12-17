/**
 * CSV -> Cloudflare D1 SQL Export & Validation Script
 *
 * Reads CSV files from worker/migrations/csv/ (menu.csv, loyalty.csv,
 * reviews.csv, sms_consent_logs.csv) and generates idempotent INSERT OR IGNORE SQL
 * at worker/migrations/import-data.sql.
 *
 * Usage:
 *   node scripts/migrate-sheetdb-to-d1.mjs
 */

import fs from 'node:fs';
import path from 'node:path';

const CSV_DIR = path.resolve('worker/migrations/csv');
const OUT_SQL = path.resolve('worker/migrations/import-data.sql');

const TABLES = [
  { file: 'menu.csv', table: 'menu', cols: ['id', 'name', 'tamilName', 'sinhalaName', 'category', 'price', 'description', 'isVeg', 'isPopular', 'spiceLevel', 'image', 'portion'] },
  { file: 'loyalty.csv', table: 'loyalty', cols: ['id', 'name', 'phone', 'signup_date', 'sms_consent', 'consent_date', 'consent_source', 'unsubscribed_at'] },
  { file: 'reviews.csv', table: 'reviews', cols: ['id', 'name', 'rating', 'comment', 'created_at'] },
  { file: 'sms_consent_logs.csv', table: 'sms_consent_logs', cols: ['id', 'customer_id', 'phone_fingerprint', 'consent_status', 'consent_source', 'consent_timestamp', 'consent_text_version'] }
];

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      if (row.some((c) => c !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field);
    if (row.some((c) => c !== '')) rows.push(row);
  }
  return rows;
}

function sqlEscape(val) {
  if (val === null || val === undefined) return "''";
  return "'" + String(val).replace(/'/g, "''") + "'";
}

const sqlLines = ['-- Generated CSV -> D1 idempotent import (INSERT OR IGNORE)'];
const report = [];

for (const t of TABLES) {
  const filePath = path.join(CSV_DIR, t.file);
  if (!fs.existsSync(filePath)) {
    report.push({ file: t.file, table: t.table, total: 0, exported: 0, skippedDup: 0, status: 'NOT_FOUND' });
    continue;
  }

  const parsed = parseCsv(fs.readFileSync(filePath, 'utf8'));
  if (parsed.length < 2) {
    report.push({ file: t.file, table: t.table, total: 0, exported: 0, skippedDup: 0, status: 'EMPTY' });
    continue;
  }

  const headers = parsed[0].map((h) => h.trim());
  const seenIds = new Set();
  let exported = 0;
  let skippedDup = 0;

  for (let i = 1; i < parsed.length; i++) {
    const record = {};
    headers.forEach((h, idx) => {
      record[h] = parsed[i][idx] ?? '';
    });

    const id = String(record.id || '').trim();
    if (!id || seenIds.has(id)) {
      skippedDup++;
      continue;
    }
    seenIds.add(id);

    const vals = t.cols.map((c) => {
      const raw = c === 'phone' ? String(record[c] || '').replace(/^'/, '') : (record[c] ?? '');
      return sqlEscape(raw);
    });
    sqlLines.push(`INSERT OR IGNORE INTO ${t.table} (${t.cols.join(', ')}) VALUES (${vals.join(', ')});`);
    exported++;
  }

  report.push({ file: t.file, table: t.table, total: parsed.length - 1, exported, skippedDup, status: 'OK' });
}

fs.writeFileSync(OUT_SQL, sqlLines.join('\n') + '\n', 'utf8');
console.table(report);
console.log(`Generated ${OUT_SQL} successfully.`);
