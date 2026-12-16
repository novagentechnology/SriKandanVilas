# Production Activation Checklist

1. Run `scripts/setup-loyalty-sms-columns.gs` in Google Sheets to add `sms_consent`, `consent_date`, `consent_source`, `unsubscribed_at` to `loyalty`.
2. Register Notify.lk account, obtain `SMS_USER_ID`, `SMS_API_KEY`, and approved `SMS_SENDER_ID`.
3. Configure Cloudflare Worker secrets:
   - `ADMIN_API_TOKEN`
   - `SHEETDB_API_URL`, `SHEETDB_USERNAME`, `SHEETDB_PASSWORD`
   - `SMS_USER_ID`, `SMS_API_KEY`
   - `UNSUBSCRIBE_SIGNING_SECRET`, `PHONE_FINGERPRINT_SECRET`
4. Set `SMS_PROVIDER=notify`, `SMS_LIVE_ENABLED=true`, `DATA_MODE=production` in `worker/wrangler.jsonc` or Cloudflare dashboard.
5. Deploy Worker: `cd worker; npx wrangler deploy`.
