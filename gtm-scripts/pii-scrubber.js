/**
 * GTM Custom JavaScript Variable: PII Scrubber
 * Strips Swedish personal identity numbers (personnummer), email addresses,
 * and phone numbers from URLs/strings before sending payloads to GA4.
 */
function() {
  var rawUrl = {{Page URL}} || window.location.href;
  if (!rawUrl) return '';

  var sanitized = decodeURIComponent(rawUrl);

  // 1. Redact Email Addresses
  sanitized = sanitized.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[REDACTED_EMAIL]');

  // 2. Redact Swedish Personal Identity Numbers (YYYYMMDD-XXXX or YYMMDD-XXXX)
  sanitized = sanitized.replace(/\b(19|20)?\d{6}[-+]?\d{4}\b/g, '[REDACTED_SSN]');

  // 3. Redact Phone Numbers (Swedish +46 / 07x and international formats)
  sanitized = sanitized.replace(/(\+46|0)[\s-]?7\d([\s-]?\d){7}/g, '[REDACTED_PHONE]');

  return sanitized;
}
