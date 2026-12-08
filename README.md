# Privacy-First GA4 & GTM Implementation + CRO Funnel Audit

A GDPR-compliant web analytics framework built from scratch using **Google Tag Manager**, **Google Analytics 4**, **Silktide (Consent Mode v2)**, **Stape (Server-Side prep)**, and **Looker Studio**, followed by a 3.5-month behavioral conversion audit.

> **Context:** Capstone project at IHM Business School (Spring 2026) developed in a 3-person team for a Swedish adult education provider. Graded **VG (Pass with Distinction)**. Client identifiers have been anonymized.

---

## 1. Architecture Overview

```text
[User Browser]
      │
      ▼
[Silktide CMP] ──(Consent Mode v2 Signals)──► [Google Tag Manager (Web)]
                                                      │
                                      ┌───────────────┴───────────────┐
                                      ▼                               ▼
                            [Custom JS PII Regex]            [Stape sGTM Container]
                        (Strips SSN, Email, Phone)             (First-Party Prep)
                                      │
                                      ▼
                            [Google Analytics 4]
                                      │
                                      ▼
                            [Looker Studio Dashboard]

```

### Technical Highlights
* **Consent Enforcement:** Configured Silktide CMP with Google Consent Mode v2 so analytics and marketing tags dynamically adjust behavior based on explicit user consent.
* **Client-Side PII Redaction:** Built Custom JavaScript variables in GTM (`/gtm-scripts/pii-scrubber.js`) using regex to detect and redact Swedish personal identity numbers (*personnummer*), email addresses, and phone numbers from URLs and event parameters before ingestion into GA4.
* **Business-Aligned Event Taxonomy:** Replaced generic pageview tracking with custom events mapped to three core KPIs: Calendly consultation funnel steps, direct contact clicks (`tel:` / `mailto:`), and student portal authentication flows.
* **Server-Side Readiness:** Configured a Stape server-side GTM environment to prepare the stack for first-party data collection and improved data resilience.

---

## 2. Key CRO & Technical Findings (Feb – May 2026)

Analyzing 3.5 months of post-implementation data surfaced four concrete conversion bottlenecks:

| Area | Metric / Finding | Root Cause | Recommended Fix |
| :--- | :--- | :--- | :--- |
| **Consultation Booking** | **71% event drop-off** (23% unique users) between date and time selection | All Calendly bookings routed to a single advisor's calendar, causing slot exhaustion | Enable round-robin scheduling across multiple advisors |
| **Desktop Contact CTA** | **~50% of traffic** affected by non-functional *"Maila mig"* link | Frontend click-handler bug on desktop viewports | Fix desktop CTA link behavior and verify via GTM click triggers |
| **Student Portal Login** | **61% login failure rate** | Users getting trapped in authentication redirect loops | Audit session/token handling and clarify error states |
| **Campaign Attribution** | **31% of traffic** classified as `Direct` | Paid/social campaigns launched without UTM parameters | Enforce standardized UTM taxonomy (`/templates/utm-builder-guide.md`) |

---

## 3. Repository Contents
* `/gtm-scripts/pii-scrubber.js` – Sanitized GTM Custom JavaScript variable for redacting PII.
* `/templates/tracking-plan.csv` – Sample GA4 event schema and trigger logic.

## 4. Team & Collaboration
Developed collaboratively end-to-end by Aleksandra Dzudovic Sandskär, Ayhan Kilicasan, and Iryna Gotovusha. I contributed across all phases of the project—from GTM/GA4 architecture, Consent Mode v2, and PII filtering to Looker Studio reporting and the post-launch CRO analysis.
