/**
 * Sri Kandan Villas — Loyalty Worksheet SMS Columns Migration
 *
 * Idempotent Google Apps Script to safely add SMS marketing consent columns
 * to the existing "loyalty" worksheet without modifying or deleting existing data.
 *
 * Expected final column order:
 *   A - id
 *   B - name
 *   C - phone
 *   D - signup_date
 *   E - sms_consent
 *   F - consent_date
 *   G - consent_source
 *   H - unsubscribed_at
 */

function setupLoyaltySMSColumns() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('loyalty') || ss.getSheetByName('Loyalty');

  if (!sheet) {
    throw new Error('Could not find "loyalty" worksheet in spreadsheet "' + ss.getName() + '".');
  }

  const expectedBase = ['id', 'name', 'phone', 'signup_date'];
  const smsColumns = ['sms_consent', 'consent_date', 'consent_source', 'unsubscribed_at'];

  const lastCol = Math.max(sheet.getLastColumn(), 1);
  const existingHeaders = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(function (h) {
    return (h || '').toString().trim();
  });

  // Verify base columns
  expectedBase.forEach(function (colName, idx) {
    if (existingHeaders[idx] && existingHeaders[idx].toLowerCase() !== colName) {
      Logger.log(
        'WARNING: Base column ' + (idx + 1) + ' expected "' + colName +
        '", found "' + existingHeaders[idx] + '".'
      );
    }
  });

  const added = [];
  const skipped = [];

  smsColumns.forEach(function (colName) {
    const alreadyExists = existingHeaders.some(function (h) {
      return h.toLowerCase() === colName.toLowerCase();
    });

    if (alreadyExists) {
      skipped.push(colName);
      return;
    }

    const nextCol = sheet.getLastColumn() + 1;
    const headerCell = sheet.getRange(1, nextCol);
    headerCell.setValue(colName);
    headerCell
      .setBackground('#0B211B')
      .setFontColor('#FFFFFF')
      .setFontWeight('bold');
    sheet.setColumnWidth(nextCol, 160);

    // Apply consent dropdown to sms_consent data rows without overwriting existing rows
    if (colName === 'sms_consent') {
      const rule = SpreadsheetApp.newDataValidation()
        .requireValueInList(['NOT_PROVIDED', 'OPTED_IN', 'OPTED_OUT'], true)
        .setAllowInvalid(false)
        .build();
      sheet.getRange(2, nextCol, 1000, 1).setDataValidation(rule);
    }

    existingHeaders.push(colName);
    added.push(colName);
  });

  Logger.log('Loyalty SMS Migration Complete.');
  Logger.log('Added columns: ' + (added.length ? added.join(', ') : 'None'));
  Logger.log('Skipped existing columns: ' + (skipped.length ? skipped.join(', ') : 'None'));
  Logger.log('Existing customer rows were NOT modified. Blank consent is treated as NOT_PROVIDED.');
}
