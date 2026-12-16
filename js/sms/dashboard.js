/**
 * Sri Kandan Villas — Admin SMS Marketing Dashboard Controller
 */

(function () {
  'use strict';

  const root = document.getElementById('sms-marketing-root');
  if (!root || !window.SmsApi) return;

  let activeView = 'overview';

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function analyzeMessageClient(text) {
    const str = text || '';
    const isAsciiGsm = /^[\x00-\x7F\n\r]*$/.test(str);
    if (isAsciiGsm) {
      const units = str.length;
      const segments = units === 0 ? 0 : units <= 160 ? 1 : Math.ceil(units / 153);
      return { encoding: 'GSM-7', units, segments };
    }
    const units = str.length;
    const segments = units === 0 ? 0 : units <= 70 ? 1 : Math.ceil(units / 67);
    return { encoding: 'UNICODE', units, segments };
  }

  function renderSubnav() {
    const tabs = [
      { id: 'overview', label: 'Overview' },
      { id: 'customers', label: 'Customers' },
      { id: 'compose', label: 'Create Campaign' },
      { id: 'campaigns', label: 'Campaign History' },
      { id: 'reports', label: 'Delivery Reports' },
      { id: 'unsubscribed', label: 'Unsubscribed' },
      { id: 'usage', label: 'Usage & Balance' },
      { id: 'settings', label: 'SMS Settings' }
    ];
    return `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 class="text-xl font-bold text-[#081B15]">SMS Marketing</h2>
          <p class="text-xs text-[#66736C]">Loyalty-integrated promotional SMS campaigns</p>
        </div>
        <span class="sms-badge-mock">MOCK MODE — NO REAL SMS SENT</span>
      </div>
      <div class="sms-subnav">
        ${tabs
          .map(
            (t) => `<button type="button" class="sms-subnav-btn ${activeView === t.id ? 'active' : ''}" data-sms-tab="${t.id}">${t.label}</button>`
          )
          .join('')}
      </div>
    `;
  }

  async function render() {
    if (!window.SmsApi.hasAuthToken()) {
      root.innerHTML =
        renderSubnav() +
        `<div class="sms-panel-card max-w-md space-y-3">
          <h3 class="font-bold text-[#081B15]">Admin API Authentication Required</h3>
          <p class="text-xs text-[#66736C]">Enter your Cloudflare Worker <code>ADMIN_API_TOKEN</code> to access SMS Marketing.</p>
          <form id="sms-auth-form" class="flex gap-2">
            <input type="password" id="sms-auth-token-input" required placeholder="Admin API Token" class="flex-1 px-3 py-2 border rounded-lg text-xs" />
            <button type="submit" class="px-4 py-2 rounded-lg bg-[#081B15] text-[#E9CD83] text-xs font-bold">Connect</button>
          </form>
        </div>`;
      bindSubnav();
      const authForm = document.getElementById('sms-auth-form');
      if (authForm) {
        authForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const val = document.getElementById('sms-auth-token-input').value;
          window.SmsApi.setAuthToken(val);
          render();
        });
      }
      return;
    }

    root.innerHTML = renderSubnav() + `<div class="sms-panel-card text-sm text-[#66736C]">Loading...</div>`;
    bindSubnav();

    try {
      if (activeView === 'overview') {
        const data = await window.SmsApi.getDashboard();
        const s = data.stats;
        root.innerHTML =
          renderSubnav() +
          `
          <div class="sms-stat-grid">
            <div class="sms-stat-card"><div class="sms-stat-label">Total Loyalty Customers</div><div class="sms-stat-value">${s.totalCustomers}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">Opted-In (SMS)</div><div class="sms-stat-value text-emerald-700">${s.optedIn}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">No Consent</div><div class="sms-stat-value text-amber-700">${s.notProvided}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">Unsubscribed</div><div class="sms-stat-value text-rose-700">${s.optedOut}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">Total Campaigns</div><div class="sms-stat-value">${s.totalCampaigns}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">Delivery Rate</div><div class="sms-stat-value">${s.deliveryRate}%</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">Simulated Balance</div><div class="sms-stat-value">LKR ${Number(data.balance?.balance || 0).toFixed(2)}</div></div>
          </div>
          <div class="sms-panel-card">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-bold text-[#081B15]">Recent Campaigns</h3>
              <button type="button" data-sms-tab="compose" class="px-3 py-1.5 rounded-lg bg-[#081B15] text-[#E9CD83] text-xs font-semibold">+ Create Campaign</button>
            </div>
            <table class="w-full text-left text-xs">
              <thead><tr class="border-b text-[#66736C]"><th class="py-2">Name</th><th>Status</th><th>Recipients</th><th>Delivered</th><th>Failed</th></tr></thead>
              <tbody>
                ${data.recentCampaigns
                  .map(
                    (c) => `<tr class="border-b last:border-0"><td class="py-2 font-medium">${esc(c.campaign_name)}</td><td>${esc(c.status)}</td><td>${c.total_recipients}</td><td>${c.delivered_count}</td><td>${c.failed_count}</td></tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`;
      } else if (activeView === 'customers') {
        const data = await window.SmsApi.getCustomers();
        root.innerHTML =
          renderSubnav() +
          `
          <div class="sms-panel-card space-y-4">
            <div class="flex flex-wrap gap-2 justify-between items-center">
              <h3 class="font-bold text-[#081B15]">Loyalty Customers (${data.customers.length})</h3>
              <form id="sms-add-customer-form" class="flex flex-wrap gap-2">
                <input type="text" name="name" placeholder="Full Name" required class="px-3 py-1.5 border rounded-lg text-xs" />
                <input type="text" name="phone" placeholder="0771234567" required class="px-3 py-1.5 border rounded-lg text-xs" />
                <label class="flex items-center gap-1 text-xs"><input type="checkbox" name="optin" /> Opt-in SMS</label>
                <button type="submit" class="px-3 py-1.5 rounded-lg bg-[#081B15] text-[#E9CD83] text-xs font-semibold">Add Customer</button>
              </form>
            </div>
            <table class="w-full text-left text-xs">
              <thead><tr class="border-b text-[#66736C]"><th class="py-2">ID</th><th>Name</th><th>Phone</th><th>Consent</th><th>Source</th><th>Action</th></tr></thead>
              <tbody>
                ${data.customers
                  .map(
                    (c) => `<tr class="border-b last:border-0">
                      <td class="py-2 font-mono">${esc(c.id)}</td>
                      <td>${esc(c.name)}</td>
                      <td>${esc(c.masked_phone || c.phone)}</td>
                      <td><span class="font-semibold">${esc(c.sms_consent || 'NOT_PROVIDED')}</span></td>
                      <td>${esc(c.consent_source || '-')}</td>
                      <td>
                        ${
                          c.sms_consent === 'OPTED_IN'
                            ? `<button type="button" class="text-rose-700 underline sms-optout-btn" data-id="${esc(c.id)}">Opt-Out</button>`
                            : `<button type="button" class="text-emerald-700 underline sms-optin-btn" data-id="${esc(c.id)}">Opt-In</button>`
                        }
                      </td>
                    </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`;
        bindCustomerActions();
      } else if (activeView === 'compose') {
        root.innerHTML =
          renderSubnav() +
          `
          <div class="sms-panel-card max-w-2xl space-y-4">
            <h3 class="font-bold text-[#081B15]">Create SMS Campaign (Mock Mode)</h3>
            <form id="sms-compose-form" class="space-y-3">
              <div>
                <label class="block text-xs font-semibold mb-1">Campaign Name</label>
                <input type="text" name="campaign_name" required placeholder="e.g. Friday Special" class="w-full px-3 py-2 border rounded-lg text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">Approved Sender ID (Server-Controlled)</label>
                <input type="text" value="SKVILAS (Mock Placeholder)" disabled class="w-full px-3 py-2 border rounded-lg text-sm bg-gray-50 text-gray-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">Promotional Message</label>
                <textarea name="message" id="sms-compose-msg" rows="4" required placeholder="Enter English, Tamil, or Sinhala message..." class="w-full px-3 py-2 border rounded-lg text-sm"></textarea>
                <div id="sms-encoding-info" class="text-xs text-[#66736C] mt-1">Encoding: GSM-7 · 0 units · 0 segments</div>
              </div>
              <div class="flex gap-2 pt-2">
                <button type="submit" class="px-4 py-2 rounded-lg bg-[#081B15] text-[#E9CD83] text-xs font-bold">Preview &amp; Send (Mock)</button>
              </div>
            </form>
            <div id="sms-preview-box" class="hidden border-t pt-4 space-y-2 text-xs"></div>
          </div>`;
        bindComposeActions();
      } else if (activeView === 'campaigns') {
        const data = await window.SmsApi.getCampaigns();
        root.innerHTML =
          renderSubnav() +
          `<div class="sms-panel-card"><h3 class="font-bold text-[#081B15] mb-3">Campaign History</h3>
            <table class="w-full text-left text-xs">
              <thead><tr class="border-b text-[#66736C]"><th class="py-2">ID</th><th>Name</th><th>Status</th><th>Recipients</th><th>Sent</th><th>Delivered</th><th>Failed</th></tr></thead>
              <tbody>${data.campaigns
                .map(
                  (c) => `<tr class="border-b last:border-0"><td class="py-2 font-mono">${esc(c.id)}</td><td>${esc(c.campaign_name)}</td><td>${esc(c.status)}</td><td>${c.total_recipients}</td><td>${c.sent_count}</td><td>${c.delivered_count}</td><td>${c.failed_count}</td></tr>`
                )
                .join('')}</tbody>
            </table></div>`;
      } else if (activeView === 'reports') {
        const data = await window.SmsApi.getDeliveryReports();
        root.innerHTML =
          renderSubnav() +
          `<div class="sms-panel-card"><h3 class="font-bold text-[#081B15] mb-3">Delivery Reports</h3>
            <table class="w-full text-left text-xs">
              <thead><tr class="border-b text-[#66736C]"><th class="py-2">Report ID</th><th>Campaign</th><th>Customer</th><th>Status</th><th>Provider ID</th><th>Error</th></tr></thead>
              <tbody>${data.reports
                .map(
                  (r) => `<tr class="border-b last:border-0"><td class="py-2 font-mono">${esc(r.id)}</td><td class="font-mono">${esc(r.campaign_id)}</td><td class="font-mono">${esc(r.customer_id)}</td><td>${esc(r.status)}</td><td class="font-mono">${esc(r.provider_message_id || '-')}</td><td class="text-rose-700">${esc(r.error_message || '')}</td></tr>`
                )
                .join('')}</tbody>
            </table></div>`;
      } else if (activeView === 'unsubscribed') {
        const data = await window.SmsApi.getUnsubscribed();
        root.innerHTML =
          renderSubnav() +
          `<div class="sms-panel-card"><h3 class="font-bold text-[#081B15] mb-3">Unsubscribed Customers (${data.unsubscribed.length})</h3>
            <table class="w-full text-left text-xs">
              <thead><tr class="border-b text-[#66736C]"><th class="py-2">ID</th><th>Name</th><th>Phone</th><th>Unsubscribed At</th></tr></thead>
              <tbody>${data.unsubscribed
                .map(
                  (u) => `<tr class="border-b last:border-0"><td class="py-2 font-mono">${esc(u.id)}</td><td>${esc(u.name)}</td><td>${esc(u.masked_phone)}</td><td>${esc(u.unsubscribed_at || '-')}</td></tr>`
                )
                .join('')}</tbody>
            </table></div>`;
      } else if (activeView === 'usage') {
        const [usageData, balData] = await Promise.all([window.SmsApi.getUsage(), window.SmsApi.getBalance()]);
        root.innerHTML =
          renderSubnav() +
          `<div class="sms-panel-card space-y-4">
            <div class="flex items-center justify-between"><h3 class="font-bold text-[#081B15]">SMS Usage &amp; Balance</h3><span class="text-sm font-bold">Simulated Balance: LKR ${Number(balData.balance?.balance || 0).toFixed(2)}</span></div>
            <table class="w-full text-left text-xs">
              <thead><tr class="border-b text-[#66736C]"><th class="py-2">ID</th><th>Campaign</th><th>SMS</th><th>Segments</th><th>Cost (LKR)</th><th>Date</th></tr></thead>
              <tbody>${usageData.usage
                .map(
                  (u) => `<tr class="border-b last:border-0"><td class="py-2 font-mono">${esc(u.id)}</td><td class="font-mono">${esc(u.campaign_id)}</td><td>${u.sms_count}</td><td>${u.segment_count}</td><td>${Number(u.total_cost).toFixed(2)}</td><td>${esc(u.created_at)}</td></tr>`
                )
                .join('')}</tbody>
            </table></div>`;
      } else if (activeView === 'settings') {
        const s = await window.SmsApi.getSettings();
        root.innerHTML =
          renderSubnav() +
          `<div class="sms-panel-card max-w-xl space-y-2 text-xs">
            <h3 class="font-bold text-sm text-[#081B15] mb-2">SMS Configuration Summary</h3>
            <div><strong>Mode:</strong> ${esc(s.mode)}</div>
            <div><strong>Provider:</strong> ${esc(s.provider)}</div>
            <div><strong>Sender ID:</strong> ${esc(s.senderId)}</div>
            <div><strong>Live Sending Enabled:</strong> ${s.liveEnabled ? 'true' : 'false'}</div>
            <div><strong>Max Campaign Recipients:</strong> ${s.maxCampaignRecipients}</div>
            <div><strong>Daily SMS Limit:</strong> ${s.dailySmsLimit}</div>
            <div><strong>SheetDB Configured:</strong> ${s.sheetDbConfigured ? 'Yes' : 'No (Mock Mode)'}</div>
          </div>`;
      }
    } catch (err) {
      root.innerHTML =
        renderSubnav() +
        `<div class="sms-panel-card text-sm text-rose-700">Could not reach SMS Worker (${esc(window.SmsApi.getApiBase())}): ${esc(err.message)}. Start Wrangler locally with <code>npx wrangler dev</code> inside <code>worker/</code>.</div>`;
    }

    bindSubnav();
  }

  function bindSubnav() {
    root.querySelectorAll('[data-sms-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeView = btn.getAttribute('data-sms-tab');
        render();
      });
    });
  }

  function bindCustomerActions() {
    const form = document.getElementById('sms-add-customer-form');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        try {
          await window.SmsApi.createCustomer({
            name: fd.get('name'),
            phone: fd.get('phone'),
            sms_consent: fd.get('optin') ? 'OPTED_IN' : 'NOT_PROVIDED',
            consent_source: 'IN_STORE'
          });
          render();
        } catch (err) {
          alert(err.message);
        }
      });
    }

    root.querySelectorAll('.sms-optin-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await window.SmsApi.updateConsent(btn.dataset.id, {
          consent_status: 'OPTED_IN',
          consent_source: 'VERIFIED_CUSTOMER_REQUEST'
        });
        render();
      });
    });

    root.querySelectorAll('.sms-optout-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await window.SmsApi.updateConsent(btn.dataset.id, {
          consent_status: 'OPTED_OUT',
          consent_source: 'VERIFIED_CUSTOMER_REQUEST'
        });
        render();
      });
    });
  }

  function bindComposeActions() {
    const msgEl = document.getElementById('sms-compose-msg');
    const infoEl = document.getElementById('sms-encoding-info');
    if (msgEl && infoEl) {
      msgEl.addEventListener('input', () => {
        const info = analyzeMessageClient(msgEl.value);
        infoEl.textContent = `Encoding: ${info.encoding} · ${info.units} units · ${info.segments} segment(s)`;
      });
    }

    const form = document.getElementById('sms-compose-form');
    const previewBox = document.getElementById('sms-preview-box');
    if (form && previewBox) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const created = await window.SmsApi.createCampaign({
          campaign_name: fd.get('campaign_name'),
          message: fd.get('message')
        });
        const preview = await window.SmsApi.previewCampaign(created.campaign.id);
        previewBox.classList.remove('hidden');
        previewBox.innerHTML = `
          <div class="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 font-semibold">${esc(preview.warning || 'Ready to send')}</div>
          <div><strong>Eligible Recipients:</strong> ${preview.eligibleCount} (Excluded: ${preview.excluded.noConsent} no consent, ${preview.excluded.optedOut} opted out)</div>
          <div><strong>Encoding:</strong> ${preview.encoding.encoding} · ${preview.encoding.segments} segment(s) · Est. Cost: LKR ${preview.estimatedCostLkr}</div>
          <button type="button" id="sms-confirm-send-btn" class="px-4 py-2 rounded-lg bg-emerald-700 text-white font-bold">Confirm Mock Send</button>
        `;
        document.getElementById('sms-confirm-send-btn').addEventListener('click', async () => {
          await window.SmsApi.sendCampaign(created.campaign.id);
          activeView = 'campaigns';
          render();
        });
      });
    }
  }

  window.initSmsDashboard = render;
})();
