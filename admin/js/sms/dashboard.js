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

  function formatStatus(status) {
    const map = {
      COMPLETED: { label: 'Completed', cls: 'sms-status-completed' },
      DELIVERED: { label: 'Delivered', cls: 'sms-status-completed' },
      OPTED_IN: { label: 'Subscribed', cls: 'sms-status-completed' },
      PARTIALLY_FAILED: { label: 'Partially Sent', cls: 'sms-status-partial' },
      NOT_PROVIDED: { label: 'No Consent', cls: 'sms-status-partial' },
      FAILED: { label: 'Failed', cls: 'sms-status-failed' },
      OPTED_OUT: { label: 'Unsubscribed', cls: 'sms-status-failed' },
      PENDING: { label: 'Pending', cls: 'sms-status-pending' },
      QUEUED: { label: 'Queued', cls: 'sms-status-pending' },
      SUBMITTED: { label: 'Submitted', cls: 'sms-status-pending' },
      DRAFT: { label: 'Draft', cls: 'sms-status-neutral' },
      CANCELLED: { label: 'Cancelled', cls: 'sms-status-neutral' },
      SKIPPED_OPT_OUT: { label: 'Skipped (Unsubscribed)', cls: 'sms-status-neutral' },
      UNKNOWN: { label: 'Unknown', cls: 'sms-status-neutral' }
    };
    const info = map[status] || { label: status || 'Unknown', cls: 'sms-status-neutral' };
    return `<span class="sms-status-badge ${info.cls}">${esc(info.label)}</span>`;
  }

  function formatLkr(amount) {
    return 'LKR ' + Number(amount || 0).toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function renderSubnav(dbOk = true, smsEnabled = false) {
    const tabs = [
      { id: 'overview', label: 'Overview' },
      { id: 'customers', label: 'Customers' },
      { id: 'compose', label: 'Send SMS' },
      { id: 'campaigns', label: 'History' }
    ];
    const dbBadge = dbOk
      ? `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">SheetDB Connected</span>`
      : `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">Database Connection Failed</span>`;
    const smsBadge = smsEnabled
      ? `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">SMS Gateway Active</span>`
      : `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">SMS Sending Disabled</span>`;

    return `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 class="text-xl font-bold text-[#F8F7F2]">SMS Marketing</h2>
          <p class="text-xs text-[#9D9B91]">Manage promotional campaigns and customer engagement</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          ${dbBadge}
          ${smsBadge}
          <button type="button" id="sms-refresh-btn" class="px-3 py-1.5 rounded-lg border border-[#38352B] text-xs text-[#B9B7AE] hover:text-[#F8F7F2]">Refresh Data</button>
          <button type="button" data-sms-tab="compose" class="px-3.5 py-2 rounded-lg bg-[#D8B442] text-[#0E0D0B] text-xs font-bold hover:bg-[#F2D579] transition-colors">+ Create Campaign</button>
        </div>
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
          <h3 class="font-bold text-[#F8F7F2]">Admin Login Required</h3>
          <p class="text-xs text-[#9D9B91]">Enter your Admin Password to access SMS Marketing.</p>
          <form id="sms-auth-form" class="flex gap-2">
            <input type="password" id="sms-auth-token-input" required placeholder="Admin Password" class="sms-input flex-1" />
            <button type="submit" class="px-4 py-2 rounded-lg bg-[#D8B442] text-[#0E0D0B] text-xs font-bold">Login</button>
          </form>
        </div>`;
      bindSubnav();
      const authForm = document.getElementById('sms-auth-form');
      if (authForm) {
        authForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          const password = document.getElementById('sms-auth-token-input').value;
          try {
            const res = await fetch(`${window.SmsApi.getApiBase()}/api/admin/login`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ password })
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.token) {
              alert(data.error || 'Invalid password');
              return;
            }
            window.SmsApi.setAuthToken(data.token);
            render();
          } catch (err) {
            alert('Login failed: ' + err.message);
          }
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
            <div class="sms-stat-card"><div class="sms-stat-label">Total Customers</div><div class="sms-stat-value">${s.totalCustomers}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">SMS Opted-In</div><div class="sms-stat-value text-emerald-400">${s.optedIn}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">No Consent</div><div class="sms-stat-value text-amber-400">${s.notProvided}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">Unsubscribed</div><div class="sms-stat-value text-rose-400">${s.optedOut}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">Total Campaigns</div><div class="sms-stat-value">${s.totalCampaigns}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">Submitted Messages</div><div class="sms-stat-value">${s.totalSent}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">Delivery Rate</div><div class="sms-stat-value">${esc(s.deliveryRate)}</div></div>
            <div class="sms-stat-card"><div class="sms-stat-label">Available Balance</div><div class="sms-stat-value text-[#9D9B91] text-lg">${esc(data.balance?.label || 'Not Connected')}</div></div>
          </div>
          <div class="sms-panel-card">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-bold text-[#F8F7F2]">Recent Campaigns</h3>
            </div>
            ${
              data.recentCampaigns.length === 0
                ? `<p class="text-xs text-[#9D9B91]">No campaigns created yet.</p>`
                : `<table class="sms-table">
                    <thead><tr><th>Name</th><th>Status</th><th>Recipients</th><th>Delivered</th><th>Failed</th></tr></thead>
                    <tbody>
                      ${data.recentCampaigns
                        .map(
                          (c) => `<tr><td class="font-medium">${esc(c.campaign_name)}</td><td>${formatStatus(c.status)}</td><td>${c.total_recipients}</td><td>${c.delivered_count}</td><td>${c.failed_count}</td></tr>`
                        )
                        .join('')}
                    </tbody>
                  </table>`
            }
          </div>`;
      } else if (activeView === 'customers') {
        const data = await window.SmsApi.getCustomers();
        root.innerHTML =
          renderSubnav() +
          `
          <div class="sms-panel-card space-y-4">
            <div class="flex flex-wrap gap-2 justify-between items-center">
              <h3 class="font-bold text-[#F8F7F2]">Loyalty Customers (${data.customers.length})</h3>
              <form id="sms-add-customer-form" class="flex flex-wrap gap-2 items-center">
                <input type="text" name="name" placeholder="Full Name" required class="sms-input" />
                <input type="text" name="phone" placeholder="0771234567" required class="sms-input" />
                <label class="flex items-center gap-1.5 text-xs text-[#B9B7AE]"><input type="checkbox" name="optin" /> Customer has agreed to receive promotional SMS from Sri Kandan Villas.</label>
                <button type="submit" class="px-3.5 py-2 rounded-lg bg-[#D8B442] text-[#0E0D0B] text-xs font-bold">Add Customer</button>
              </form>
            </div>
            <table class="sms-table">
              <thead><tr><th>ID</th><th>Name</th><th>Phone</th><th>Consent</th><th>Source</th><th>Action</th></tr></thead>
              <tbody>
                ${data.customers
                  .map(
                    (c) => `<tr>
                      <td class="font-mono text-[#B9B7AE]">${esc(c.id)}</td>
                      <td class="font-medium">${esc(c.name)}</td>
                      <td>${esc(c.masked_phone || c.phone)}</td>
                      <td>${formatStatus(c.sms_consent || 'NOT_PROVIDED')}</td>
                      <td class="text-[#B9B7AE]">${esc(c.consent_source || '-')}</td>
                      <td>
                        ${
                          c.sms_consent === 'OPTED_IN'
                            ? `<button type="button" class="text-rose-400 hover:underline sms-optout-btn" data-id="${esc(c.id)}">Opt-Out</button>`
                            : `<button type="button" class="text-emerald-400 hover:underline sms-optin-btn" data-id="${esc(c.id)}">Opt-In</button>`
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
            <h3 class="font-bold text-[#F8F7F2]">Create SMS Campaign</h3>
            <form id="sms-compose-form" class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-[#B9B7AE] mb-1">Campaign Name</label>
                <input type="text" name="campaign_name" required placeholder="e.g. Friday Special" class="sms-input w-full" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-[#B9B7AE] mb-1">Approved Sender ID (Server-Controlled)</label>
                <input type="text" value="Pending Gateway Configuration" disabled class="sms-input w-full opacity-60" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-[#B9B7AE] mb-1">Promotional Message</label>
                <textarea name="message" id="sms-compose-msg" rows="4" required placeholder="Enter English, Tamil, or Sinhala message..." class="sms-input w-full"></textarea>
                <div id="sms-encoding-info" class="text-xs text-[#9D9B91] mt-1">Encoding: GSM-7 · 0 units · 0 segments</div>
              </div>
              <div class="flex flex-wrap gap-2 pt-2">
                <button type="button" id="sms-save-draft-btn" class="px-4 py-2 rounded-lg border border-[#38352B] text-[#F8F7F2] text-xs font-bold hover:border-[#D8B442]">Save Draft</button>
                <button type="submit" class="px-4 py-2 rounded-lg bg-[#D8B442] text-[#0E0D0B] text-xs font-bold hover:bg-[#F2D579]">Preview Campaign</button>
                <button type="button" id="sms-send-live-btn" class="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500">Send SMS</button>
              </div>
            </form>
            <div id="sms-preview-box" class="hidden border-t border-[#38352B] pt-4 space-y-2 text-xs text-[#F8F7F2]"></div>
          </div>`;
        bindComposeActions();
      } else if (activeView === 'campaigns') {
        const data = await window.SmsApi.getCampaigns();
        root.innerHTML =
          renderSubnav() +
          `<div class="sms-panel-card"><h3 class="font-bold text-[#F8F7F2] mb-3">Campaign History</h3>
            <table class="sms-table">
              <thead><tr><th>ID</th><th>Name</th><th>Status</th><th>Recipients</th><th>Sent</th><th>Delivered</th><th>Failed</th></tr></thead>
              <tbody>${data.campaigns
                .map(
                  (c) => `<tr><td class="font-mono text-[#B9B7AE]">${esc(c.id)}</td><td class="font-medium">${esc(c.campaign_name)}</td><td>${formatStatus(c.status)}</td><td>${c.total_recipients}</td><td>${c.sent_count}</td><td>${c.delivered_count}</td><td>${c.failed_count}</td></tr>`
                )
                .join('')}</tbody>
            </table></div>`;
      } else if (activeView === 'reports') {
        const data = await window.SmsApi.getDeliveryReports();
        root.innerHTML =
          renderSubnav() +
          `<div class="sms-panel-card"><h3 class="font-bold text-[#F8F7F2] mb-3">Delivery Reports</h3>
            <table class="sms-table">
              <thead><tr><th>Report ID</th><th>Campaign</th><th>Customer</th><th>Status</th><th>Provider ID</th><th>Error</th></tr></thead>
              <tbody>${data.reports
                .map(
                  (r) => `<tr><td class="font-mono text-[#B9B7AE]">${esc(r.id)}</td><td class="font-mono">${esc(r.campaign_id)}</td><td class="font-mono">${esc(r.customer_id)}</td><td>${formatStatus(r.status)}</td><td class="font-mono text-[#B9B7AE]">${esc(r.provider_message_id || '-')}</td><td class="text-rose-400">${esc(r.error_message || '')}</td></tr>`
                )
                .join('')}</tbody>
            </table></div>`;
      } else if (activeView === 'unsubscribed') {
        const data = await window.SmsApi.getUnsubscribed();
        root.innerHTML =
          renderSubnav() +
          `<div class="sms-panel-card"><h3 class="font-bold text-[#F8F7F2] mb-3">Unsubscribed Customers (${data.unsubscribed.length})</h3>
            <table class="sms-table">
              <thead><tr><th>ID</th><th>Name</th><th>Phone</th><th>Unsubscribed At</th></tr></thead>
              <tbody>${data.unsubscribed
                .map(
                  (u) => `<tr><td class="font-mono text-[#B9B7AE]">${esc(u.id)}</td><td class="font-medium">${esc(u.name)}</td><td>${esc(u.masked_phone)}</td><td class="text-[#B9B7AE]">${esc(u.unsubscribed_at || '-')}</td></tr>`
                )
                .join('')}</tbody>
            </table></div>`;
      } else if (activeView === 'usage') {
        const [usageData, balData] = await Promise.all([window.SmsApi.getUsage(), window.SmsApi.getBalance()]);
        root.innerHTML =
          renderSubnav() +
          `<div class="sms-panel-card space-y-4">
            <div class="flex items-center justify-between"><h3 class="font-bold text-[#F8F7F2]">SMS Usage &amp; Balance</h3><span class="text-sm font-bold text-[#9D9B91]">Available Balance: ${esc(balData.balance?.label || 'Not Connected')}</span></div>
            <table class="sms-table">
              <thead><tr><th>ID</th><th>Campaign</th><th>SMS</th><th>Segments</th><th>Cost (LKR)</th><th>Date</th></tr></thead>
              <tbody>${usageData.usage
                .map(
                  (u) => `<tr><td class="font-mono text-[#B9B7AE]">${esc(u.id)}</td><td class="font-mono">${esc(u.campaign_id)}</td><td>${u.sms_count}</td><td>${u.segment_count}</td><td>${Number(u.total_cost).toFixed(2)}</td><td class="text-[#B9B7AE]">${esc(u.created_at)}</td></tr>`
                )
                .join('')}</tbody>
            </table></div>`;
      } else if (activeView === 'settings') {
        const s = await window.SmsApi.getSettings();
        root.innerHTML =
          renderSubnav() +
          `<div class="sms-panel-card max-w-xl space-y-2 text-xs text-[#B9B7AE]">
            <h3 class="font-bold text-sm text-[#F8F7F2] mb-2">SMS Configuration Summary</h3>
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
      if (String(err.message || '').toLowerCase().includes('unauthorized')) {
        window.SmsApi.setAuthToken('');
        return render();
      }
      root.innerHTML =
        renderSubnav(false, false) +
        `<div class="sms-panel-card text-sm text-rose-400 space-y-3">
          <div>Database Connection Failed: ${esc(err.message)}</div>
          <button type="button" id="sms-retry-btn" class="px-3.5 py-2 rounded-lg bg-[#D8B442] text-[#0E0D0B] text-xs font-bold">Retry Connection</button>
        </div>`;
      const retryBtn = document.getElementById('sms-retry-btn');
      if (retryBtn) retryBtn.addEventListener('click', render);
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
    const refreshBtn = document.getElementById('sms-refresh-btn');
    if (refreshBtn) refreshBtn.addEventListener('click', render);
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
    const saveDraftBtn = document.getElementById('sms-save-draft-btn');
    const sendLiveBtn = document.getElementById('sms-send-live-btn');
    if (sendLiveBtn && form && previewBox) {
      sendLiveBtn.addEventListener('click', async () => {
        const fd = new FormData(form);
        const name = String(fd.get('campaign_name') || '').trim();
        const message = String(fd.get('message') || '').trim();
        if (!name || !message) return alert('Campaign name and message are required.');
        sendLiveBtn.disabled = true;
        sendLiveBtn.textContent = 'Sending...';
        try {
          const custData = await window.SmsApi.getCustomers('', 'OPTED_IN');
          const recipients = (custData.customers || []).map((c) => c.phone).filter(Boolean);
          if (recipients.length === 0) {
            alert('No subscribed customers found.');
            return;
          }
          const created = await window.SmsApi.createCampaign({ campaign_name: name, message });
          const res = await fetch(`${window.SmsApi.getApiBase()}/api/sms/campaigns/${encodeURIComponent(created.campaign.id)}/send`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${sessionStorage.getItem('skv_sms_admin_token') || ''}`
            },
            body: JSON.stringify({ message, recipients })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
          previewBox.classList.remove('hidden');
          const firstErr = (data.results || []).find((r) => !r.ok)?.error || '';
          previewBox.innerHTML = data.sent > 0
            ? `<div class="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold">SMS Sent to ${data.sent} / ${recipients.length} recipient(s)!</div>`
            : `<div class="p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 font-semibold">SMS Failed (0 / ${recipients.length}): ${esc(firstErr || 'Gateway rejected request')}</div>`;
        } catch (err) {
          alert('Send failed: ' + err.message);
        } finally {
          sendLiveBtn.disabled = false;
          sendLiveBtn.textContent = 'Send SMS';
        }
      });
    }
    if (saveDraftBtn && form && previewBox) {
      saveDraftBtn.addEventListener('click', async () => {
        const fd = new FormData(form);
        const name = String(fd.get('campaign_name') || '').trim();
        const message = String(fd.get('message') || '').trim();
        if (!name || !message) return alert('Campaign name and message are required.');
        await window.SmsApi.createCampaign({ campaign_name: name, message });
        activeView = 'campaigns';
        render();
      });
    }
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
        const noEligible = preview.eligibleCount === 0;
        previewBox.innerHTML = `
          <div class="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 font-semibold">${esc(preview.warning || 'SMS sending is unavailable until the SMS gateway has been configured.')}</div>
          <div><strong>Eligible Recipients:</strong> ${preview.eligibleCount} (Excluded: ${preview.excluded.noConsent} no consent, ${preview.excluded.optedOut} opted out)</div>
          <div><strong>Encoding:</strong> ${preview.encoding.encoding} · ${preview.encoding.segments} segment(s) · <strong>Estimated Cost:</strong> Not Available</div>
          ${noEligible ? `<div class="pt-1 text-[#B9B7AE]">No customers have provided SMS marketing consent yet. <button type="button" data-sms-tab="customers" class="underline text-[#D8B442] font-semibold">Manage Customers</button></div>` : ''}
        `;
        bindSubnav();
      });
    }
  }

  window.initSmsDashboard = render;
})();
