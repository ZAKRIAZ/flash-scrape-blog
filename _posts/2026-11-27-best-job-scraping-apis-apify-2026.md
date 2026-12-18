---
layout: post
title: "Best Job Listings Scraper APIs on Apify in 2026, Compared"
description: "Eight Apify job scraper APIs for LinkedIn, Indeed, Glassdoor, Naukri, Google Jobs and career sites, with listed prices and users on 2026-11-27."
image: /assets/og/best-job-scraping-apis-apify-2026.jpg
date: 2026-11-27
last_modified_at: 2026-12-15
tags: [job scraping, job scraping api, job listings scraper api, linkedin jobs, indeed jobs, glassdoor jobs, apify, comparison]
faq:
  - q: "What is a job listings scraper API?"
    a: "It is a scraper you call by API that returns job postings from job boards or company career sites as structured rows instead of web pages. On the Apify Store each one is an actor: you send an input such as a search term and location through the Apify API, and read the postings back as JSON, CSV or Excel."
  - q: "What is the most-used job scraping API on Apify?"
    a: "Among the job actors our ten Store searches returned, it is Linkedin Jobs Scraper, with 184,649 total users and 13,008 in the last 30 days on 2026-11-27."
  - q: "How much do job scraping APIs on Apify cost?"
    a: "On 2026-11-27 the seven actors here that charge per row listed free-plan prices from $0.10 per 1,000 results (Indeed Jobs Scraper) to $12 per 1,000 jobs (Career Site Job Listing API), and Google Jobs Scraper listed $0.09 per results page of up to 10 jobs. All eight listed lower prices on their higher paid plans that day. The Pricing tab on each actor's Store page is authoritative."
  - q: "Which actors search LinkedIn, Indeed and Glassdoor in one run?"
    a: "In this list, two do, and both listings mention deduplication across boards. Jobs API, Job Scraper: LinkedIn Jobs, Indeed, Glassdoor Scraper covers LinkedIn, Indeed, Glassdoor, ZipRecruiter and more job boards in one run. Our Job Board Scraper searches LinkedIn, Indeed and Glassdoor by default, plus eight opt-in boards, seven of them remote-only."
  - q: "Can I get jobs straight from company career sites?"
    a: "Yes. As their listings read on 2026-11-27, Career Site Job Listing API returns postings from over 275,000 company career sites across 58 ATS platforms, including Workday, Greenhouse and Ashby, and our Job Board Scraper reads the boards of up to 200 companies you name per run, on Greenhouse, Lever, Ashby, Recruitee, BambooHR, Workable or Workday."
  - q: "Why is your own actor in a list it does not qualify for?"
    a: "This blog covers our actors, so we compare ours on the same facts as the others. On 2026-11-27 it listed 214 total users, too few to lead the several-boards group, so it comes last and is marked as ours."
---

A job listings scraper API returns job postings from boards such as LinkedIn and Indeed, or from company career sites, as rows you can call from code. On the Apify Store each one is an actor you start through the Apify API, then read the postings back as JSON or CSV. This page compares eight of them on the Apify Store: the most-used actor for each job source on 2026-11-27, plus ours, with listed prices and user counts.

