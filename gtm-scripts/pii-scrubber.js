/**
 * GTM Custom JavaScript variable: Page URL without personal data
 *
 * Use this variable as page_location in the GA4 configuration tag instead of
 * the built-in Page URL. It removes email addresses, Swedish phone numbers and
 * Swedish personal identity numbers (personnummer / samordningsnummer) before
 * anything is sent to GA4.
 *
 * Written in ES5, because GTM Custom JavaScript variables do not accept
 * newer syntax such as arrow functions or let/const.
 *
 * Examples (input -> output):
 *   /kontakt?email=anna.svensson@example.se    -> /kontakt?email=[email]
 *   /tack?tel=070-123 45 67                     -> /tack?tel=[phone]
 *   /tack?tel=%2B46701234567                    -> /tack?tel=[phone]
 *   /ansok?pnr=19900101-1234                    -> /ansok?pnr=[personnummer]
 *   /ansok?pnr=9001011234                       -> /ansok?pnr=[personnummer]
 *   /kurser/ekonomi?utm_campaign=2026-03_var    -> unchanged
 *
 * Limits: this is pattern matching, so it catches the common formats and not
 * every possible one. A 10-digit number that starts with 07 can be either a
 * phone number or a personnummer; it is removed either way, under [phone].
 * Check the result in GTM Preview and GA4 DebugView before publishing.
 */
function() {
  var url = {{Page URL}};
  if (!url) return undefined;

  // Decode first so that %40 (@) and %2B (+) are caught too.
  // decodeURIComponent throws on broken % sequences, so fall back to the raw URL.
  var text;
  try {
    text = decodeURIComponent(url);
  } catch (e) {
    text = url;
  }

  // Email addresses
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]');

  // Swedish mobile numbers: 070-123 45 67, 0701234567, +46 70 123 45 67, 0046701234567
  text = text.replace(/(\+46|0046|0)[\s-]?7\d([\s-]?\d){7}(?!\d)/g, '[phone]');

  // Other numbers with the Swedish country code, e.g. +46 40 123 456
  text = text.replace(/(\+46|0046)([\s-]?\d){7,10}(?!\d)/g, '[phone]');

  // Personnummer and samordningsnummer: (YY)YYMMDD-XXXX, with -, + or no separator.
  // Day 61-91 is a samordningsnummer (day + 60).
  text = text.replace(
    /(^|\D)((19|20)?\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01]|6[1-9]|[78]\d|9[01])[-+]?\d{4})(?!\d)/g,
    '$1[personnummer]'
  );

  return text;
}
