---
layout: post
title: "Best Indeed Scrapers on Apify in 2026, Compared"
description: "Five Indeed jobs scrapers, the most-used in our Apify Store searches on 2026-12-13, with inputs, prices, start fees and monthly costs. One more is ours."
image: /assets/og/indeed-jobs-scrapers-apify-2026.jpg
date: 2026-12-13
tags: [indeed scraper, indeed jobs scraper, indeed job scraper, indeed api, indeed job postings, apify, comparison]
faq:
  - q: "What is the most-used Indeed scraper on Apify?"
    a: "Among the actors in our 25 Store searches that pass the main-job test, valig's Indeed Jobs Scraper had the most total users on 2026-12-13: 46,226, with 6,659 in the last 30 days."
  - q: "How much does a daily Indeed jobs feed cost on Apify?"
    a: "At free-plan prices listed on 2026-12-13, 30 daily runs of 100 jobs came to $0.33 for valig, $18.00 for misceres, $15.00 for borderline, $0.15 plus platform usage for kaix, $0.30 for curious_coder and $3.00 for ours, start fees included. Each Store page's Pricing tab is authoritative."
  - q: "Do these scrapers need my Indeed account or cookies?"
    a: "As their listings read on 2026-12-13, the valig, misceres, borderline, kaix and curious_coder titles, descriptions and README summaries mention neither a login nor cookies. Ours says no login."
  - q: "How much is the run-start fee?"
    a: "At default memory on the free plan on 2026-12-13, the \"Actor Start\" event came to $0.001 per run for valig, $0.00001 for kaix, $0.0001 for curious_coder and $0.00005 for ours. The misceres and borderline pricing records list no start event."
  - q: "Why is your own actor listed if the rule does not count it?"
    a: "This blog covers our actors, so we compare ours on the same facts. On 2026-12-13 it passed the main-job test with 3 total users, below the 5,772 of the fifth pick, so it would rank 41st; it comes last and is marked as ours."
---