**Disclosure:** we built and maintain one of the eight actors compared here, [Job Scraper API](https://apify.com/flash_scraper/multi-jobboard-scraper) (listed as Job Board Scraper on 2026-11-27). It does not qualify under the selection rule below, so it is listed last and marked as ours. The other seven were chosen and ordered by total users, and each is described only with what its own Apify Store listing says. Every user count, rating and price was read from the public Apify Store API on 2026-11-27.

## How did we pick these job listings scraper APIs?

We ran ten job-related searches on the public Apify Store API on 2026-11-27 and saved every response. From the results we kept actors whose own listing says they return job postings, grouped them by the job source each listing names, took the most-used actor in each group by total users, then kept the seven most-used of those.

The searches were `job scraper`, `linkedin jobs`, `indeed scraper`, `job board scraper`, `glassdoor jobs`, `career site jobs`, `ats jobs`, `jobs`, `google jobs` and `remote jobs`, each sent to `https://api.apify.com/v2/store?search=...&limit=100`. A source is one board (LinkedIn, Indeed, Naukri, Glassdoor or Google Jobs), company career sites, or several boards in one run. We left out freelance marketplaces such as Upwork, and actors that return profiles, companies or reviews instead of job postings.

One actor per source leaves out popular alternatives: three more LinkedIn jobs actors and two more Indeed actors each listed over 30,000 total users that day. Our own actor also searches several boards, and with 214 total users it does not lead that group, so it is added outside the rule.

## How do the eight actors compare?

The table shows what each listing says the actor covers, its listed price for the main billed event, its total users and its users in the last 30 days, all as the public Store API returned them on 2026-11-27. Prices change, and the Pricing tab on each actor's Store page is authoritative.

| # | Actor | Covers, per its listing | Listed price: free plan; paid plans | Total users | Last 30 days |
|---|---|---|---|---|---|
| 1 | [Linkedin Jobs Scraper](https://apify.com/curious_coder/linkedin-jobs-scraper) | LinkedIn jobs, with job poster and company details | $2 per 1,000 results; $1 | 184,649 | 13,008 |
| 2 | [Indeed Jobs Scraper](https://apify.com/valig/indeed-jobs-scraper) | Indeed jobs, salaries and company details | $0.10 per 1,000 results; $0.07-$0.09 | 43,725 | 6,477 |
| 3 | [Naukri Job Scraper](https://apify.com/muhammetakkurtt/naukri-job-scraper) | Naukri.com (India) and NaukriGulf.com | $1.50 per 1,000 standard jobs, $3 detailed; less | 22,392 | 851 |
| 4 | [Glassdoor Jobs Scraper](https://apify.com/valig/glassdoor-jobs-scraper) | Glassdoor jobs, with rating and Easy Apply filters | $0.40 per 1,000 results; $0.28-$0.36 | 13,231 | 1,284 |
| 5 | [Career Site Job Listing API](https://apify.com/fantastic-jobs/career-site-job-listing-api) | Over 275,000 company career sites on 58 ATS platforms | $12 per 1,000 jobs; $4-$12 | 9,880 | 1,620 |
| 6 | [Jobs API, Job Scraper: LinkedIn Jobs, Indeed, Glassdoor Scraper](https://apify.com/openclawai/job-board-scraper) | LinkedIn, Indeed, Glassdoor, ZipRecruiter and more | $5 per 1,000 jobs; $3-$4; plus platform usage | 7,301 | 1,443 |
| 7 | [Google Jobs Scraper](https://apify.com/johnvc/google-jobs-scraper) | Google Jobs | $0.09 per page of up to 10 jobs; $0.035-$0.045 | 4,979 | 618 |
| 8 | [Job Board Scraper](https://apify.com/flash_scraper/multi-jobboard-scraper) (ours) | LinkedIn, Indeed, Glassdoor, eight opt-in boards (seven remote-only) and company ATS boards | $5 per 1,000 jobs; $4-$5 | 214 | 54 |

Each actor also lists a run-start fee, and two add a fee per stored row; the entries below give the amounts. For seven of the eight, the start fee is charged once per GB of run memory, with a minimum of one; Naukri Job Scraper charges its start fee once per run.

## What does each actor do, according to its listing?

Each entry uses only the actor's own Store listing as the public Store API returned it on 2026-11-27: its title, descriptions, README summary, pricing record, users and reviews. Our own entry also draws on its README. Entries follow the table order, by total users, and ours comes last.

### 1. Linkedin Jobs Scraper

[Linkedin Jobs Scraper](https://apify.com/curious_coder/linkedin-jobs-scraper): its listing says it scrapes LinkedIn jobs from search results, using search URLs or filters, with full job details plus job poster and company details. On 2026-11-27 it listed 184,649 total users, 13,008 in the last 30 days and a 4.5 rating from 144 reviews. It charges $2 per 1,000 results on the free plan and $1 on paid plans, plus $0.00005 per run start.

### 2. Indeed Jobs Scraper

[Indeed Jobs Scraper](https://apify.com/valig/indeed-jobs-scraper): its listing says it scrapes job listings, salaries and company details from Indeed with customizable search filters. On 2026-11-27 it listed 43,725 total users, 6,477 in the last 30 days and a 4.7 rating from 18 reviews. It charges $0.10 per 1,000 results on the free plan and $0.07 to $0.09 on paid plans, plus $0.001 per run start on the free plan.

### 3. Naukri Job Scraper

[Naukri Job Scraper](https://apify.com/muhammetakkurtt/naukri-job-scraper): its listing says it extracts job postings from Naukri.com in India and NaukriGulf.com in the Gulf by keyword, URL or filters, with title, company, salary, experience and description. On 2026-11-27 it listed 22,392 total users, 851 in the last 30 days and a 4.4 rating from 11 reviews. Standard job rows cost $1.50 per 1,000 and detailed rows $3 on the free plan, less on paid plans, plus $0.001 per run start.

### 4. Glassdoor Jobs Scraper

[Glassdoor Jobs Scraper](https://apify.com/valig/glassdoor-jobs-scraper): its listing says it scrapes Glassdoor jobs with filters for role, location, date, rating and Easy Apply and returns structured data. On 2026-11-27 it listed 13,231 total users, 1,284 in the last 30 days and a 4.3 rating from 2 reviews. It charges $0.40 per 1,000 results on the free plan and $0.28 to $0.36 on paid plans, plus $0.001 per run start on the free plan.

### 5. Career Site Job Listing API

[Career Site Job Listing API](https://apify.com/fantastic-jobs/career-site-job-listing-api): its listing says it returns direct postings from over 275,000 company career sites on 58 applicant tracking system (ATS) platforms, such as Workday, Greenhouse and Ashby, enriched with AI and LinkedIn company data. On 2026-11-27 it listed 9,880 total users, 1,620 in the last 30 days and a 4.1 rating from 14 reviews. Jobs cost $12 per 1,000 on the free plan and $4 to $12 on paid plans, plus a run-start fee of $0.01 on the free plan and $0.0001 on paid plans.

### 6. Jobs API, Job Scraper: LinkedIn Jobs, Indeed, Glassdoor Scraper

[Jobs API, Job Scraper: LinkedIn Jobs, Indeed, Glassdoor Scraper](https://apify.com/openclawai/job-board-scraper): its listing says it covers LinkedIn, Indeed, Glassdoor, ZipRecruiter and more job boards in one run, returning title, company, salary, location and full description as JSON or CSV, with no login, and its README summary mentions auto-deduplication across boards. On 2026-11-27 it listed 7,301 total users, 1,443 in the last 30 days and a 5.0 rating from 7 reviews. That day, jobs cost $5 per 1,000 on the free plan and $3 to $4 on paid plans, plus $0.00001 per stored row and $0.00005 per run start on the free plan, and its pricing record marked platform usage as paid by the user.

### 7. Google Jobs Scraper

[Google Jobs Scraper](https://apify.com/johnvc/google-jobs-scraper): its listing says it searches Google Jobs by title, location, country and language and returns full descriptions, posting dates and direct apply links from Indeed, LinkedIn and employers. On 2026-11-27 it listed 4,979 total users, 618 in the last 30 days and a 4.5 rating from 13 reviews. It charges per results page of up to 10 jobs, $0.09 on the free plan and $0.035 to $0.045 on paid plans, plus $0.00001 per stored row and $0.00005 per run start on the free plan.

### 8. Job Board Scraper (ours)

[Job Board Scraper](https://apify.com/flash_scraper/multi-jobboard-scraper) is ours. Its README says one search across LinkedIn, Indeed, Glassdoor and eight keyless job boards returns one deduplicated row per role, and that it can also read the careers boards of up to 200 named companies per run. The same README says the eight boards are opt-in, seven of them remote-only, and that Glassdoor is intermittently blocked. On 2026-11-27 it listed 214 total users, 54 in the last 30 days and a 5.0 rating from 7 reviews. Jobs cost $5 per 1,000 on the free plan and $4 to $5 on paid plans, plus $0.00005 per run start.

An open-source (MIT) Python client and command-line tool for Job Board Scraper, with examples, is on GitHub: [ZAKRIAZ/linkedin-indeed-glassdoor-jobs-api](https://github.com/ZAKRIAZ/linkedin-indeed-glassdoor-jobs-api).

## Which one should you use?

Start from where the jobs you need are posted, then compare the listed prices on each Pricing tab and test a small search before a large run. The pointers below match common needs to what each listing says the actor covers; they are not a ranking.

- **Only LinkedIn:** [Linkedin Jobs Scraper](https://apify.com/curious_coder/linkedin-jobs-scraper), from search URLs or filters.
- **Only Indeed:** [Indeed Jobs Scraper](https://apify.com/valig/indeed-jobs-scraper), with salaries and company details. More Indeed actors are compared in [Best Indeed Scrapers on Apify in 2026]({{ "/indeed-jobs-scrapers-apify-2026/" | relative_url }}).
- **India or the Gulf:** [Naukri Job Scraper](https://apify.com/muhammetakkurtt/naukri-job-scraper), for Naukri.com and NaukriGulf.com.
- **Glassdoor with rating or Easy Apply filters:** [Glassdoor Jobs Scraper](https://apify.com/valig/glassdoor-jobs-scraper).
- **Employer career sites:** [Career Site Job Listing API](https://apify.com/fantastic-jobs/career-site-job-listing-api) for postings from over 275,000 career sites, or our [Job Scraper API](https://apify.com/flash_scraper/multi-jobboard-scraper) for up to 200 companies you name.
- **Several boards in one run:** [Jobs API, Job Scraper: LinkedIn Jobs, Indeed, Glassdoor Scraper](https://apify.com/openclawai/job-board-scraper) for LinkedIn, Indeed, Glassdoor, ZipRecruiter and more, or our [Job Board Scraper](https://apify.com/flash_scraper/multi-jobboard-scraper) for those three plus eight opt-in boards; both listings mention deduplication across boards.
- **Google Jobs with apply links:** [Google Jobs Scraper](https://apify.com/johnvc/google-jobs-scraper).

## FAQ

### What is the most-used job scraping API on Apify?

Among the job actors our ten Store searches returned, it is Linkedin Jobs Scraper, with 184,649 total users and 13,008 in the last 30 days on 2026-11-27.

### How much do job scraping APIs on Apify cost?

On 2026-11-27 the seven actors here that charge per row listed free-plan prices from $0.10 per 1,000 results (Indeed Jobs Scraper) to $12 per 1,000 jobs (Career Site Job Listing API), and Google Jobs Scraper listed $0.09 per results page of up to 10 jobs. All eight listed lower prices on their higher paid plans that day. The Pricing tab on each actor's Store page is authoritative.

### Which actors search LinkedIn, Indeed and Glassdoor in one run?

In this list, two do, and both listings mention deduplication across boards. Jobs API, Job Scraper: LinkedIn Jobs, Indeed, Glassdoor Scraper covers LinkedIn, Indeed, Glassdoor, ZipRecruiter and more job boards in one run. Our Job Board Scraper searches LinkedIn, Indeed and Glassdoor by default, plus eight opt-in boards, seven of them remote-only.

### Can I get jobs straight from company career sites?

Yes. As their listings read on 2026-11-27, Career Site Job Listing API returns postings from over 275,000 company career sites across 58 ATS platforms, including Workday, Greenhouse and Ashby, and our Job Board Scraper reads the boards of up to 200 companies you name per run, on Greenhouse, Lever, Ashby, Recruitee, BambooHR, Workable or Workday.

### Why is your own actor in a list it does not qualify for?

This blog covers our actors, so we compare ours on the same facts as the others. On 2026-11-27 it listed 214 total users, too few to lead the several-boards group, so it comes last and is marked as ours.
