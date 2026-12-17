/**
 * Centralized Frontend SMS API Client
 * Communicates with the Cloudflare Worker (local Wrangler or production).
 */

(function (global) {
  'use strict';

  const DEFAULT_LOCAL_URL = 'http://127.0.0.1:8787';
  const DEFAULT_PROD_URL = 'https://srikandanvilas-sms-api.srikandanvilas1.workers.dev';

  function getApiBase() {
    const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    return window.SMS_API_BASE_URL || (isLocal ? DEFAULT_LOCAL_URL : DEFAULT_PROD_URL);
  }

  function getAuthToken() {
    return sessionStorage.getItem('skv_sms_admin_token') || '';
  }

  function setAuthToken(token) {
    if (token) {
      sessionStorage.setItem('skv_sms_admin_token', token.trim());
    } else {
      sessionStorage.removeItem('skv_sms_admin_token');
    }
  }

  function hasAuthToken() {
    return Boolean(getAuthToken());
  }

  async function request(path, options = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const res = await fetch(`${getApiBase()}${path}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAuthToken()}`,
          ...(options.headers || {})
        },
        signal: controller.signal
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  global.SmsApi = {
    getApiBase,
    setAuthToken,
    hasAuthToken,
    health: () => request('/api/health'),
    getDashboard: () => request('/api/sms/dashboard'),
    getCustomers: (q = '', consent = '') =>
      request(`/api/sms/customers?q=${encodeURIComponent(q)}&consent=${encodeURIComponent(consent)}`),
    createCustomer: (payload) =>
      request('/api/sms/customers', { method: 'POST', body: JSON.stringify(payload) }),
    updateConsent: (id, payload) =>
      request(`/api/sms/customers/${encodeURIComponent(id)}/consent`, {
        method: 'POST',
        body: JSON.stringify(payload)
      }),
    getCampaigns: () => request('/api/sms/campaigns'),
    createCampaign: (payload) =>
      request('/api/sms/campaigns', { method: 'POST', body: JSON.stringify(payload) }),
    previewCampaign: (id, recipientIds) =>
      request(`/api/sms/campaigns/${encodeURIComponent(id)}/preview`, {
        method: 'POST',
        body: JSON.stringify({ recipientIds })
      }),
    sendCampaign: (id, recipientIds) =>
      request(`/api/sms/campaigns/${encodeURIComponent(id)}/send`, {
        method: 'POST',
        body: JSON.stringify({ recipientIds })
      }),
    getDeliveryReports: () => request('/api/sms/delivery-reports'),
    getUsage: () => request('/api/sms/usage'),
    getBalance: () => request('/api/sms/balance'),
    getUnsubscribed: () => request('/api/sms/unsubscribed'),
    getSettings: () => request('/api/sms/settings'),
    purgePublicCache: () => request('/api/cache/purge', { method: 'POST' })
  };
})(window);
