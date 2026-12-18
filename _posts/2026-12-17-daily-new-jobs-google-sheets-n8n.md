---
layout: post
title: "Daily LinkedIn, Indeed, Glassdoor Jobs to Google Sheets n8n"
title_em: "to Google Sheets n8n"
description: "A free n8n workflow that checks LinkedIn, Indeed and Glassdoor every morning and adds only jobs you have not seen to a Google Sheet. Setup, cost, limits."
image: /assets/og/daily-new-jobs-google-sheets-n8n.jpg
date: 2026-12-17
tags: [n8n, job alerts, google sheets, linkedin jobs, indeed jobs, glassdoor jobs, apify]
faq:
  - q: "Do I need a LinkedIn, Indeed or Glassdoor account?"
    a: "No. The actor reads public job listings logged out and never uses your accounts. The only credentials are your Apify API token and the Google account that owns the sheet."
  - q: "Does it work on n8n Cloud and self-hosted n8n?"
    a: "It uses only core nodes: Schedule Trigger, Set, HTTP Request, Google Sheets and Stop and Error, with no community node. It was built and import-tested on self-hosted n8n 2.4.8."
  - q: "What happens on a day with no new jobs?"
    a: "The Apify run returns no rows, so the Google Sheets node writes nothing, and the run costs only the $0.00005 start fee. The run's status message in Apify Console says whether nothing was new or a board was blocked."
---

**Disclosure:** we built and maintain the actor this workflow calls, [Job Scraper API](https://apify.com/flash_scraper/multi-jobboard-scraper) (formerly Job Board Scraper) on the Apify Store, and the workflow itself. Read it as a vendor guide. The workflow JSON is free and MIT-licensed on [GitHub](https://github.com/ZAKRIAZ/linkedin-indeed-glassdoor-jobs-api/tree/main/n8n).

## What does this workflow do?

Every day at 08:00 it searches LinkedIn, Indeed and Glassdoor for one role in one place, then adds the postings that search has not delivered before to a Google Sheet, one row per job link. A role that several boards list in the same run becomes one row, and a Listed on column names every board that had it.

It is six n8n nodes and no Code node: a Schedule Trigger, a Set node with your search, one HTTP Request to Apify, a Set node that maps 12 columns, a Google Sheets node, and a Stop and Error node for failed runs.

## How does it know which jobs are new?

The actor remembers what each search has already delivered. With `onlyNewJobs` on, it drops those jobs before billing, so a job you already have is neither sent to n8n nor charged again. A day with nothing new returns no rows and writes nothing.

The Google Sheets node is a second guard: it appends or updates on the Job URL column, so a link that is already in the sheet is updated, not duplicated.

"New" means not delivered before by this search. Each run reads only the top `maxResults` postings per board, in the board's own order, so on a busy search some new postings are never delivered. A job that no delivering run has found for 90 days is forgotten.

## What goes into the sheet?

Twelve columns, in this order:

| Column | What it holds |
|---|---|
| Job URL | The job link; the column the sheet matches on |
| Title, Company, Location | As the board lists them |
| Board | The board the link opens |
| Listed on | Every board that listed the role in that run |
| Posted | The posting date |
| Salary | When the board shows one; LinkedIn rows often have none |
| Job type, Remote | Remote is a keyword check of the title, description and location |
| Description excerpt | The first 300 characters |
| Delivered on | The day the row arrived |

Columns you add to the right of these twelve are left untouched.

## How do you set it up?

1. Create a free Apify account. Under Settings > API & Integrations, create a personal API token and copy it.
2. In n8n, create a Header Auth credential with Name `Authorization` and Value `Bearer <your token>`, and select it in the "Get new jobs from Apify" node.
3. In your spreadsheet, add a tab named Jobs and type the 12 column names into row 1. Connect your Google account in the Google Sheets node, pick the spreadsheet, then set Sheet to Jobs and Column to match on to Job URL.
4. In "Set job search settings", fill in `searchTerm`, `location` (US cities as City, ST, for example Austin, TX), `sites` (linkedin, indeed, glassdoor), `maxResults` (jobs read per board, 1 to 20) and `hoursOld` (24 suits a daily run).
5. Click Execute workflow once. This is a real, billed Apify run, and the first run delivers every job it finds, up to 60 with the defaults. Check the sheet, then publish the workflow so the schedule runs.

The full setup notes, including the Google Sheets options that a spreadsheet change resets, are in the [workflow README on GitHub](https://github.com/ZAKRIAZ/linkedin-indeed-glassdoor-jobs-api/tree/main/n8n).

## How much does it cost per day?

Job Board Scraper charges per delivered job: $0.005 on Apify's Free plan, plus $0.00005 per run start, read on 2026-12-17. Paid Apify plans pay the same or less per job. With the defaults a run delivers at most 60 jobs, so a first run costs at most about $0.30 on the Free plan, and a day with nothing new costs $0.00005. n8n itself costs whatever your n8n plan costs; a self-hosted n8n is free.

Changing `searchTerm`, `location`, `sites` or `hoursOld` starts a new search memory, so the next run delivers and bills every job it finds again.

## How long does a run take?

The HTTP Request calls Apify's run-sync endpoint with a 4-minute cap, inside the endpoint's 5-minute limit. Two test runs of the default search on a paid Apify plan took 124 and 151 seconds, most of it reading LinkedIn job pages. If a board is still loading about a minute before the cap, the actor stops waiting for it and delivers what the other boards returned. Lower `maxResults` if that happens often.

## What are the limits?

- Glassdoor sometimes answers HTTP 403 for a whole run. That board then delivers and bills nothing that day; the run's status message in Apify Console names it.
- The same role can arrive twice across days: a later run can deliver it from another board under a different link, and it is billed again and gets its own row.
- Jobs are billed and remembered when the Apify run delivers them, not when they reach the sheet. If a sheet write fails, export that run's dataset from Apify Console before your plan's retention period ends.
- LinkedIn also returns nearby places for a location, and on Indeed the posting window uses the date Indeed first listed the job, so an Indeed row can show an older Posted date.

## Can you track more than one search?

Yes. Copy the workflow, set a different role or city and a different hour. Each search keeps its own memory, so a job both searches find is billed by each, but the copies can share the Jobs tab, which still keeps one row per Job URL. You can also add actor options to the JSON body of the Apify node, for example `"strictKeywordMatch": true` to drop postings that never mention your search words, or `"excludeCompanies": ["Example Staffing"]` to drop an employer. Rows these filters drop are never billed.

## FAQ

### Do I need a LinkedIn, Indeed or Glassdoor account?

No. The actor reads public job listings logged out and never uses your accounts. The only credentials are your Apify API token and the Google account that owns the sheet.

### Does it work on n8n Cloud and self-hosted n8n?

It uses only core nodes: Schedule Trigger, Set, HTTP Request, Google Sheets and Stop and Error, with no community node. It was built and import-tested on self-hosted n8n 2.4.8.

### What happens on a day with no new jobs?

The Apify run returns no rows, so the Google Sheets node writes nothing, and the run costs only the $0.00005 start fee. The run's status message in Apify Console says whether nothing was new or a board was blocked.
