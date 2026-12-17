/**
 * Cloudflare D1 Repository (Native env.DB binding)
 * Uses prepared statements & parameterized queries exclusively.
 * Mirrors SheetDbRepository's interface for seamless DATA_MODE=sheetdb | d1 switching.
 */

const TABLE_MAP = {
  menu: 'menu',
  loyalty: 'loyalty',
  reviews: 'reviews',
  SMSCampaigns: 'sms_campaigns',
  SMSDeliveryReports: 'sms_delivery_reports',
  SMSConsentLogs: 'sms_consent_logs',
  SMSUsage: 'sms_usage'
};

const ALLOWED_COLUMNS = {
  menu: new Set(['id', 'name', 'tamilName', 'sinhalaName', 'category', 'price', 'description', 'isVeg', 'isPopular', 'spiceLevel', 'image', 'portion']),
  loyalty: new Set(['id', 'name', 'phone', 'signup_date', 'sms_consent', 'consent_date', 'consent_source', 'unsubscribed_at']),
  reviews: new Set(['id', 'name', 'rating', 'comment', 'created_at']),
  sms_campaigns: new Set(['id', 'campaign_name', 'message', 'sender_id', 'total_recipients', 'sent_count', 'delivered_count', 'failed_count', 'status', 'created_at', 'completed_at']),
  sms_delivery_reports: new Set(['id', 'campaign_id', 'customer_id', 'provider_message_id', 'status', 'sent_at', 'delivered_at', 'error_message']),
  sms_consent_logs: new Set(['id', 'customer_id', 'phone_fingerprint', 'consent_status', 'consent_source', 'consent_timestamp', 'consent_text_version']),
  sms_usage: new Set(['id', 'campaign_id', 'sms_count', 'segment_count', 'total_cost', 'created_at'])
};

export class D1Repository {
  constructor(db) {
    this.db = db || null;
  }

  isConfigured() {
    return Boolean(this.db);
  }

  _resolveTable(sheetName) {
    const table = TABLE_MAP[sheetName];
    if (!table) throw new Error(`Unsupported table/sheet: ${sheetName}`);
    return table;
  }

  async getSheet(sheetName) {
    if (!this.isConfigured()) throw new Error('D1 database binding (env.DB) is not configured');
    const table = this._resolveTable(sheetName);
    const { results } = await this.db.prepare(`SELECT * FROM ${table}`).all();
    return Array.isArray(results) ? results : [];
  }

  async appendRow(sheetName, row) {
    if (!this.isConfigured()) throw new Error('D1 database binding (env.DB) is not configured');
    const table = this._resolveTable(sheetName);
    const allowed = ALLOWED_COLUMNS[table];
    const keys = Object.keys(row || {}).filter((k) => allowed.has(k));
    if (keys.length === 0) throw new Error('No valid columns provided for insert');

    const placeholders = keys.map(() => '?').join(', ');
    const values = keys.map((k) => row[k] ?? '');
    const sql = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders})`;
    return this.db.prepare(sql).bind(...values).run();
  }

  async updateByColumn(sheetName, column, value, patch) {
    if (!this.isConfigured()) throw new Error('D1 database binding (env.DB) is not configured');
    const table = this._resolveTable(sheetName);
    const allowed = ALLOWED_COLUMNS[table];
    if (!allowed.has(column)) throw new Error(`Invalid filter column: ${column}`);

    const keys = Object.keys(patch || {}).filter((k) => allowed.has(k));
    if (keys.length === 0) throw new Error('No valid columns provided for update');

    const setClause = keys.map((k) => `${k} = ?`).join(', ');
    const values = keys.map((k) => patch[k] ?? '');
    const sql = `UPDATE ${table} SET ${setClause} WHERE ${column} = ?`;
    return this.db.prepare(sql).bind(...values, value).run();
  }

  async deleteByColumn(sheetName, column, value) {
    if (!this.isConfigured()) throw new Error('D1 database binding (env.DB) is not configured');
    const table = this._resolveTable(sheetName);
    const allowed = ALLOWED_COLUMNS[table];
    if (!allowed.has(column)) throw new Error(`Invalid filter column: ${column}`);
    const sql = `DELETE FROM ${table} WHERE ${column} = ?`;
    return this.db.prepare(sql).bind(value).run();
  }
}
