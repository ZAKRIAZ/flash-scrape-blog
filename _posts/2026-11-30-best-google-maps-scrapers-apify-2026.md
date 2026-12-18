---
layout: post
title: "Google Maps Scraper Actors on Apify in 2026, Compared"
description: "Which Apify actor scrapes Google Maps places, reviews or emails? Google Maps Scraper, Reviews Scraper and Email Extractor, priced on 2026-11-30. Plus ours."
image: /assets/og/best-google-maps-scrapers-apify-2026.jpg
date: 2026-11-30
tags: [google maps scraper, google places scraper, google maps reviews scraper, google maps email extractor, google maps leads, apify, comparison]
faq:
  - q: "What is the most-used Google Maps scraper on Apify?"
    a: "Among the actors in our 18 Store searches, Google Maps Scraper had the most total users on 2026-11-30: 720,325, with 48,307 in the last 30 days. It counts under places and business listings because its description names Google Maps locations and businesses before reviews and contact info."
  - q: "How do I scrape Google Maps reviews?"
    a: "Google Maps Reviews Scraper, the most-used reviews actor in our searches with 73,645 total users on 2026-11-30, takes place URLs and returns review text, published date, owner response, review URL and reviewer details. Scraped reviews cost $0.60 per 1,000 on the free plan that day."
  - q: "Can I get emails from Google Maps listings?"
    a: "Google Maps Email Extractor's listing says it scrapes the websites of Google Maps places for contact details and returns email addresses, phone numbers and social media links. It and Google Maps Scraper both list company contacts and business leads enrichment as paid add-ons. Our Google Places Scraper returns phone and website but no emails."
  - q: "How much do Google Maps scrapers on Apify cost?"
    a: "On 2026-11-30 free-plan prices for the main billed event ran from $0.60 per 1,000 reviews (Google Maps Reviews Scraper) to $5 per 1,000 places (Google Maps Email Extractor and ours), and all four list lower prices on paid plans. Add-ons are billed separately, and each Store page's Pricing tab is authoritative."
  - q: "Why is your own actor listed if the rule does not pick it?"
    a: "This blog covers our actors, so we compare ours on the same facts. On 2026-11-30 our Google Places Scraper listed 10 total users, below the 720,325 of Google Maps Scraper, the pick for the same use case, so it comes last and is marked as ours."
---

