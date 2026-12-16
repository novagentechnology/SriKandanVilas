# Cloudflare Worker Setup (`srikandanvilas-sms-api`)

1. Authenticate Wrangler: `npx wrangler login`
2. Create Queues:
   - `npx wrangler queues create srikandanvilas-sms-queue`
   - `npx wrangler queues create srikandanvilas-sms-dlq`
3. Deploy (when ready): `cd worker; npx wrangler deploy`
