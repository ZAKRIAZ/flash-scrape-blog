---
layout: post
title: "Best Remote Job Scrapers on Apify in 2026, Compared"
description: "Five remote job scrapers, the most-used in our Apify Store searches on 2026-12-01, with boards, prices, start fees and monthly costs. One more is ours."
image: /assets/og/best-remote-job-scrapers-apify-2026.jpg
date: 2026-12-01
last_modified_at: 2026-12-08
tags: [remote jobs scraper, remote job board scraper, remote jobs api, remote job aggregator, remoteok, we work remotely, himalayas, apify, comparison]
faq:
  - q: "What is the most-used remote job scraper on Apify?"
    a: "Among the actors in our 26 Store searches that pass the main-job test, inlifeprojects' Himalayas Remote Jobs Scraper had the most total users on 2026-12-01: 1,241, with 195 in the last 30 days."
  - q: "How much does a daily remote jobs feed cost on Apify?"
    a: "At free-plan prices listed on 2026-12-01, 30 daily runs of 100 jobs came to $3.01 plus usage for each inlifeprojects actor, $13.50 to $22.50 for benthepythondev, $5.97 for memo23, $15.12 for hirebase and $9.00 for ours, start fees included. Each Store page's Pricing tab is authoritative."
  - q: "Which remote job scrapers have a price change scheduled?"
    a: "On 2026-12-01, of the six actors here, only memo23 listed a pricing record starting later: from 2026-12-14 its start fee is $0.005 per GB of run memory instead of $0.0001, with job and email prices unchanged."
  - q: "Can I republish the jobs on my own job board?"
    a: "Check each board's terms first. Our README, quoting their API terms as read on 2026-08-29, says Remote OK, Remotive, Jobicy and Himalayas each ask for credit and a link to the original posting, and Remotive and Himalayas also ask that listings not be resubmitted to third parties such as Jooble, Google Jobs or LinkedIn Jobs."
  - q: "Why is your own actor listed if the rule does not count it?"
    a: "This blog covers our actors, so we compare ours on the same facts. On 2026-12-01 it passed the main-job test with 151 total users, below the 613 of the fifth pick, so it comes last and is marked as ours."
---

