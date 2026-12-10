# GA4 and GTM with consent and PII filtering, plus a funnel audit

This is our thesis project from the Digital Analytics programme at IHM Business School (spring 2026). Three of us rebuilt the web tracking for a Swedish adult education provider, then used the new data to find out where visitors got stuck. The project was graded VG.

The client isn't named here. The script and templates in this repo are cleaned-up versions written for sharing, not exports from the client's accounts.

## The starting point

Analytics tags on the site fired before visitors had made a consent choice. The reports also couldn't answer the three things the school actually wanted to know:

1. How many people book a consultation through Calendly
2. How many get in touch by phone or email
3. Whether students manage to log in to the course platform

## What we set up

- **Consent.** A Silktide cookie banner connected to Google Consent Mode v2 in Google Tag Manager, so tags wait for the visitor's choice.
- **PII filter.** A Custom JavaScript variable in GTM that removes email addresses, phone numbers and Swedish personal identity numbers from the page URL before it reaches GA4. A cleaned version is in [`gtm-scripts/pii-scrubber.js`](gtm-scripts/pii-scrubber.js).
- **Events for the three goals.** Calendly booking steps, clicks on phone and email links, and logins. A simplified tracking plan is in [`templates/tracking-plan.csv`](templates/tracking-plan.csv).
- **Dashboard.** A Looker Studio report for the staff, who don't work in GA4 themselves.
- **Server-side, prepared.** A server-side GTM container on Stape, so the school can move to server-side tagging later.

```text
Visitor
  │
  ▼
Silktide banner ── consent choice ──► Google Tag Manager (web)
                                        • Consent Mode v2 decides which tags may fire
                                        • PII filter cleans the page URL
                                        │
                                        ▼
                                      GA4 ──► Looker Studio

Stape server container: set up, ready for a later move to server-side tagging
```

## What the data showed (1 February – 15 May 2026)

| Area | What we saw | Why | What we suggested |
| --- | --- | --- | --- |
| Booking | 71% of Calendly events dropped off between choosing a day and choosing a time (23% of unique users) | Every booking went into one advisor's calendar, so free times ran out | Spread bookings across more advisors |
| Email link | The "Maila mig" (email me) link didn't work on desktop, which is about half of all visitors | A bug on the site | Fix the link and keep tracking clicks to confirm it works |
| Login | 61% of login attempts failed, and users ended up in a loop | The login redirect sent people back to the start | Have the platform's developers look at the redirect |
| Campaigns | 31% of traffic showed up as Direct | Campaign links had no UTM tags | A shared UTM naming convention: [`templates/utm-guide.md`](templates/utm-guide.md) |

None of these needed advanced analysis. They showed up as soon as the right events were tracked and someone looked at them step by step.

## What's not in this repo

The GTM container export, the GA4 property, the dashboard and the thesis itself. They contain the client's data and IDs.

## Team

We were three in the team and all worked across the whole project: the tracking setup, consent, the PII filter, the dashboard and the analysis.
