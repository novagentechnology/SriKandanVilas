# Worker Secrets (`srikandanvilas-sms-api`)

Set via `npx wrangler secret put <NAME>`:
- `ADMIN_API_TOKEN`: Bearer token for `/api/sms/*`
- `SHEETDB_API_URL`: Private SheetDB endpoint
- `SHEETDB_USERNAME`: SheetDB Basic Auth username
- `SHEETDB_PASSWORD`: SheetDB Basic Auth password
- `SMS_USER_ID`: Notify.lk user ID
- `SMS_API_KEY`: Notify.lk API key
- `UNSUBSCRIBE_SIGNING_SECRET`: HMAC secret for unsubscribe tokens
- `PHONE_FINGERPRINT_SECRET`: HMAC secret for phone fingerprints
