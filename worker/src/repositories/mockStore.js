/**
 * Isolated Synthetic Mock Store for Development & Client Demo
 * Never touches production Google Sheets or SheetDB.
 */

export function createInitialMockState() {
  return {
    customers: [
      {
        id: 'LOY-1001',
        name: 'Kavitha Rajendran',
        phone: '+94771234567',
        signup_date: '2026-10-12 09:30:00',
        sms_consent: 'OPTED_IN',
        consent_date: '2026-10-12 09:30:00',
        consent_source: 'WEBSITE_SIGNUP',
        unsubscribed_at: ''
      },
      {
        id: 'LOY-1002',
        name: 'Nihal Perera',
        phone: '+94712345678',
        signup_date: '2026-10-18 14:15:00',
        sms_consent: 'OPTED_IN',
        consent_date: '2026-10-18 14:15:00',
        consent_source: 'IN_STORE',
        unsubscribed_at: ''
      },
      {
        id: 'LOY-1003',
        name: 'Suresh Fernando',
        phone: '+94763456789',
        signup_date: '2026-11-02 18:40:00',
        sms_consent: 'NOT_PROVIDED',
        consent_date: '',
        consent_source: '',
        unsubscribed_at: ''
      },
      {
        id: 'LOY-1004',
        name: 'Anushka Silva',
        phone: '+94754567890',
        signup_date: '2026-11-10 11:20:00',
        sms_consent: 'OPTED_OUT',
        consent_date: '2026-11-10 11:20:00',
        consent_source: 'UNSUBSCRIBE_LINK',
        unsubscribed_at: '2026-11-25 08:10:00'
      },
      {
        id: 'LOY-1005',
        name: 'Demo Failure Case',
        phone: '+94770000001',
        signup_date: '2026-12-01 10:00:00',
        sms_consent: 'OPTED_IN',
        consent_date: '2026-12-01 10:00:00',
        consent_source: 'WEBSITE_SIGNUP',
        unsubscribed_at: ''
      }
    ],
    campaigns: [
      {
        id: 'CMP-DEMO-001',
        campaign_name: 'Weekend Banana Leaf Special',
        message: 'Sri Kandan Villas: Enjoy our authentic Sunday Banana Leaf Feast! Visit 532 Galle Rd, Katubedda.',
        sender_id: 'SKVILAS',
        total_recipients: 2,
        sent_count: 2,
        delivered_count: 2,
        failed_count: 0,
        status: 'COMPLETED',
        created_at: '2026-12-10 09:00:00',
        completed_at: '2026-12-10 09:01:12'
      }
    ],
    deliveryReports: [
      {
        id: 'DLR-DEMO-001',
        campaign_id: 'CMP-DEMO-001',
        customer_id: 'LOY-1001',
        provider_message_id: 'MOCK_DEMO_001',
        status: 'DELIVERED',
        sent_at: '2026-12-10 09:00:05',
        delivered_at: '2026-12-10 09:00:08',
        error_message: ''
      },
      {
        id: 'DLR-DEMO-002',
        campaign_id: 'CMP-DEMO-001',
        customer_id: 'LOY-1002',
        provider_message_id: 'MOCK_DEMO_002',
        status: 'DELIVERED',
        sent_at: '2026-12-10 09:00:06',
        delivered_at: '2026-12-10 09:00:10',
        error_message: ''
      }
    ],
    consentLogs: [
      {
        id: 'CLG-DEMO-001',
        customer_id: 'LOY-1001',
        phone_fingerprint: 'mock_fp_1001',
        consent_status: 'OPTED_IN',
        consent_source: 'WEBSITE_SIGNUP',
        consent_timestamp: '2026-10-12 09:30:00',
        consent_text_version: 'v1.0'
      },
      {
        id: 'CLG-DEMO-002',
        customer_id: 'LOY-1004',
        phone_fingerprint: 'mock_fp_1004',
        consent_status: 'OPTED_OUT',
        consent_source: 'UNSUBSCRIBE_LINK',
        consent_timestamp: '2026-11-25 08:10:00',
        consent_text_version: 'v1.0'
      }
    ],
    usage: [
      {
        id: 'USG-DEMO-001',
        campaign_id: 'CMP-DEMO-001',
        sms_count: 2,
        segment_count: 2,
        total_cost: 3.0,
        created_at: '2026-12-10 09:01:12'
      }
    ],
    suppressedFingerprints: new Set(['mock_fp_1004'])
  };
}
