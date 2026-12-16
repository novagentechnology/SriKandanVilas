/**
 * Mock SMS Provider (Default Development & Demo Mode)
 * Never makes external network calls.
 * Supports predictable test scenarios (e.g., +94770000001 -> fail, +94770000002 -> timeout).
 */

export class MockSmsProvider {
  constructor(env = {}) {
    this.senderId = env.SMS_SENDER_ID || 'SKVILAS';
    this.simulatedBalanceLkr = 2500.0;
    this.simulatedCostPerSegmentLkr = 1.5;
  }

  validateConfiguration() {
    return {
      configured: true,
      mode: 'mock',
      senderId: this.senderId,
      warnings: ['Running in MOCK MODE — no real SMS messages will be sent.']
    };
  }

  async getBalance() {
    return {
      mode: 'mock',
      simulated: true,
      balance: this.simulatedBalanceLkr,
      currency: 'LKR',
      note: 'Simulated balance for demonstration only'
    };
  }

  async sendSMS({ to, message, senderId }) {
    if (!senderId || senderId !== this.senderId) {
      return {
        ok: false,
        status: 'FAILED',
        providerMessageId: null,
        error: 'Invalid or unapproved Sender ID'
      };
    }

    if (to === '+94770000001') {
      return {
        ok: false,
        status: 'FAILED',
        providerMessageId: null,
        error: 'Simulated carrier rejection'
      };
    }

    if (to === '+94770000002') {
      return {
        ok: false,
        status: 'UNKNOWN',
        providerMessageId: null,
        error: 'Simulated provider timeout (ambiguous outcome)'
      };
    }

    const msgId = `MOCK_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    return {
      ok: true,
      status: 'DELIVERED',
      providerMessageId: msgId,
      error: null
    };
  }

  async getDeliveryStatus(providerMessageId) {
    return {
      providerMessageId,
      status: providerMessageId && providerMessageId.startsWith('MOCK_') ? 'DELIVERED' : 'UNKNOWN',
      simulated: true
    };
  }
}
