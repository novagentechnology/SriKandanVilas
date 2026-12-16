/**
 * Sri Kandan Villas — SMS Marketing Google Sheets Setup
 *
 * Idempotent Google Apps Script to create and format the four SMS Marketing
 * worksheets inside the existing "SriKandanVilas" Google Spreadsheet:
 *   1. SMSCampaigns
 *   2. SMSDeliveryReports
 *   3. SMSConsentLogs
 *   4. SMSUsage
 *
 * Safety guarantees:
 * - Never deletes existing worksheets.
 * - Never clears or overwrites existing records.
 * - Never modifies existing Menu, Loyalty, or Reviews worksheets.
 * - Safe to execute multiple times (validates headers on existing sheets).
 */

function setupSMSMarketingSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const expectedSpreadsheetName = 'SriKandanVilas';
  const actualName = ss.getName();

  if (actualName !== expectedSpreadsheetName) {
    Logger.log(
      'WARNING: Expected spreadsheet "' + expectedSpreadsheetName +
      '", but active spreadsheet is "' + actualName + '". Proceeding with active spreadsheet.'
    );
  } else {
    Logger.log('Confirmed target spreadsheet: ' + actualName);
  }

  // Log existing worksheets before setup
  const existingSheets = ss.getSheets().map(function (s) { return s.getName(); });
  Logger.log('Existing worksheets: ' + existingSheets.join(', '));

  const HEADER_BG = '#0B211B';
  const HEADER_FG = '#FFFFFF';
  const HEADER_HEIGHT = 35;
  const VALIDATION_ROWS = 1000;

  const specs = [
    {
      name: 'SMSCampaigns',
      headers: [
        'id',
        'campaign_name',
        'message',
        'sender_id',
        'total_recipients',
        'sent_count',
        'delivered_count',
        'failed_count',
        'status',
        'created_at',
        'completed_at'
      ],
      widths: [160, 220, 360, 140, 140, 120, 140, 120, 160, 180, 180],
      plainTextCols: [1, 4],       // id, sender_id
      wrapCols: [3],               // message
      numberCols: [5, 6, 7, 8],    // total_recipients, sent_count, delivered_count, failed_count
      timestampCols: [10, 11],     // created_at, completed_at
      currencyCols: [],
      validations: [
        {
          col: 9, // status
          values: ['DRAFT', 'QUEUED', 'PROCESSING', 'COMPLETED', 'PARTIALLY_FAILED', 'FAILED', 'CANCELLED']
        }
      ]
    },
    {
      name: 'SMSDeliveryReports',
      headers: [
        'id',
        'campaign_id',
        'customer_id',
        'provider_message_id',
        'status',
        'sent_at',
        'delivered_at',
        'error_message'
      ],
      widths: [160, 160, 160, 200, 160, 180, 180, 300],
      plainTextCols: [1, 2, 3, 4], // id, campaign_id, customer_id, provider_message_id
      wrapCols: [8],               // error_message
      numberCols: [],
      timestampCols: [6, 7],       // sent_at, delivered_at
      currencyCols: [],
      validations: [
        {
          col: 5, // status
          values: ['PENDING', 'SUBMITTED', 'DELIVERED', 'FAILED', 'UNKNOWN', 'SKIPPED_OPT_OUT']
        }
      ]
    },
    {
      name: 'SMSConsentLogs',
      headers: [
        'id',
        'customer_id',
        'phone_fingerprint',
        'consent_status',
        'consent_source',
        'consent_timestamp',
        'consent_text_version'
      ],
      widths: [160, 160, 220, 160, 180, 180, 180],
      plainTextCols: [1, 2, 3, 7], // id, customer_id, phone_fingerprint, consent_text_version
      wrapCols: [],
      numberCols: [],
      timestampCols: [6],          // consent_timestamp
      currencyCols: [],
      validations: [
        {
          col: 4, // consent_status
          values: ['NOT_PROVIDED', 'OPTED_IN', 'OPTED_OUT']
        }
      ]
    },
    {
      name: 'SMSUsage',
      headers: [
        'id',
        'campaign_id',
        'sms_count',
        'segment_count',
        'total_cost',
        'created_at'
      ],
      widths: [160, 160, 130, 140, 150, 180],
      plainTextCols: [1, 2],       // id, campaign_id
      wrapCols: [],
      numberCols: [3, 4],          // sms_count, segment_count
      timestampCols: [6],          // created_at
      currencyCols: [5],           // total_cost
      validations: []
    }
  ];

  const created = [];
  const skipped = [];
  const conflicts = [];

  specs.forEach(function (spec) {
    let sheet = ss.getSheetByName(spec.name);

    if (sheet) {
      skipped.push(spec.name);
      // Validate existing headers without modifying data
      const lastCol = Math.max(sheet.getLastColumn(), spec.headers.length);
      const existingHeaders = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
      const mismatches = [];

      spec.headers.forEach(function (expectedHeader, idx) {
        const actualHeader = (existingHeaders[idx] || '').toString().trim();
        if (actualHeader !== expectedHeader) {
          mismatches.push(
            'Col ' + (idx + 1) + ': expected "' + expectedHeader + '", found "' + actualHeader + '"'
          );
        }
      });

      if (mismatches.length > 0) {
        conflicts.push(spec.name + ' -> ' + mismatches.join('; '));
        Logger.log('HEADER CONFLICT in ' + spec.name + ': ' + mismatches.join('; '));
      } else {
        Logger.log('SKIPPED (already exists, headers valid): ' + spec.name);
      }
      return;
    }

    // Create new worksheet
    sheet = ss.insertSheet(spec.name);
    created.push(spec.name);

    const numCols = spec.headers.length;

    // Set headers
    const headerRange = sheet.getRange(1, 1, 1, numCols);
    headerRange.setValues([spec.headers]);
    headerRange
      .setBackground(HEADER_BG)
      .setFontColor(HEADER_FG)
      .setFontWeight('bold')
      .setVerticalAlignment('middle')
      .setHorizontalAlignment('left');

    sheet.setRowHeight(1, HEADER_HEIGHT);
    sheet.setFrozenRows(1);

    // Enable filter on header row
    headerRange.createFilter();

    // Set column widths
    spec.widths.forEach(function (w, idx) {
      sheet.setColumnWidth(idx + 1, w);
    });

    // Apply data-row formatting (rows 2 to VALIDATION_ROWS + 1)
    spec.plainTextCols.forEach(function (col) {
      sheet.getRange(2, col, VALIDATION_ROWS, 1).setNumberFormat('@');
    });

    spec.wrapCols.forEach(function (col) {
      sheet.getRange(2, col, VALIDATION_ROWS, 1).setWrap(true);
    });

    spec.numberCols.forEach(function (col) {
      sheet.getRange(2, col, VALIDATION_ROWS, 1).setNumberFormat('#,##0');
    });

    spec.timestampCols.forEach(function (col) {
      sheet.getRange(2, col, VALIDATION_ROWS, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
    });

    spec.currencyCols.forEach(function (col) {
      sheet.getRange(2, col, VALIDATION_ROWS, 1).setNumberFormat('"LKR " #,##0.00');
    });

    // Apply data validation dropdowns to data rows only
    spec.validations.forEach(function (v) {
      const rule = SpreadsheetApp.newDataValidation()
        .requireValueInList(v.values, true)
        .setAllowInvalid(false)
        .build();
      sheet.getRange(2, v.col, VALIDATION_ROWS, 1).setDataValidation(rule);
    });

    Logger.log('CREATED and formatted: ' + spec.name);
  });

  // Summary log
  Logger.log('--- SMS Marketing Setup Summary ---');
  Logger.log('Created: ' + (created.length ? created.join(', ') : 'None'));
  Logger.log('Skipped: ' + (skipped.length ? skipped.join(', ') : 'None'));
  Logger.log('Header Conflicts: ' + (conflicts.length ? conflicts.join(' | ') : 'None'));
  Logger.log('Existing Menu, Loyalty, and Reviews worksheets were not modified.');
}
