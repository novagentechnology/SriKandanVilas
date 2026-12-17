/**
 * Centralized SheetDB Repository (Server-Side Only)
 * Uses Worker Secrets: SHEETDB_API_URL, SHEETDB_USERNAME, SHEETDB_PASSWORD
 */

export class SheetDbRepository {
  constructor(env = {}) {
    this.baseUrl = (env.SHEETDB_API_URL || '').replace(/\/$/, '');
    this.username = env.SHEETDB_USERNAME || '';
    this.password = env.SHEETDB_PASSWORD || '';
    this.timeoutMs = 8000;
    this._inFlightGets = new Map();
  }

  isConfigured() {
    return Boolean(this.baseUrl && !this.baseUrl.includes('REPLACE_WITH'));
  }

  _headers() {
    const headers = { 'Content-Type': 'application/json' };
    if (this.username && this.password) {
      headers.Authorization = 'Basic ' + btoa(`${this.username}:${this.password}`);
    }
    return headers;
  }

  async request(path, options = {}, retries = 2) {
    if (!this.isConfigured()) {
      throw new Error('SheetDB is not configured');
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const res = await fetch(`${this.baseUrl}${path}`, {
        ...options,
        headers: { ...this._headers(), ...(options.headers || {}) },
        signal: controller.signal
      });

      if ((res.status === 429 || res.status === 503) && retries > 0) {
        const delayMs = 400 * Math.pow(2, 2 - retries);
        await new Promise((r) => setTimeout(r, delayMs));
        return this.request(path, options, retries - 1);
      }

      if (!res.ok) {
        throw new Error(`SheetDB HTTP ${res.status}`);
      }
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  getSheet(sheetName) {
    const key = String(sheetName);
    if (this._inFlightGets.has(key)) {
      return this._inFlightGets.get(key);
    }
    const promise = this.request(`?sheet=${encodeURIComponent(sheetName)}`, { method: 'GET' }).finally(() => {
      this._inFlightGets.delete(key);
    });
    this._inFlightGets.set(key, promise);
    return promise;
  }

  appendRow(sheetName, row) {
    return this.request(`?sheet=${encodeURIComponent(sheetName)}`, {
      method: 'POST',
      body: JSON.stringify({ data: [row] })
    });
  }

  updateByColumn(sheetName, column, value, patch) {
    return this.request(
      `/${encodeURIComponent(column)}/${encodeURIComponent(value)}?sheet=${encodeURIComponent(sheetName)}`,
      {
        method: 'PATCH',
        body: JSON.stringify({ data: patch })
      }
    );
  }

  deleteByColumn(sheetName, column, value) {
    return this.request(
      `/${encodeURIComponent(column)}/${encodeURIComponent(value)}?sheet=${encodeURIComponent(sheetName)}`,
      { method: 'DELETE' }
    );
  }
}
