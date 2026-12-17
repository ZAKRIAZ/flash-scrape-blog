---
layout: post
title: "Local Business Leads with Verified Emails, No Google Maps"
title_em: "with Verified Emails"
description: "How to get local business leads with verified emails without Google Maps: OpenStreetMap discovery, website crawling, DNS email checks and honest limits."
image: /assets/og/local-business-leads-verified-emails.jpg
date: 2026-11-26
last_modified_at: 2026-12-09
tags: [local business leads, lead generation, email verification, openstreetmap, apify]
faq:
  - q: "How much does Local Business Leads cost?"
    a: "The pricing tab on the actor's Store page is authoritative. When we read it on 2026-10-10, the free-plan rate was $0.005 per delivered lead ($5 per 1,000), with lower rates on paid plans, and email verification and lead scoring were included. Since 2026-10-14 each run also carries a start charge of $0.00005 at the default 512 MB. Filtered rows are never billed, and a run that finds nothing bills no leads."
  - q: "Does it return Google star ratings or review counts?"
    a: "No. Listings come from OpenStreetMap, which carries no review data. The rating and review_count columns are filled only when a business publishes a rating in its own website markup: about 7% of rows (4 of 55) on the 2026-08-08 reference run. For Google ratings, use a Google Maps scraper such as our Google Places Scraper."
  - q: "Can I enrich a list of websites I already have?"
    a: "Yes. Put the domains or URLs in websiteList and OpenStreetMap discovery is skipped entirely; the actor runs only the contact crawl, the email checks, tech detection and lead scoring over your sites. Those rows carry source: \"user_supplied\" and a null attribution, because they are not OpenStreetMap data."
  - q: "Is it legal to collect and email these contacts?"
    a: "Collecting: the actor reads only public data, OpenStreetMap records and each business's own public website, with no login and no private data. Keep the attribution column if you republish rows found on OpenStreetMap, because its ODbL licence requires attribution. Emailing: rules such as the GDPR and CAN-SPAM apply to you as the sender. This is not legal advice."
  - q: "How fresh is the data?"
    a: "The website half of each row, including emails, social profiles and platform, is crawled live during the run. The OpenStreetMap half is as fresh as the last mapper edit, shown in osm_last_edited. On a 163-element sample of Austin dentists measured on 2026-08-29, 12% had not been edited since before 2020, so sort on that column to skip stale records."
---

