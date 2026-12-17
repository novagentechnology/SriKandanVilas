/**
 * eSMS Gateway Provider Adapter
 * Uses Worker Secret: ESMS_API_TOKEN (or SMS_API_KEY)
 */

export class EsmsProvider {
  constructor(env = {}) {
    this.apiToken = env.ESMS_API_TOKEN || env.SMS_API_KEY || '';
    this.senderId = env.SMS_SENDER_ID || '';
    this.liveEnabled = env.SMS_LIVE_ENABLED === 'true';
    this.endpoint = env.ESMS_API_URL || 'https://e-sms.lk/api/v3/sms/send';
  }

  validateConfiguration() {
    const missing = [];
    if (!this.apiToken) missing.push('ESMS_API_TOKEN');
    if (!this.senderId) missing.push('SMS_SENDER_ID');
    if (!this.liveEnabled) missing.push('SMS_LIVE_ENABLED=true');
    return { configured: missing.length === 0, mode: 'esms', warnings: missing };
  }

  async sendSMS({ to, message, senderId }) {
    if (!this.liveEnabled || !this.apiToken) {
      return { ok: false, error: 'eSMS gateway is not enabled or ESMS_API_TOKEN is missing' };
    }
    const res = await fetch(this.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiToken}`
      },
      body: JSON.stringify({
        recipient: to.replace(/^\+/, ''),
        sender_id: senderId || this.senderId,
        type: 'plain',
        message
      })
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, data, error: res.ok ? null : (data.message || `HTTP ${res.status}`) };
  }
}