**Disclosure:** we built and maintain one of the six actors compared here, [Remote Jobs Scraper](https://apify.com/flash_scraper/remote-job-aggregator). It is listed last, marked as ours and not counted among the five picks. The five are described only with what their own Apify Store listings say, and every count, rating and price was read from the public Apify API on 2026-12-01.

## How did we pick these remote job scrapers?

We ran 26 remote job searches on the public Apify Store API on 2026-12-01 and saved every response. We kept the actors whose main job is collecting remote job postings, then took the five from other publishers with the most total users across those searches, ordered by total users.

The searches were `remote jobs`, `remote job scraper`, `remote jobs scraper`, `remote job board`, `remote jobs api`, `remote job aggregator`, `remoteok`, `remote ok`, `weworkremotely`, `we work remotely`, `remotive`, `himalayas`, `working nomads`, `remote work`, `work from home jobs`, `remote developer jobs`, `digital nomad jobs`, `remote job alerts`, `jobicy`, `remote rocketship`, `remote.co`, `flexjobs`, `jobspresso`, `dynamite jobs`, `jobgether` and `remote job listings`, each sent to `https://api.apify.com/v2/store?search=...&limit=20`.

We test the main job as our [YouTube email scraper comparison]({{ "/best-youtube-email-scrapers-apify-2026/" | relative_url }}) does: it counts when the listing title, or the first sentence of the description, names that job before any other, as in "Himalayas Remote Jobs Scraper". The job here is collecting remote job postings, from remote jobs in general or a remote-only board such as RemoteOK, We Work Remotely, Remotive, Himalayas or Working Nomads. A listing that names LinkedIn, Indeed, Glassdoor or another general or multi-board job source first does not count, even with a remote filter, and neither does a freelance marketplace such as Upwork. The same tests apply to ours.

On 2026-12-01 the rule left out the sixth and seventh qualifying actors, with 356 and 320 total users; the fifth pick listed 613. Ours passes: its title is "Remote Jobs Scraper" and its first sentence names a "Remote job board scraper". With 151 total users it would rank 12th under the same rule (13th if a 173-user OnlineJobs.ph scraper counted). Three titles begin with "Remote Jobs Scraper", so each pick's name carries its publisher's Store username.

## How do the six actors compare?

The table shows each actor's sources, pricing model, run-start fee, any pricing record that starts after 2026-12-01, users, runs in the last 30 days and rating, as the public Apify API returned them on 2026-12-01, ordered by total users with ours last. Each Store page's Pricing tab is authoritative.

| # | Actor | Sources, per its listing | Pricing model: free plan; paid plans | Run-start fee, free plan | Pricing record starting after 2026-12-01 | Users: total / 30 days | Runs, last 30 days | Rating (reviews) |
|---|---|---|---|---|---|---|---|---|
| 1 | [Himalayas Remote Jobs Scraper (inlifeprojects)](https://apify.com/inlifeprojects/himalayas-jobs-scraper) | Himalayas.app public API | Pay per event: $0.001 per result; same; + usage | $0.00005 per GB; default 4,096 MB | None listed | 1,241 / 195 | 1,356 | No reviews |
| 2 | [Remote Jobs Scraper (benthepythondev)](https://apify.com/benthepythondev/remote-jobs-aggregator) | Arbeitnow, Jobicy, Himalayas, RemoteOK, Remotive, Working Nomads, We Work Remotely | Pay per event: $0.0045 per result; $0.0036-$0.00405 | $0.00005 per GB; default 512 MB | None listed | 1,209 / 172 | 782 | 5.0 (1) |
| 3 | [Remote Jobs Aggregator (memo23)](https://apify.com/memo23/remote-jobs-aggregator) | RemoteOK, WeWorkRemotely, Remotive, Himalayas, Jobicy, Arbeitnow, Relomote | Pay per event: $0.00199 per job row; $0.00169-$0.00189 | $0.0001 per GB; default 512 MB | From 2026-12-14: start fee $0.005 per GB; job and email prices unchanged | 889 / 239 | 2,126 | 5.0 (2) |
| 4 | [RemoteOK Remote Jobs Scraper (inlifeprojects)](https://apify.com/inlifeprojects/remoteok-jobs-scraper) | RemoteOK.com official public JSON API | Pay per event: $0.001 per result; same; + usage | $0.00005 per GB; default 4,096 MB | None listed | 772 / 39 | 99 | No reviews |
| 5 | [Remote Jobs Scraper (hirebase)](https://apify.com/hirebase/remote-jobs) | Company career pages on 20+ ATS platforms | Pay per event: $0.005 per result; same | $0.001 per GB; default 4,096 MB | None listed | 613 / 193 | 1,419 | No reviews |
| 6 | [Remote Jobs Scraper](https://apify.com/flash_scraper/remote-job-aggregator) (ours) | RemoteOK, We Work Remotely, Working Nomads, DevITjobs US and UK, Remotive, Jobicy, Himalayas, Hacker News; opt-in Arbeitnow | Pay per event: $0.003 per job; $0.0021-$0.0027 | $0.00005 per GB; default 512 MB | None listed | 151 / 25 | 128 | No reviews |

All six list an "Actor Start" event charged per GB of run memory, at least once per run. Both inlifeprojects actors pass platform usage costs on to users, who pay usage on top ("+ usage"). Listed extras: benthepythondev $0.003 per job result with a salary field, an event its record called optional enrichment, and memo23 $0.001 per employer email found, opt-in.

## What does a remote jobs feed cost per run and per month?

We applied two formulas to each actor's free-plan prices as listed on 2026-12-01: (1) one run that returns 1,000 jobs = start fee once + 1,000 x price per job; (2) a month of daily runs that return 100 jobs each = 30 x start fee + 3,000 x price per job. Start fees use the default memory.

| Actor | Start fee per run | Price per job | (1) One run, 1,000 jobs | (2) 30 daily runs of 100 jobs |
|---|---|---|---|---|
| inlifeprojects (Himalayas) | 4 x $0.00005 | $0.001 | $1.00 + usage | $3.01 + usage |
| benthepythondev | $0.00005 | $0.0045; $0.0075 with a salary event | $4.50 to $7.50 | $13.50 to $22.50 |
| memo23 | $0.0001 | $0.00199 | $1.99 | $5.97 |
| inlifeprojects (RemoteOK) | 4 x $0.00005 | $0.001 | $1.00 + usage | $3.01 + usage |
| hirebase | 4 x $0.001 | $0.005 | $5.00 | $15.12 |
| Remote Jobs Scraper (ours) | $0.00005 | $0.003 | $3.00 | $9.00 |

Totals are rounded to the cent; usage cannot be computed from a listing. Every listing bills one dataset row per job: a "result" for inlifeprojects, benthepythondev and hirebase, a job row deduplicated across boards for memo23 and a delivered, deduplicated job for ours. benthepythondev also charges "Salary extracted" on each job result with a salary field, so its range runs from no job to every job carrying both events; memo23's opt-in emails are excluded. Per-GB start fees scale with run memory: Apify's pay-per-event docs count one event up to and including 1 GB, then one per extra GB. memo23's record starting 2026-12-14 would make its figures $2.00 and $6.12.

## What does each actor return, according to its listing?

Each entry uses only the actor's own Store listing as the public Apify API returned it on 2026-12-01: its title, description, README summary, pricing record and stats. Our entry also draws on its README. Entries follow the table order, ours last.

### 1. Himalayas Remote Jobs Scraper (inlifeprojects)

[Himalayas Remote Jobs Scraper (inlifeprojects)](https://apify.com/inlifeprojects/himalayas-jobs-scraper): its listing says it scrapes remote job listings from the Himalayas.app public API, filtered by keyword, seniority, employment type, country and worldwide availability. Its README summary lists title, full HTML description, application URL, job type, location, experience level, salary range and currency, company details, skill tags, and posting and expiration times.

### 2. Remote Jobs Scraper (benthepythondev)

[Remote Jobs Scraper (benthepythondev)](https://apify.com/benthepythondev/remote-jobs-aggregator): its listing says it collects remote jobs from seven boards, each tagged worldwide, region-restricted or hybrid with the employer's sentence as proof, with duplicates removed, an only-new mode and an eligibleFrom country filter, in English only. Its README summary adds visa-sponsorship statements and salaries converted to annual USD where usable. Its pricing record current on 2026-12-01 started on 2026-11-30.

### 3. Remote Jobs Aggregator (memo23)

[Remote Jobs Aggregator (memo23)](https://apify.com/memo23/remote-jobs-aggregator): its listing says one run returns 2,000 to 3,000 unique live remote jobs from seven boards, deduplicated into one dataset with salary, geo eligibility, opt-in employer emails and relocation or visa jobs. Its README summary adds full descriptions, company data and change tracking for new, updated and reappeared jobs.

### 4. RemoteOK Remote Jobs Scraper (inlifeprojects)

[RemoteOK Remote Jobs Scraper (inlifeprojects)](https://apify.com/inlifeprojects/remoteok-jobs-scraper): its listing says it reads RemoteOK's official public JSON API, filtered by skill tags, minimum salary and keywords, and returns salary, company info, tags and direct apply links. Its README summary says typical runs return the most recent ~100 listings per tag and that results can go to a webhook.

### 5. Remote Jobs Scraper (hirebase)

[Remote Jobs Scraper (hirebase)](https://apify.com/hirebase/remote-jobs): its listing says it scrapes 230,000+ live remote job listings from company career pages across 20+ ATS platforms, filtered by keyword, title, category, salary, experience and visa sponsorship. Its README summary names 80+ ATS platforms, among them Greenhouse, Workday, Lever and Ashby, and lists salary ranges, skills, seniority, visa status and benefits.

### 6. Remote Jobs Scraper (ours)

[Remote Jobs Scraper](https://apify.com/flash_scraper/remote-job-aggregator) is ours. Its listing names the boards in the table, merged into one feed deduplicated by URL and by title and company, with annualized salaries where published and visa and relocation flags. Its README says `onlyNewJobs` on a schedule delivers only postings not in its 90-day memory, and `webhookUrl` posts a digest to any webhook.

An open-source (MIT) Python client and command-line tool for Remote Jobs Scraper, with examples, is on GitHub: [ZAKRIAZ/remote-jobs-api](https://github.com/ZAKRIAZ/remote-jobs-api).

## Which one fits a daily remote jobs feed?

Start from the boards you need, then compare the start fee, the price per job and any extra events on each Pricing tab, and test a small run first. The pointers below match common needs to what each listing says; they are not a ranking.

- **One board:** the inlifeprojects pair, for Himalayas or RemoteOK.
- **Several remote boards, deduplicated:** benthepythondev or memo23 (seven boards each), or ours.
- **Jobs from employer career pages:** hirebase.
- **Only new jobs on a schedule:** benthepythondev (only-new mode), memo23 (change tracking), hirebase (daily digest of newly posted roles) or ours (`onlyNewJobs`).
- **LinkedIn, Indeed, Glassdoor and other general boards:** see [Best Job Scraping APIs on Apify in 2026, Compared]({{ "/best-job-scraping-apis-apify-2026/" | relative_url }}).

Employer emails are contact data, subject to local law such as the GDPR in the EU and CAN-SPAM in the US.

## FAQ

### What is the most-used remote job scraper on Apify?

Among the actors in our 26 Store searches that pass the main-job test, inlifeprojects' Himalayas Remote Jobs Scraper had the most total users on 2026-12-01: 1,241, with 195 in the last 30 days.

### How much does a daily remote jobs feed cost on Apify?

At free-plan prices listed on 2026-12-01, 30 daily runs of 100 jobs came to $3.01 plus usage for each inlifeprojects actor, $13.50 to $22.50 for benthepythondev, $5.97 for memo23, $15.12 for hirebase and $9.00 for ours, start fees included. Each Store page's Pricing tab is authoritative.

### Which remote job scrapers have a price change scheduled?

On 2026-12-01, of the six actors here, only memo23 listed a pricing record starting later: from 2026-12-14 its start fee is $0.005 per GB of run memory instead of $0.0001, with job and email prices unchanged.

### Can I republish the jobs on my own job board?

Check each board's terms first. Our README, quoting their API terms as read on 2026-08-29, says Remote OK, Remotive, Jobicy and Himalayas each ask for credit and a link to the original posting, and Remotive and Himalayas also ask that listings not be resubmitted to third parties such as Jooble, Google Jobs or LinkedIn Jobs.

### Why is your own actor listed if the rule does not count it?

This blog covers our actors, so we compare ours on the same facts. On 2026-12-01 it passed the main-job test with 151 total users, below the 613 of the fifth pick, so it comes last and is marked as ours.