**Disclosure:** we built and maintain [Google Places Scraper](https://apify.com/flash_scraper/google-maps-places), the fourth of the four actors compared here. It is not the most-used actor for its use case, so the selection rule below does not pick it; it is listed last and marked as ours. The other three were chosen by that rule and ordered by total users, and each is described only with what its own Apify Store listing says. Every user count, rating and price was read from the public Apify API on 2026-11-30.

## How did we pick these Google Maps scrapers?

We ran 18 Google Maps-related searches on the public Apify Store API on 2026-11-30 and saved every response. We kept the actors whose main function is extracting Google Maps data, sorted them into three use cases by the main output each listing names, then took the actor with the most total users in each use case.

The searches were `google maps`, `google maps scraper`, `google maps extractor`, `google places`, `google places api`, `google maps business`, `maps scraper`, `google maps reviews`, `google maps reviews scraper`, `google reviews`, `google maps email`, `google maps emails`, `google maps contacts`, `google maps leads`, `google maps lead generation`, `google maps photos`, `google business profile` and `local business scraper`, each sent to `https://api.apify.com/v2/store?search=...&limit=20`. The use cases are (a) places and business listings from searches or place URLs, such as name, category, rating, address, phone and website; (b) Google Maps reviews; and (c) emails and contact details for Google Maps businesses, read from their websites or added as leads.

An actor's main function counts as extracting Google Maps data when its listing title, or the first sentence of its description, names that job before any other, as in "Google Maps Scraper", "Google Maps Email Extractor" or "Google Places Scraper". An actor whose listing names more than one output counts under the one it names first, reading the title and then the first sentence of the description, and we applied the same test to our own actor. Google Maps Scraper's first sentence, for example, also names reviews and contact info with email, but it names Google Maps locations and businesses first, so it counts under (a).

One actor per use case leaves out popular alternatives: that day another places scraper listed 17,956 total users, two more reviews scrapers listed 2,977 and 2,548, and a database of Google Maps business leads with emails listed 3,422. The searches also returned Google Maps actors for other outputs, such as a photos scraper with 811 total users and a business posts scraper with 92; they get no pick. Actors that use another source, such as OpenStreetMap, Yelp or Yandex Maps, and general website contact scrapers are out of scope: see [Best Lead Scraping APIs on Apify in 2026, Compared]({{ "/best-lead-scraping-apis-apify-2026/" | relative_url }}) for other lead sources and [Best Email Finder APIs on Apify in 2026, Compared]({{ "/best-email-finder-apis-apify-2026/" | relative_url }}) for email finders that read websites.

## How do the four actors compare?

The table shows each actor's use case, what its listing says it returns, its listed price for the main billed event, its users and its rating, all as the public Apify API returned them on 2026-11-30, ordered by total users with ours last. Prices change, and the Pricing tab on each actor's Store page is authoritative.

| # | Actor | Use case | Returns, per its listing | Listed price: free plan; paid plans | Users: total / 30 days | Rating (reviews) |
|---|---|---|---|---|---|---|
| 1 | [Google Maps Scraper](https://apify.com/compass/crawler-google-places) | (a) Places and business listings | Places with addresses, phone numbers, websites, ratings and opening hours; reviews, images, company contacts and leads as add-ons | $4 per 1,000 places; $0.756-$3 | 720,325 / 48,307 | 4.7 (1,822) |
| 2 | [Google Maps Email Extractor](https://apify.com/lukaskrivka/google-maps-with-contact-details) | (c) Emails and contact details | Contact details from the websites of Google Maps places: email addresses, website, address, phone number and social media links; company contacts and leads as add-ons | $5 per 1,000 places; $0.79-$4 | 95,669 / 1,806 | 4.6 (221) |
| 3 | [Google Maps Reviews Scraper](https://apify.com/compass/google-maps-reviews-scraper) | (b) Reviews | Review text, published date, owner response, review URL and reviewer details, from place URLs | $0.60 per 1,000 reviews; $0.15-$0.45 | 73,645 / 9,897 | 4.9 (198) |
| 4 | [Google Places Scraper](https://apify.com/flash_scraper/google-maps-places) (ours) | (a) Places and business listings | Name, star rating, review count, category, address and hours summary; optional phone and website | $5 per 1,000 places; $2.50-$4.50 | 10 / 2 | 5.0 (1) |

All four charge per event. The three picks each list a run-start fee of $0.00005 per GB of run memory, and ours lists none. Google Maps Scraper lists nine add-on events and Google Maps Email Extractor six, such as filters, extra place details, company contacts, business leads and email verification, each billed on top of the place price; Google Maps Reviews Scraper lists no add-ons. Ours lists one: phone and website are included in the place price until 2026-12-25, then add $0.002 per place on the free plan. Our rating rests on one review.

## What does each actor do, according to its listing?

Each entry uses only the actor's own Store listing as the public Apify API returned it on 2026-11-30: its title, descriptions, README summary, pricing record and users. Our entry also draws on its README. Entries follow the table order, ours last.

### 1. Google Maps Scraper

[Google Maps Scraper](https://apify.com/compass/crawler-google-places): its listing says it extracts data from Google Maps locations and businesses, including reviews, reviewer details, images, contact info with full name, email and job title, opening hours and prices. Its README summary lists keyword and category searches, direct place URLs or IDs and map areas defined as polygons or a point with a radius, with optional company contact, social profile and email verification steps. On 2026-11-30 it listed 720,325 total users, and scraped places cost $4 per 1,000 on the free plan and $0.756 to $3 on paid plans; the company contacts add-on cost $2 per 1,000 places on the free plan.

### 2. Google Maps Email Extractor

[Google Maps Email Extractor](https://apify.com/lukaskrivka/google-maps-with-contact-details): its listing says it scrapes the websites of Google Maps places for contact details and returns email addresses, website, location, address, zip code, phone number and social media links. Its README summary says it finds places by URL, place ID, category, keyword, location or coordinates, and lists optional business lead enrichment with employee names, job titles and work emails, and optional email verification. On 2026-11-30 it listed 95,669 total users, and scraped places cost $5 per 1,000 on the free plan and $0.79 to $4 on paid plans. Its pricing record lists company contacts enrichment, which finds each place's web page and extracts contact information such as company email, as an add-on at $2.50 per 1,000 places on the free plan.

### 3. Google Maps Reviews Scraper

[Google Maps Reviews Scraper](https://apify.com/compass/google-maps-reviews-scraper): its listing says it extracts all reviews of Google Maps places from place URLs, with review text, published date, owner response, review URL and reviewer details. Its README summary adds translated text, star ratings, review images and per-service rating breakdowns, plus place details such as coordinates, categories and total review count. On 2026-11-30 it listed 73,645 total users, and scraped reviews cost $0.60 per 1,000 on the free plan and $0.15 to $0.45 on paid plans.

### 4. Google Places Scraper (ours)

[Google Places Scraper](https://apify.com/flash_scraper/google-maps-places) is ours. Its listing says it reads the public Google Maps website in a real browser, with no Google API key: search terms and cities go in, and name, star rating, review count, category, address, hours summary and optional phone and website come out. Its README adds that one search returns roughly 20-30 places, so volume comes from more terms and cities, up to 25 searches per run, that the address is the street line without city or ZIP, and that it reads no emails or review text. On 2026-11-30 it listed 10 total users, and places cost $5 per 1,000 on the free plan and $2.50 to $4.50 on paid plans, with phone and website included in the place price until 2026-12-25 and $0.002 per place on the free plan after that.

## Which one should you use?

Start from the output you need: places and business listings, reviews, or emails and contact details. Then compare prices on each Pricing tab and test a small run first. The pointers below match common needs to what each listing says; they are not a ranking.

- **Places and business listings:** [Google Maps Scraper](https://apify.com/compass/crawler-google-places), whose listing names keyword and category searches, place URLs and map areas, with add-ons for extra place details, contacts and images, or our [Google Places Scraper](https://apify.com/flash_scraper/google-maps-places) for search terms crossed with cities.
- **Reviews of places you already have:** [Google Maps Reviews Scraper](https://apify.com/compass/google-maps-reviews-scraper), which takes place URLs; Google Maps Scraper also lists scraped reviews as an add-on.
- **Emails and contact details:** [Google Maps Email Extractor](https://apify.com/lukaskrivka/google-maps-with-contact-details), whose README summary says it crawls place pages and linked business websites and returns email addresses, social media profiles and phone numbers. It and Google Maps Scraper both list company contacts and business leads as paid add-ons, and our Google Places Scraper returns phone and website but no emails.

Contact data use is subject to local law, such as the GDPR in the EU and CAN-SPAM in the US, so check the rules that apply to you.

## FAQ

### What is the most-used Google Maps scraper on Apify?

Among the actors in our 18 Store searches, Google Maps Scraper had the most total users on 2026-11-30: 720,325, with 48,307 in the last 30 days. It counts under places and business listings because its description names Google Maps locations and businesses before reviews and contact info.

### How do I scrape Google Maps reviews?

Google Maps Reviews Scraper, the most-used reviews actor in our searches with 73,645 total users on 2026-11-30, takes place URLs and returns review text, published date, owner response, review URL and reviewer details. Scraped reviews cost $0.60 per 1,000 on the free plan that day.

### Can I get emails from Google Maps listings?

Google Maps Email Extractor's listing says it scrapes the websites of Google Maps places for contact details and returns email addresses, phone numbers and social media links. It and Google Maps Scraper both list company contacts and business leads enrichment as paid add-ons. Our Google Places Scraper returns phone and website but no emails.

### How much do Google Maps scrapers on Apify cost?

On 2026-11-30 free-plan prices for the main billed event ran from $0.60 per 1,000 reviews (Google Maps Reviews Scraper) to $5 per 1,000 places (Google Maps Email Extractor and ours), and all four list lower prices on paid plans. Add-ons are billed separately, and each Store page's Pricing tab is authoritative.

### Why is your own actor listed if the rule does not pick it?

This blog covers our actors, so we compare ours on the same facts. On 2026-11-30 our Google Places Scraper listed 10 total users, below the 720,325 of Google Maps Scraper, the pick for the same use case, so it comes last and is marked as ours.
