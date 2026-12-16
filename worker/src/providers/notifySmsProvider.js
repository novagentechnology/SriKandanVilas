/**
 * Notify.lk SMS Provider Adapter
 * Official API: https://developer.notify.lk/
 *
 * NOTE: Live sending is blocked unless SMS_LIVE_ENABLED === 'true',
 * DATA_MODE === 'production', and all required secrets are configured.
 */

export class NotifySmsProvider {
  constructor(env = {}) {
    this.userId = env.SMS_USER_ID || '';
    this.apiKey = env.SMS_API_KEY || '';
    this.senderId = env.SMS_SENDER_ID || '';
    this.liveEnabled = env.SMS_LIVE_ENABLED === 'true';
    this.baseUrl = 'https://app.notify.lk/api/v1';
  }

  validateConfiguration() {
    const missing = [];
    if (!this.userId) missing.push('SMS_USER_ID');
    if (!this.apiKey) missing.push('SMS_API_KEY');
    if (!this.senderId || this.senderId === 'SKVILAS') missing.push('Approved SMS_SENDER_ID');
    if (!this.liveEnabled) missing.push('SMS_LIVE_ENABLED=true');

    return {
      configured: missing.length === 0,
      mode: 'notify.lk',
      senderId: this.senderId,
      warnings: missing.length ? [`Missing/unverified: ${missing.join(', ')}`] : []
    };
  }

  async getBalance() {
    if (!this.userId || !this.apiKey) {
      return { mode: 'notify.lk', simulated: false, balance: null, currency: 'LKR', error: 'Credentials not configured' };
    }
    const url = `${this.baseUrl}/status?user_id=${encodeURIComponent(this.userId)}&api_key=${encodeURIComponent(this.apiKey)}`;
    const res = await fetch(url, { method: 'GET' });
    const data = await res.json();
    if (!res.ok || data.status !== 'success') {
      return { mode: 'notify.lk', simulated: false, balance: null, currency: 'LKR', error: data.message || 'Balance check failed' };
    }
    return {
      mode: 'notify.lk',
      simulated: false,
      balance: data.data?.acc_balance ?? null,
      currency: 'LKR'
    };
  }

  async sendSMS({ to, message, senderId }) {
    if (!this.liveEnabled) {
      return { ok: false, status: 'FAILED', providerMessageId: null, error: 'Live SMS sending is disabled' };
    }
    // Notify.lk expects 9477XXXXXXX without leading +
    const notifyTo = to.startsWith('+') ? to.slice(1) : to;
    const params = new URLSearchParams({
      user_id: this.userId,
      api_key: this.apiKey,
      sender_id: senderId || this.senderId,
      to: notifyTo,
      message
    });

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const res = await fetch(`${this.baseUrl}/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
        signal: controller.signal
      });
      const data = await res.json();
      if (res.ok && data.status === 'success') {
        // HTTP accepted = SUBMITTED (not confirmed DELIVERED)
        return { ok: true, status: 'SUBMITTED', providerMessageId: data.data?.id || null, error: null };
      }
      return { ok: false, status: 'FAILED', providerMessageId: null, error: data.message || `HTTP ${res.status}` };
    } catch (err) {
      // Timeout may mean provider already accepted the SMS -> UNKNOWN
      return { ok: false, status: 'UNKNOWN', providerMessageId: null, error: err.message || 'Provider timeout' };
    } finally {
      clearTimeout(timer);
    }
  }

  async getDeliveryStatus() {
    return { status: 'UNKNOWN', note: 'Check Notify.lk dashboard for final carrier delivery status' };
  }
}
