---
layout: post
title: "Best Glassdoor Scrapers on Apify in 2026, Compared"
description: "Five Glassdoor scrapers, the most-used per use case in our Apify Store searches on 2026-12-13: jobs, reviews, companies, interviews, pay. One more is ours."
image: /assets/og/best-glassdoor-scrapers-apify-2026.jpg
date: 2026-12-13
tags: [glassdoor scraper, glassdoor jobs scraper, glassdoor reviews scraper, glassdoor salaries, glassdoor interviews, glassdoor company data, apify, comparison]
faq:
  - q: "What is the most-used Glassdoor scraper on Apify?"
    a: "Among the actors in our 22 Store searches that pass the main-job test, valig's Glassdoor Jobs Scraper had the most total users on 2026-12-13: 13,688, with 1,217 in the last 30 days."
  - q: "Which Glassdoor scraper returns company reviews?"
    a: "The most-used reviews-first actor in our searches on 2026-12-13 was memo23's Glassdoor Scraper, with 2,691 total users. Its listing says it has no 200-review cap and returns reviews with sub-ratings, pros and cons and employer replies, plus jobs, salaries and interviews."
  - q: "How much does a Glassdoor scraper cost on Apify?"
    a: "At free-plan prices listed on 2026-12-13, one run that returns 1,000 rows came to $0.40 for valig, $4.76 for memo23, $20.08 for burbn, $3.00 for scrapifier, $9.20 to $18.20 for getdataforme and $5.00 for ours, start fees included. Each Store page's Pricing tab is authoritative."
  - q: "Do these scrapers need my Glassdoor login?"
    a: "As their listings read on 2026-12-13, memo23 says no login and scrapifier says no login and no proxy are needed; the valig, burbn and getdataforme titles, descriptions and README summaries mention neither. Ours says no login."
  - q: "Why is your own actor listed if the rule does not count it?"
    a: "This blog covers our actors, so we compare ours on the same facts. Its title names LinkedIn Jobs before Glassdoor Jobs, so it fails the main-job test; on 2026-12-13 it listed 234 total users. It comes last and is marked as ours."
---

