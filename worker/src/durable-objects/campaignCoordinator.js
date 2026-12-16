/**
 * Durable Object: CampaignCoordinator
 * Provides strongly consistent locking and idempotency for campaign dispatch.
 */

export class CampaignCoordinator {
  constructor(state) {
    this.state = state;
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/lock' && request.method === 'POST') {
      const { campaignId } = await request.json();
      const existing = await this.state.storage.get(`lock:${campaignId}`);
      if (existing) {
        return Response.json({ acquired: false, reason: 'Campaign already locked/dispatched' }, { status: 409 });
      }
      await this.state.storage.put(`lock:${campaignId}`, { lockedAt: Date.now() });
      return Response.json({ acquired: true });
    }

    if (url.pathname === '/unlock' && request.method === 'POST') {
      const { campaignId } = await request.json();
      await this.state.storage.delete(`lock:${campaignId}`);
      return Response.json({ released: true });
    }

    return Response.json({ ok: true });
  }
}