We built and maintain [Local Business Leads](https://apify.com/flash_scraper/local-business-leads), an actor on the Apify Store, so read this as a vendor's guide and compare other options before you choose. It is for agencies that sell to local businesses and want contact lists with checked emails, without scraping Google Maps. Every number below comes from our READMEs or our dated test runs. The 2026-08-08 runs cited here, except the filter-off one, started from a form that also excluded two chain names, which it no longer does.

## Can you get verified business emails without Google Maps?

Yes. Local Business Leads finds businesses on OpenStreetMap, reads each business's own public website for emails, phones and social profiles, then checks every email's domain over DNS by default. On a 2026-11-01 test of the default form (dentists in Austin, Texas), 8 of 25 rows carried an email and 5 were graded deliverable.

A run has three steps:

1. **Discovery.** The actor geocodes your city and pulls matching places from OpenStreetMap's public Nominatim and Overpass endpoints. It covers 95 curated categories (220+ terms) and tries any other term you type.
2. **Website crawl.** For each business that lists a website, it reads 3 pages by default, following the site's own contact, about and team links, and collects emails, `tel:` numbers, social profile links and the site platform.
3. **Checks and scoring.** Each email gets a deliverability grade, and each row gets a 0-100 lead score with an A-F grade. The score measures data completeness and reachability; it is not a customer rating.

No directory site and no Google page is scraped at any point, and no API key, proxy or login is needed. In the same 2026-11-01 test, run with the form's website and contact filters, all 25 rows had a phone, and the run took 162 seconds.

## What does "verified" mean for these emails?

It means the address passed four DNS-level checks, not that a mailbox was contacted. The actor checks syntax, looks up the domain's mail servers (MX), flags role addresses such as info@ as risky, and marks disposable domains undeliverable. No mail server is ever contacted, so catch-all domains and deleted mailboxes can still grade deliverable.

Read the `email_status` column this way: `deliverable` means the domain accepts mail and the address is not a known-bad shape; `risky` covers role addresses and lookups that failed; `undeliverable` means the address failed a check, such as a disposable domain. Setting `onlyVerifiedEmail: true` keeps only `deliverable` and `risky` rows. Warm a new list with a soft first send.

Two more columns protect you from wasted sends:

- `email_type` says whose mailbox it is: `own_domain`, `free_mail`, `third_party` or `unknown`. A `third_party` address belongs to the business's marketing agency or web designer, so mail to it does not reach the business. On the 2026-08-08 reference run, 12% of all harvested addresses were third-party but only 10% of primary emails, because candidates are ranked by mailbox ownership.
- `email_guess` holds a pattern-guessed address such as info@ on the business's domain, and only when you opt in. A guessed address is never promoted into `email` and never counts as verified.

## Which local businesses does OpenStreetMap cover well?

Businesses with premises a mapper walks past: restaurants, cafés, dentists, pharmacies, hairdressers, gyms, hotels and clinics. Trades run from a van or a home office are thin. In our measurement of the Austin, Texas bounding box, OpenStreetMap held 171 dentist records but 9 plumbers, 5 electricians, 0 chiropractors and about 12 roofers.

Email coverage varies too, because many US small businesses publish only a phone or a contact form. The last test run of the form for each search, 25 leads each, on 2026-10-01 or 2026-10-02:

| Search | Rows with an email |
|---|---|
| Dentists, Austin, Texas | 32% |
| Roofing contractors, Dallas, TX | 48% (24 of 25 rows from outside the city) |
| Restaurants, London, UK | 96% |

For agency work:

- **Plumbers and electricians** are sparse, so run a small test before you promise a client a list size.
- **When an area runs out**, turn on `expandNearby` to widen the search in rings around the city; widened rows are labelled in `query_location`.
- **Some websites refuse datacenter requests**: 8 of the 55 website-bearing rows on the 2026-08-08 reference run. Such a row shows `site_blocked` in `website_platform_status`: the site answered and refused, so the business is live.

## What is a contact-only row, and why does it matter for billing?

A contact-only row is a business you can reach on at least one channel: a phone, an email or a social profile. The `requireAnyContact` filter keeps only those and is on unless you send `false`. It matters because, with every filter off on 2026-08-08, 50 of 52 rows without a website had no contact at all.

Every filter runs before billing, so a removed row is never pushed to your dataset or charged. Filters also deepen the candidate pool, so `maxItems` means rows you can use, up to what the area holds.

The **Web-design prospects** preset shows the effect. On Austin dentists on 2026-08-08, a lead score ceiling of 45 alone matched 68 businesses, but only 7 of them published a phone, email or social profile. The preset delivered those 7 and dropped the other 61 without billing them.

## How do I build a verified email list for one trade and city?

Pick the trade and the city, turn on `onlyWithEmail` and `onlyVerifiedEmail` (the Cold-email list preset), set `maxItems` as your lead budget and run. Measured on 2026-08-08 for dentists in Austin, Texas, that preset delivered 31 leads, every one with an MX-verified email, and 94% of them also had a phone.

Open [Local Business Leads](https://apify.com/flash_scraper/local-business-leads) on the Apify Store, or its ready-made [example run](https://apify.com/flash_scraper/local-business-leads/examples/find-local-business-leads), and start a run with this input:

```json
{
  "category": "dentist",
  "location": "Austin, Texas",
  "maxItems": 25,
  "onlyWithEmail": true,
  "onlyVerifiedEmail": true,
  "onePerBusiness": true
}
```

Then:

1. Swap `category` and `location` for your niche, for example `restaurant` in `London, UK` or `roofing contractor` in `Dallas, TX`.
2. Keep the first run small. The form starts at 25 leads, and `onePerBusiness` keeps one row per business when its branches share a website; folded branches are never billed.
3. Open the **Email-ready** view in the Output tab; its `contact_page_url` column shows where each email was found, so you can spot-check a row.
4. Export as CSV, JSON or Excel. For recurring prospecting, set `onlyNewBusinesses: true` on a weekly schedule and later runs deliver only businesses that earlier runs did not.

**A note on consent.** The actor collects addresses that businesses publish; it does not collect consent. You are responsible for the rules that apply to you and to each recipient, such as the GDPR in the EU and CAN-SPAM in the US, which requires commercial email to carry, among other things, an opt-out the recipient is told about and a valid physical postal address. Honor every opt-out.

## How does it compare with a Google Maps scraper?

They answer different questions. Local Business Leads finds businesses on OpenStreetMap and reads their own websites for emails; our Google Places Scraper reads the public Google Maps website for ratings, review counts, phones and websites, and reads no email addresses. When we read Apify's Store on 2026-09-05, nearly every alternative for this job was a Google Maps scraper.

| | Local Business Leads | [Google Places Scraper](https://apify.com/flash_scraper/google-maps-places) (also ours) |
|---|---|---|
| Where businesses come from | OpenStreetMap | The public Google Maps website, read in a real browser |
| Emails | From each business's own website, graded by DNS checks | None |
| Google rating and review count | Never; `rating` only when a site publishes one (4 of 55 rows, 2026-08-08) | 10 of 10 rows in a 2026-11-06 test |
| Phone | 25 of 25 rows with the form's filters on, 2026-11-01 | 10 of 10 rows with `fetchContactDetails` on, 2026-11-06 |
| Proxy | Not needed | Apify Proxy, on by default |
| Rows per search | Every matching business in the city's bounding box, up to `maxItems` | About 20-30 places per search |

Use Local Business Leads when the email is the point, and a Google Maps scraper when you need ratings and review counts. On rows found on OpenStreetMap, `google_maps_url` links to a Google Maps search for the business's name and address, or to a map pin when the row has no address; nothing is scraped from Google to build it.

## Can I run it from the API or an AI agent?

Yes. The same JSON input works in the Apify Console, through the Apify API and its Python client, and from AI agents through Apify's MCP server at mcp.apify.com. Agents should poll for the result: the call-actor tool waits at most 45 seconds, and the 25-lead default form took 162 seconds on 2026-11-01.

From Python, with `apify-client` version 3 or later:

```python
from apify_client import ApifyClient

client = ApifyClient("<APIFY_TOKEN>")
run = client.actor("flash_scraper/local-business-leads").call(
    run_input={"category": "dentist", "location": "Austin, Texas", "maxItems": 25, "onlyWithEmail": True}
)
rows = client.dataset(run.default_dataset_id).list_items().items
```

From an AI agent such as Claude, ChatGPT or Cursor, following the [Apify MCP server docs](https://docs.apify.com/mcp):

- Add `https://mcp.apify.com` as a custom connector, or load this actor as its own tool with `https://mcp.apify.com?tools=flash_scraper/local-business-leads`.
- Call `call-actor` with `flash_scraper/local-business-leads` and the JSON input above; `callOptions.maxTotalChargeUsd` caps spend.
- Poll `get-actor-run`, then read the rows with `get-dataset-items`.

An open-source (MIT) Python client and command-line tool for this actor, with examples, is on GitHub: [ZAKRIAZ/local-business-leads-scraper](https://github.com/ZAKRIAZ/local-business-leads-scraper).

## Frequently asked questions

### How much does Local Business Leads cost?

The pricing tab on the actor's Store page is authoritative. When we read it on 2026-10-10, the free-plan rate was $0.005 per delivered lead ($5 per 1,000), with lower rates on paid plans, and email verification and lead scoring were included. Since 2026-10-14 each run also carries a start charge of $0.00005 at the default 512 MB. Filtered rows are never billed, and a run that finds nothing bills no leads.

### Does it return Google star ratings or review counts?

No. Listings come from OpenStreetMap, which carries no review data. The `rating` and `review_count` columns are filled only when a business publishes a rating in its own website markup: about 7% of rows (4 of 55) on the 2026-08-08 reference run. For Google ratings, use a Google Maps scraper such as our Google Places Scraper.

### Can I enrich a list of websites I already have?

Yes. Put the domains or URLs in `websiteList` and OpenStreetMap discovery is skipped entirely; the actor runs only the contact crawl, the email checks, tech detection and lead scoring over your sites. Those rows carry `source: "user_supplied"` and a null `attribution`, because they are not OpenStreetMap data.

### Is it legal to collect and email these contacts?

Collecting: the actor reads only public data, OpenStreetMap records and each business's own public website, with no login and no private data. Keep the `attribution` column if you republish rows found on OpenStreetMap, because its ODbL licence requires attribution. Emailing: rules such as the GDPR and CAN-SPAM apply to you as the sender. This is not legal advice.

### How fresh is the data?

The website half of each row, including emails, social profiles and platform, is crawled live during the run. The OpenStreetMap half is as fresh as the last mapper edit, shown in `osm_last_edited`. On a 163-element sample of Austin dentists measured on 2026-08-29, 12% had not been edited since before 2020, so sort on that column to skip stale records.
