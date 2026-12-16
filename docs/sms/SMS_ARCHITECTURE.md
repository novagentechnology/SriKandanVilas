# Sri Kandan Villas — SMS Marketing Architecture

- **Frontend**: `admin.html` (`#section-sms`), `js/sms/api.js`, `js/sms/dashboard.js`, `css/sms/sms-dashboard.css`
- **Backend**: Cloudflare Worker `srikandanvilas-sms-api` (`worker/src/index.js`)
- **Database**: Existing Google Spreadsheet `SriKandanVilas` (`loyalty`, `SMSCampaigns`, `SMSDeliveryReports`, `SMSConsentLogs`, `SMSUsage`)
- **Providers**: `MockSmsProvider` (default) and `NotifySmsProvider` (`https://developer.notify.lk/`)
- **Coordination**: Cloudflare Queues (`srikandanvilas-sms-queue`) + Durable Object (`CampaignCoordinator`)