**Disclosure:** we built and maintain one of the six actors compared here, [Indeed Jobs Scraper - Listings, Salary & Company](https://apify.com/flash_scraper/indeed-jobs-scraper). It is listed last, marked as ours and not counted among the five picks. Every count, rating and price was read from the public Apify API on 2026-12-13.

## How did we pick these Indeed scrapers?

We ran 25 searches on the public Apify Store API on 2026-12-13 and saved every response. We kept the actors whose main job is collecting Indeed job postings, then took the five from other publishers with the most total users across those searches, ordered by total users.

The searches were `indeed`, `indeed scraper`, `indeed jobs`, `indeed jobs scraper`, `indeed job scraper`, `indeed api`, `indeed job postings`, `indeed job search`, `scrape indeed`, `indeed salary`, `indeed job listings`, `indeed jobs api`, `indeed company jobs`, `indeed jobs data`, `indeed job details`, `indeed jobs crawler`, `indeed job extractor`, `indeed jobs export`, `indeed jobs no login`, `indeed jobs monitor`, `indeed job alerts`, `indeed job description`, `indeed hiring`, `indeed job` and `job scraper`, each sent to `https://api.apify.com/v2/store?search=...&limit=20`.

We test the main job as our earlier comparisons do: it counts when the listing title, or the first sentence of the description, names that job before any other. Here the job is collecting Indeed job postings. A listing that first names several job boards, Google Jobs or a general multi-board job scraper does not count, and neither do scrapers of Indeed company reviews, company profiles, salaries or resumes. The same tests apply to ours.

On 2026-12-13 the rule left out the sixth qualifying actor, with 3,998 total users; the fifth pick listed 5,772. Ours passes: its title starts with "Indeed Jobs Scraper" and its first sentence says it scrapes Indeed jobs. It did not appear in any of the 25 searches. With 3 total users it would rank 41st under the same rule, or 41st to 45th if four borderline listings counted differently. All five picks' titles start with "Indeed Jobs Scraper", "Indeed jobs scraper" or "Indeed Scraper", so names carry their Store username.

## How do the six actors compare?

The table shows each actor's input, pricing model, run-start fee, any pricing record that starts after 2026-12-13, users, runs in the last 30 days and rating, as the public Apify API returned them on 2026-12-13, ordered by total users with ours last. Each Store page's Pricing tab is authoritative.

| # | Actor | Input, per its listing | Pay per event: free plan; paid plans | Run-start fee: free plan; paid plans if different | Pricing record starting after 2026-12-13 | Users: total / 30 days | Runs, last 30 days | Rating (reviews) |
|---|---|---|---|---|---|---|---|---|
| 1 | [Indeed Jobs Scraper (valig)](https://apify.com/valig/indeed-jobs-scraper) | Search filters | $0.0001 per result; $0.00007-$0.00009 | $0.001 per GB, $0.0007-$0.0009 on paid plans; default 128 MB | None listed | 46,226 / 6,659 | 782,967 | 4.7 (18) |
| 2 | [Indeed Scraper (misceres)](https://apify.com/misceres/indeed-scraper) | A search by location; search result or company job page URLs per its README summary | $0.006 per job listing; $0.003-$0.005 | None listed; default 4,096 MB | None listed | 33,809 / 1,737 | 124,295 | 3.0 (66) |
| 3 | [Indeed jobs scraper (borderline)](https://apify.com/borderline/indeed-scraper) | Start URLs or search queries with filters | $0.005 per job, all plans | None listed; default 512 MB | None listed | 30,433 / 1,514 | 52,224 | 4.6 (37) |
| 4 | [Indeed Jobs Scraper - Most Comprehensive (kaix)](https://apify.com/kaix/indeed-scraper) | Keyword and location, or a job key | $0.00005 per job; $0.00004-$0.00005; plus platform usage | $0.00001 per GB; default 512 MB | None listed | 10,046 / 1,448 | 5,667,106 | 4.3 (6) |
| 5 | [Indeed jobs scraper (curious_coder)](https://apify.com/curious_coder/indeed-scraper) | A search results page; country site, keyword and location per its README summary | $0.0001 per result, all plans | $0.0001 per GB; default 512 MB | None listed | 5,772 / 524 | 477,544 | 4.8 (49) |
| 6 | [Indeed Jobs Scraper - Listings, Salary & Company](https://apify.com/flash_scraper/indeed-jobs-scraper) (ours) | Title and location, or Indeed search URLs | $0.001 per result, all plans | $0.00005 per GB; default 1,024 MB | None listed | 3 / 0 | 2 | 5.0 (1) |

All six charge per event. Four list an "Actor Start" event charged per GB of run memory, at least once per run; the misceres and borderline records list only a per-job event. Only kaix's current record marks platform usage as paid by the user, so its users pay the run's compute on top of the event prices. curious_coder's description still mentions a fixed monthly rental price, while its current pricing record, started 2026-09-19, is pay per event.

## What does an Indeed jobs feed cost per run and per month?

We applied two formulas to each actor's free-plan prices as listed on 2026-12-13: (1) one run that returns 1,000 jobs = start fee once + 1,000 x price per job; (2) a month of daily runs that return 100 jobs each = 30 x start fee + 3,000 x price per job. Start fees use the default memory.

| Actor | Start fee per run | Price per job | (1) One run, 1,000 jobs | (2) 30 daily runs of 100 jobs |
|---|---|---|---|---|
| valig | $0.001 | $0.0001 | $0.10 | $0.33 |
| misceres | None listed | $0.006 | $6.00 | $18.00 |
| borderline | None listed | $0.005 | $5.00 | $15.00 |
| kaix | $0.00001 | $0.00005 | $0.05 plus platform usage | $0.15 plus platform usage |
| curious_coder | $0.0001 | $0.0001 | $0.10 | $0.30 |
| Indeed Jobs Scraper (ours) | $0.00005 | $0.001 | $1.00 | $3.00 |

Totals are rounded to the cent. Every listing bills one dataset row per job: a "result" (valig, curious_coder, ours), a "Job listing" returned (misceres), a "job" in the default dataset (borderline) or a "jobs" event for each result in the default dataset (kaix). kaix's totals leave out platform usage, which depends on the run. Per-GB start fees scale with run memory: Apify's pay-per-event docs count one event up to and including 1 GB, then one per extra GB.

## What does each actor return, according to its listing?

Each entry uses only the actor's own Store listing as the public Apify API returned it on 2026-12-13: its title, description, README summary, pricing record and stats. Our entry also draws on its README. None of the five other listings mentions a login or cookies in its title, description or README summary.

### 1. Indeed Jobs Scraper (valig)

[Indeed Jobs Scraper (valig)](https://apify.com/valig/indeed-jobs-scraper): its listing says it scrapes job listings, salaries and company details from Indeed with customizable search filters. Its README summary lists posting dates, seniority, employer details such as ratings, industry and revenue, latitude and longitude, salary ranges with unit and currency, skills, benefits and job types.

### 2. Indeed Scraper (misceres)

[Indeed Scraper (misceres)](https://apify.com/misceres/indeed-scraper): its listing says it scrapes jobs posted on Indeed, including saved and sponsored jobs, with a search based on location. Its README summary says it crawls search results or company job pages and lists full descriptions in text and HTML, salaries, posting times, employment types and company ratings and reviews.

### 3. Indeed jobs scraper (borderline)

[Indeed jobs scraper (borderline)](https://apify.com/borderline/indeed-scraper): its listing describes a pay-per-result Indeed job scraper that returns job listings with company details and advanced filters. Its README summary names start URLs or search queries, duplicate elimination, apply links, salary ranges, benefits, employer size and revenue, and contact emails when present.

### 4. Indeed Jobs Scraper - Most Comprehensive (kaix)

[Indeed Jobs Scraper - Most Comprehensive (kaix)](https://apify.com/kaix/indeed-scraper): its listing says it returns all result pages, not just the first, with 60+ fields per job, pre-parsed salary, company profiles, GPS coordinates and hiring signals. Its README summary adds search by keyword and location or by job key, three data-depth modes and a lookup that shows whether known jobs are still open.

### 5. Indeed jobs scraper (curious_coder)

[Indeed jobs scraper (curious_coder)](https://apify.com/curious_coder/indeed-scraper): its listing says it extracts job postings and hiring company details from any Indeed search results page. Its README summary names country sites, keyword and location queries with radius and recency filters, salary ranges, employer profiles, repost, urgent and high-volume flags, coordinates and apply URLs.

### 6. Indeed Jobs Scraper - Listings, Salary & Company (ours)

[Indeed Jobs Scraper - Listings, Salary & Company](https://apify.com/flash_scraper/indeed-jobs-scraper) is ours. Its listing says it takes a title and location or an Indeed search URL and returns company, location, salary as Indeed publishes it, job type, a remote flag, posting date, job and apply links and employer rating, reviews and size, with filters run before billing and no login. Its README lists 17 Indeed country sites and says salaries have so far come back on US searches only.

## Which one fits an Indeed jobs feed?

Start from how you search, then compare the start fee, price per job and any platform usage on each Pricing tab, and test a small run first. The pointers below match common needs to what each listing says; they are not a ranking.

- **An Indeed search URL you already have:** misceres (per its README summary), borderline, curious_coder or ours.
- **Keyword and location without a URL:** kaix, curious_coder (per its README summary), borderline (search queries) or ours.
- **Every job of one company:** misceres (company job pages, per its README summary).
- **Company details on each row:** valig, misceres (ratings and reviews), borderline, kaix, curious_coder or ours.
- **Checking whether known jobs are still open:** kaix (job-key lookup).
- **Several job boards in one run:** our [Job Board Scraper](https://apify.com/flash_scraper/multi-jobboard-scraper), or see [Best Job Scraping APIs on Apify in 2026, Compared]({{ "/best-job-scraping-apis-apify-2026/" | relative_url }}) and [LinkedIn, Indeed and Glassdoor Jobs in One CSV or API]({{ "/linkedin-indeed-glassdoor-jobs-one-csv/" | relative_url }}).

Before you collect or republish Indeed job postings, review Indeed's terms and the law that applies to you. If you use contact details from postings for outreach, follow the consent and opt-out rules that apply to you, such as the GDPR in the EU and CAN-SPAM in the US.

## FAQ

### What is the most-used Indeed scraper on Apify?

Among the actors in our 25 Store searches that pass the main-job test, valig's Indeed Jobs Scraper had the most total users on 2026-12-13: 46,226, with 6,659 in the last 30 days.

### How much does a daily Indeed jobs feed cost on Apify?

At free-plan prices listed on 2026-12-13, 30 daily runs of 100 jobs came to $0.33 for valig, $18.00 for misceres, $15.00 for borderline, $0.15 plus platform usage for kaix, $0.30 for curious_coder and $3.00 for ours, start fees included. Each Store page's Pricing tab is authoritative.

### Do these scrapers need my Indeed account or cookies?

As their listings read on 2026-12-13, the valig, misceres, borderline, kaix and curious_coder titles, descriptions and README summaries mention neither a login nor cookies. Ours says no login.

### How much is the run-start fee?

At default memory on the free plan on 2026-12-13, the "Actor Start" event came to $0.001 per run for valig, $0.00001 for kaix, $0.0001 for curious_coder and $0.00005 for ours. The misceres and borderline pricing records list no start event.

### Why is your own actor listed if the rule does not count it?

This blog covers our actors, so we compare ours on the same facts. On 2026-12-13 it passed the main-job test with 3 total users, below the 5,772 of the fifth pick, so it would rank 41st; it comes last and is marked as ours.
