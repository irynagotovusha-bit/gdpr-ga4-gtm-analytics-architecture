# UTM naming guide

31% of the school's traffic showed up as Direct because campaign links had no UTM tags. This is the short convention we suggested so that everyone tags links the same way.

## The rules

- Always lowercase. GA4 treats `Facebook` and `facebook` as two different sources.
- Use hyphens between words, no spaces.
- Only put UTM tags on links that lead to the site from outside: ads, newsletters, social posts, QR codes. Never on links between pages on the site itself, because GA4 then credits the visit to that tag instead of to where the person really came from.

## The parameters

| Parameter | What it answers | Allowed values |
| --- | --- | --- |
| `utm_source` | Where the link is | `facebook`, `instagram`, `linkedin`, `google`, `newsletter`, `partner-name` |
| `utm_medium` | What kind of traffic | `paid-social`, `social`, `cpc`, `email`, `referral`, `qr` |
| `utm_campaign` | Which campaign | `yyyy-mm_topic`, for example `2026-03_spring-courses` |
| `utm_content` | Which version of the ad or link (optional) | short description, for example `video` or `banner-blue` |

The medium values are picked so that GA4 sorts the traffic into its default channels (Paid Social, Organic Social, Paid Search, Email, Referral). QR codes land under Unassigned, which is fine: the campaign name still shows where they came from.

## Examples

| Where the link is | Tagged link |
| --- | --- |
| Paid Facebook ad | `?utm_source=facebook&utm_medium=paid-social&utm_campaign=2026-03_spring-courses&utm_content=video` |
| Unpaid LinkedIn post | `?utm_source=linkedin&utm_medium=social&utm_campaign=2026-03_spring-courses` |
| Monthly newsletter | `?utm_source=newsletter&utm_medium=email&utm_campaign=2026-04_newsletter` |
| Poster with QR code | `?utm_source=poster&utm_medium=qr&utm_campaign=2026-08_open-house` |

## How to build the links

Google's free [Campaign URL Builder](https://ga-dev-tools.google/campaign-url-builder/) works fine. Keep every link you create in one shared spreadsheet, so the next person can see which names are already in use.
