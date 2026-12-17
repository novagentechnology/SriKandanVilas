-- Sri Kandan Villas — Performance & Lookup Indexes

CREATE INDEX IF NOT EXISTS idx_menu_category ON menu(category);
CREATE INDEX IF NOT EXISTS idx_loyalty_consent ON loyalty(sms_consent);
CREATE INDEX IF NOT EXISTS idx_sms_delivery_campaign ON sms_delivery_reports(campaign_id);
CREATE INDEX IF NOT EXISTS idx_sms_delivery_customer ON sms_delivery_reports(customer_id);
CREATE INDEX IF NOT EXISTS idx_sms_consent_customer ON sms_consent_logs(customer_id);
CREATE INDEX IF NOT EXISTS idx_sms_usage_campaign ON sms_usage(campaign_id);