**Disclosure:** we built and maintain one of the six actors compared here, [Job Scraper API: LinkedIn Jobs, Indeed Jobs, Glassdoor Jobs](https://apify.com/flash_scraper/multi-jobboard-scraper). It collects Glassdoor jobs together with other job boards, so it fails the selection rule below; it is listed last, marked as ours and not counted among the five picks. Every count, rating and price was read from the public Apify API on 2026-12-13.

## How did we pick these Glassdoor scrapers?

We ran 22 searches on the public Apify Store API on 2026-12-13 and saved every response. We kept the actors whose main job is collecting Glassdoor data, sorted them into five Glassdoor use cases by what each listing names first, and took the actor with the most total users in each use case.

The searches were `glassdoor`, `glassdoor scraper`, `glassdoor jobs`, `glassdoor jobs scraper`, `glassdoor job scraper`, `glassdoor reviews`, `glassdoor reviews scraper`, `glassdoor salaries`, `glassdoor salary`, `glassdoor interviews`, `glassdoor interview questions`, `glassdoor company`, `glassdoor company search`, `glassdoor api`, `scrape glassdoor`, `glassdoor employer reviews`, `glassdoor company reviews`, `glassdoor job listings`, `glassdoor jobs api`, `glassdoor ratings`, `glassdoor company data` and `glassdoor benefits`, each sent to `https://api.apify.com/v2/store?search=...&limit=20`.

We test the main job as our earlier comparisons do: it counts when the listing title, or the first sentence of the description, names that job before any other. Here the job is collecting Glassdoor data, so a listing that first names several job boards or a general multi-board job scraper does not count. The use case is the first Glassdoor data type the title names, or the description's first sentence if the title names none: job postings, company reviews, company search and profiles, interview reports, or salaries. The same tests apply to ours.

One actor per use case leaves out popular alternatives: two more jobs-first actors listed 4,033 and 3,443 total users that day, and a second reviews-first actor listed 1,140. Several picks list more than one data type; each sits under the type its title names first.

## How do the six actors compare?

The table shows each actor's use case, what its listing says it returns, its price for the main billed event, its run-start fee, its users, its runs in the last 30 days and its rating, as the public Apify API returned them on 2026-12-13, ordered by total users with ours last. Each Store page's Pricing tab is authoritative.

| # | Actor | Glassdoor use case | Returns, per its listing | Price per result: free plan; paid plans | Run-start fee: free plan; paid plans if different | Users: total / 30 days | Runs, last 30 days | Rating (reviews) |
|---|---|---|---|---|---|---|---|---|
| 1 | [Glassdoor Jobs Scraper (valig)](https://apify.com/valig/glassdoor-jobs-scraper) | Job postings | Jobs filtered by role, location, date, rating and Easy Apply, with employer, rating, pay and full description | $0.0004; $0.00028-$0.00036 | $0.001 per GB, $0.0007-$0.0009 on paid plans; default 1,024 MB | 13,688 / 1,217 | 52,972 | 4.3 (2) |
| 2 | [Glassdoor Scraper — Glassdoor Reviews, Jobs & Contacts (No Cap)](https://apify.com/memo23/glassdoor-scraper-ppr) | Company reviews | Reviews with sub-ratings, pros and cons and employer replies, plus jobs, salaries and interviews | $0.00475; $0.004275-$0.00475 | $0.005 per GB; default 128 MB | 2,691 / 276 | 6,900 | 4.6 (11) |
| 3 | [Glassdoor Company Search (burbn)](https://apify.com/burbn/glassdoor-company-search) | Company search and profiles | Companies by keyword, with ratings, CEO info, revenue, industry and office locations | $0.02; $0.005 | $0.02 per GB, $0.005 on paid plans; default 4,096 MB | 564 / 71 | 5,556 | 5.0 (1) |
| 4 | [Glassdoor Interviews Scraper API (scrapifier)](https://apify.com/scrapifier/glassdoor-interviews-scraper) | Interview reports | Interview experiences by company name or URL, with difficulty, outcome, process and questions | $0.003; $0.00204-$0.00264 | None listed; default 1,024 MB | 179 / 39 | 921 | 5.0 (1) |
| 5 | [Glassdoor Salaries Scraper (getdataforme)](https://apify.com/getdataforme/glassdoor-salaries-scraper) | Salaries | Salary insights by job title and country: average base pay, percentiles and employer ratings | $0.009; same, plus a "Job" event at $0.009, $0.00765-$0.00855 on paid plans | $0.05 per GB; default 4,096 MB | 108 / 4 | 78 | 1.1 (5) |
| 6 | [Job Scraper API: LinkedIn Jobs, Indeed Jobs, Glassdoor Jobs](https://apify.com/flash_scraper/multi-jobboard-scraper) (ours) | Job postings, with other boards | LinkedIn, Indeed and Glassdoor jobs in one run, one deduplicated row per job | $0.005; $0.004-$0.005 | $0.00005 per GB; default 512 MB | 234 / 45 | 2,377 | 5.0 (7) |

None of the six lists a pricing record that starts after 2026-12-13. All six charge per event, and all but scrapifier's list an "Actor Start" event charged once per run, one event per GB of run memory with a minimum of one. Listed extras on memo23's actor: $0.001 per record enriched with contact details, $0.02 per company for a review-insights summary and $0.05 per employer for an AI pain-point analysis, the last one only on paid plans. getdataforme's current pricing record lists both a "result" event, a single result in the default dataset, and a "Job" event, one job posting saved to the dataset, each at $0.009 on the free plan; its Pricing tab says how they apply. Three of the five picks' ratings rest on one or two reviews.

## What does a Glassdoor run cost?

We applied two formulas to each actor's free-plan prices as listed on 2026-12-13: (1) one run that returns 100 rows = start fee + 100 x price per result; (2) one run that returns 1,000 rows = start fee + 1,000 x price per result. Start fees use the default memory.

| Actor | Start fee per run | Price per result | (1) One run, 100 rows | (2) One run, 1,000 rows |
|---|---|---|---|---|
| valig | $0.001 | $0.0004 | $0.04 | $0.40 |
| memo23 | $0.005 | $0.00475 | $0.48 | $4.76 |
| burbn | 4 x $0.02 | $0.02 | $2.08 | $20.08 |
| scrapifier | None listed | $0.003 | $0.30 | $3.00 |
| getdataforme | 4 x $0.05 | $0.009; $0.018 if the "Job" event is also charged on each row | $1.10 to $2.00 | $9.20 to $18.20 |
| Job Scraper API (ours) | $0.00005 | $0.005 | $0.50 | $5.00 |

A row is a job, review, company, interview report or salary record, depending on the actor. Totals are rounded to the cent, halves up. They leave out memo23's optional enrichment and analysis events. On paid plans burbn's result price is $0.005, a quarter of its free-plan price.

## What does each actor return, according to its listing?

Each entry uses only the actor's own Store listing as the public Apify API returned it on 2026-12-13: its title, description, README summary, pricing record and stats. Our entry also draws on its README. Each entry says what its listing states about needing a Glassdoor login.

### 1. Glassdoor Jobs Scraper (valig)

[Glassdoor Jobs Scraper (valig)](https://apify.com/valig/glassdoor-jobs-scraper): its listing says it scrapes Glassdoor jobs with filters for role, location, date, rating and Easy Apply. Its README summary adds search by job title, skill or company, filters for search radius, company size and remote status, sorting by relevance or date, extra search URL parameters, and records with employer name, profile link and logo, company rating, pay details when present and full job descriptions. It does not mention a login.

### 2. Glassdoor Scraper — Glassdoor Reviews, Jobs & Contacts (memo23)

[Glassdoor Scraper — Glassdoor Reviews, Jobs & Contacts (No Cap)](https://apify.com/memo23/glassdoor-scraper-ppr): its listing describes a Glassdoor scraper with no 200-review cap that returns full reviews with sub-ratings, pros and cons and employer replies, plus jobs, salaries and interviews, and can add company contacts such as email, recruiter email, phone and careers page to job and company rows. Its README summary also lists benefits, company overviews, community conversations and company-directory search, and monitoring that returns only new items since a previous run. Its SEO description says no login.

### 3. Glassdoor Company Search (burbn)

[Glassdoor Company Search (burbn)](https://apify.com/burbn/glassdoor-company-search): its listing says it extracts company data from Glassdoor by keyword, with ratings, CEO info, revenue, industry and office locations, from 20+ domains. Its README summary lists company size, founding year, website, category ratings, counts of reviews, salary reports and active job listings, and competitor lists. It does not mention a login.

### 4. Glassdoor Interviews Scraper API (scrapifier)

[Glassdoor Interviews Scraper API - Questions, Process & Pay](https://apify.com/scrapifier/glassdoor-interviews-scraper): its listing says it scrapes Glassdoor interview experiences by company name or URL, with the job title, difficulty, outcome, how the interview was obtained, the full process description, the questions asked, negotiation notes and dates, and needs no login and no proxy. Its README summary adds country domains, employer responses and CSV-friendly flat output.

### 5. Glassdoor Salaries Scraper (getdataforme)

[Glassdoor Salaries Scraper (getdataforme)](https://apify.com/getdataforme/glassdoor-salaries-scraper): its listing says it scrapes salary insights by job title and country from Glassdoor, with average base pay, percentiles, employer ratings and logos. Its README summary describes per-employer salary records with the P10 to P90 distribution, counts of reported jobs, currency and pay period. It does not mention a login. On 2026-12-13 its rating was 1.1 from 5 reviews.

### 6. Job Scraper API: LinkedIn Jobs, Indeed Jobs, Glassdoor Jobs (ours)

[Job Scraper API: LinkedIn Jobs, Indeed Jobs, Glassdoor Jobs](https://apify.com/flash_scraper/multi-jobboard-scraper) is ours. Its listing says it returns LinkedIn, Indeed and Glassdoor jobs in one run, plus Greenhouse, Lever, Ashby and Workday company job boards, as one deduplicated row per job, with only-new job alerts and no login. Its README says a pasted Glassdoor search URL is accepted, Glassdoor rows add `easy_apply`, `occupation` and `salary_is_estimate`, and Glassdoor blocks some runs entirely with 403 errors, in which case no Glassdoor row is billed. Its title names LinkedIn Jobs first, so it fails the main-job test, and it collects job postings only: no Glassdoor reviews, salaries, interviews or company search.

An open-source (MIT) Python client and command-line tool for it, with examples, is on GitHub: [ZAKRIAZ/linkedin-indeed-glassdoor-jobs-api](https://github.com/ZAKRIAZ/linkedin-indeed-glassdoor-jobs-api).

## Which one fits your Glassdoor data?

Start from the data type you need, then compare the start fee, price per result and any extra events on each Pricing tab, and test a small run first. The pointers below match common needs to what each listing says; they are not a ranking.

- **Glassdoor job postings by role and location:** valig, whose listing names rating and Easy Apply filters; memo23 also lists job searches with filters.
- **Company reviews, including long review histories:** memo23, whose listing names no 200-review cap.
- **Companies by keyword, with ratings and company facts:** burbn.
- **Interview questions and processes:** scrapifier; memo23 also lists interviews.
- **Salary data by job title:** getdataforme, by job title and country; memo23 also lists salary bands and percentiles.
- **Only new items on a schedule:** memo23 (only new items since a previous run) or ours (only-new job alerts).
- **Glassdoor jobs together with LinkedIn and Indeed:** ours, or see [Best Job Scraping APIs on Apify in 2026, Compared]({{ "/best-job-scraping-apis-apify-2026/" | relative_url }}) and [LinkedIn, Indeed and Glassdoor Jobs in One CSV or API]({{ "/linkedin-indeed-glassdoor-jobs-one-csv/" | relative_url }}).

Before you collect or republish Glassdoor data, review Glassdoor's terms and the law that applies to you. Reviews and interview reports are written by people, so check the data protection rules, such as the GDPR in the EU, before you store or share them.

## FAQ

### What is the most-used Glassdoor scraper on Apify?

Among the actors in our 22 Store searches that pass the main-job test, valig's Glassdoor Jobs Scraper had the most total users on 2026-12-13: 13,688, with 1,217 in the last 30 days.

### Which Glassdoor scraper returns company reviews?

The most-used reviews-first actor in our searches on 2026-12-13 was memo23's Glassdoor Scraper, with 2,691 total users. Its listing says it has no 200-review cap and returns reviews with sub-ratings, pros and cons and employer replies, plus jobs, salaries and interviews.

### How much does a Glassdoor scraper cost on Apify?

At free-plan prices listed on 2026-12-13, one run that returns 1,000 rows came to $0.40 for valig, $4.76 for memo23, $20.08 for burbn, $3.00 for scrapifier, $9.20 to $18.20 for getdataforme and $5.00 for ours, start fees included. Each Store page's Pricing tab is authoritative.

### Do these scrapers need my Glassdoor login?

As their listings read on 2026-12-13, memo23 says no login and scrapifier says no login and no proxy are needed; the valig, burbn and getdataforme titles, descriptions and README summaries mention neither. Ours says no login.

### Why is your own actor listed if the rule does not count it?

This blog covers our actors, so we compare ours on the same facts. Its title names LinkedIn Jobs before Glassdoor Jobs, so it fails the main-job test; on 2026-12-13 it listed 234 total users. It comes last and is marked as ours.
