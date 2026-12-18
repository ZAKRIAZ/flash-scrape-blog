---
layout: post
title: "LinkedIn, Indeed and Glassdoor Jobs in One CSV or API"
title_em: "in One CSV or API"
description: "Search LinkedIn, Indeed and Glassdoor jobs in one Apify run and get one deduplicated table: export a CSV or call it by API or MCP. No board login needed."
image: /assets/og/linkedin-indeed-glassdoor-jobs-one-csv.jpg
date: 2026-11-26
last_modified_at: 2026-12-09
tags: [job scraping, linkedin jobs, indeed jobs, glassdoor jobs, job alerts, apify, mcp]
faq:
  - q: "Does it need a LinkedIn, Indeed or Glassdoor account or API key?"
    a: "No. The actor never signs in to any board, and every row it delivers is public data. LinkedIn, Indeed and Glassdoor are read logged out through the open-source JobSpy engine, with our own fixes on top. From code you only need your Apify token."
  - q: "Which job boards does it not cover today?"
    a: "Google Jobs, ZipRecruiter and Bayt are blocked at the source, last measured on 2026-08-11: Google serves a bot-check page and the other two answer HTTP 403. The Muse closed its public jobs API in November 2026 and is never requested or billed. Boards that return nothing cost nothing."
  - q: "Is it live data or a stored dataset?"
    a: "Live. Every run reads each board's current listings, so there is no cached index and no historical archive. scraped_at records when a row was read and date_posted is the board's own posting date."
  - q: "Can I export only some columns?"
    a: "Yes. Pick one of the seven saved views in the Output tab, then Export. Through the API, pass view= with overview, salary, dedup, remote, company, standard or all, or choose columns with fields= and omit=."
  - q: "Can I republish the rows on my own job board?"
    a: "It depends on the source. The README's licensing table covers the keyless boards: Remotive forbids republishing on another job board, Remote OK requires a visible link back that names it, and Jobicy and Himalayas ask for credit or a link back. For LinkedIn, Indeed and Glassdoor rows, read those sites' own terms. Every row keeps its job_url link."
  - q: "Why did a job I expected not appear?"
    a: "It may have merged into another row (found_on_sites lists every board it was on), sat past maxResults on its board, been skipped as already delivered on an onlyNewJobs watch, or been removed by a filter. RUN_SUMMARY.filter_removed counts what each filter took, and filtered rows are not billed."
---

**Disclosure:** we built and maintain the actor this guide covers, [Job Scraper API](https://apify.com/flash_scraper/multi-jobboard-scraper) (formerly Job Board Scraper) on the Apify Store. Read it as a vendor guide and compare other tools before you choose. It is for recruiters, job-board builders and developers who hand job searches to AI agents. Every number comes from the actor's README or from our recorded test runs, dated where the source gives a date.

## Can you get LinkedIn, Indeed and Glassdoor jobs in one CSV?

Yes. One run searches LinkedIn, Indeed and Glassdoor together and returns one deduplicated row per role, with the same 65 columns on every row, ready to export as CSV, JSON or Excel. On a private test run on 2026-11-17, a default search returned 60 rows, 20 from each board, in 38 seconds.

That run used the form's defaults, `software engineer` in `New York, NY`. Title, date posted, description and company were filled on 60 of 60 rows, and 53 of 60 carried a salary. Three of the four other default-form runs that hour each lost one board to a block or a timeout, and the run status named the board.

You can also tick eight keyless boards, and read up to 200 employers' own careers boards through `atsCompanies`; all of it lands in the same table.

## How are duplicates across the boards handled?

A role found on several boards in one search is merged into one row before billing, so it is charged once. The surviving row lists every board it appeared on in `found_on_sites`. In a test search on 2026-11-21, 60 listings from the three boards became 54 rows after 6 duplicates were removed.

Matching uses the job title plus the company name with legal suffixes stripped, and `duplicate_count` shows how many listings in the run shared that title and company. Within one board, rows merge only when they are the same listing. Since 2026-09-07 the merge also fills empty cells on the surviving row, such as the logo, industry or rating, from the dropped duplicate, copying a missing salary as one block from a single board.

## What does each board add to the table?

Each board fills different columns, which is the practical reason to merge them. LinkedIn adds descriptions and industry from each posting's page, Indeed carries most of the company data, and Glassdoor carries salary and ratings. On the 2026-11-17 default run, Indeed and Glassdoor had a salary on 20 of 20 rows each, LinkedIn on 13.

| Board | Adds to the merged table | Measured fill |
|---|---|---|
| LinkedIn | Description, job type and industry from each posting's own page | Industry on 100% of LinkedIn rows; salary on 13 of 20 |
| Indeed | Company size band, revenue, addresses, the employer's own website | Company fields on about 55-70% of Indeed rows; salary on 20 of 20 |
| Glassdoor | Salary and employer rating; since 2026-10-16 also industry, size, revenue, headquarters and website | Rating on 88.5% of Glassdoor rows; salary on 20 of 20 |

Industry and company-field rates come from two live runs on 2026-08-07, the rating from every Glassdoor row delivered by 2026-08-23, and the salary counts from the 2026-11-17 run. Unpublished fields stay null, so the CSV lines up. Glassdoor is marked intermittently blocked: some runs get HTTP 403, an upstream block that clears within hours; the missing board bills nothing.

## How do you get only new jobs on a schedule?

Turn on `onlyNewJobs` and schedule the run. The actor remembers each posting a search delivered, in a private store in your own Apify account, and later runs deliver and bill only postings not in that memory. In our test, an identical rerun delivered and billed zero rows after a first run of 15.

Boards repeat themselves: two identical runs a day apart shared 47% of their rows, which a plain schedule would bill again. Add a `webhookUrl` and each run that delivers rows posts a digest to Slack, Discord or any other URL, such as an n8n, Make or Zapier hook; quiet runs send nothing. The Store also has a [daily monitor example](https://apify.com/flash_scraper/multi-jobboard-scraper/examples/new-jobs-daily-monitor).

Two limits: the memory forgets postings that no delivering run has found for 90 days, and the same job under a URL the memory lacks, re-listed or from another board, can be billed again.

## Can you filter jobs by company size?

Yes. Set `minCompanyEmployees`, `maxCompanyEmployees` or both, and the actor keeps employers whose size band overlaps your range. Bands come from Indeed and Glassdoor, and rows dropped by the filter are never billed. In a test on 2026-11-21, a cap of 3,000 employees kept 20 rows and dropped 34.

Overlap is literal: a `1,001 to 5,000` band passes a maximum of `3000`, and `5,001 to 10,000` does not. Rows without a band, which include most LinkedIn rows, borrow the band another board reported for the same company in the run, or are dropped unless `keepUnknownCompanySize` is on.

That test was a private run of `ERP analyst` in New York, NY, 20 per board. Of the 34 rows removed without billing, 21 had no published size and 13 came from employers that were too big. With `keepUnknownCompanySize` on, the same search delivered 41 rows.

Recruiters can add `excludeAgencies` to drop staffing-agency names (a heuristic on the name) and `findCompanyEmails` to add addresses at each hiring company's own domain, read from its website and never guessed; on a 2026-11-22 test it found one on 6 of the 16 websites it read. If you contact them, the consent and opt-out rules that apply to you, such as the GDPR in the EU and CAN-SPAM in the US, are your responsibility: identify yourself, stay relevant and honor every opt-out.

## What does a working input look like?

Open the actor in Apify Console, switch the input editor to JSON, paste the block below and press Save & start. It searches the three default boards for one role in one city, applies a company-size cap of 3,000 employees and starts a new-jobs memory. Then export the rows as CSV from the Output tab.

```json
{
  "searchTerm": "ERP analyst",
  "location": "New York, NY",
  "sites": ["linkedin", "indeed", "glassdoor"],
  "maxResults": 20,
  "maxCompanyEmployees": 3000,
  "onlyNewJobs": true
}
```

1. Run it once. The first run seeds the memory.
2. In the Output tab, pick a view such as Overview, Salary or Company info, then Export as CSV.
3. On the run page choose Actions, then Schedule, and pick daily.
4. Optionally add `webhookUrl` for a Slack or Discord digest.

For wider coverage, `searchTerms` takes up to 5 titles and `locations` up to 10 places, 50 term and place pairs at most; each pair is a full search, so cost grows with the pairs.

## How do you call it from code or the Apify API?

Send the same JSON to the `run-sync-get-dataset-items` endpoint and the response body is your job rows, one schema for every board. Your Apify token is the only key you need, because the actor never signs in to LinkedIn, Indeed or Glassdoor. The README also shows Node.js and Python clients; see the [API tab](https://apify.com/flash_scraper/multi-jobboard-scraper/api) on the Store page.

```bash
curl -X POST "https://api.apify.com/v2/acts/flash_scraper~multi-jobboard-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer YOUR_APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"searchTerm": "data analyst", "location": "Austin, TX", "maxResults": 50}'
```

For a CSV file, read a finished run's dataset with `format=csv`, optionally with one of the saved views: `https://api.apify.com/v2/datasets/DATASET_ID/items?view=salary&format=csv`. In n8n use the Apify node, and in Make or Zapier the Apify app's Run an Actor module.

An open-source (MIT) Python client and command-line tool for this actor, with examples, is on GitHub: [ZAKRIAZ/linkedin-indeed-glassdoor-jobs-api](https://github.com/ZAKRIAZ/linkedin-indeed-glassdoor-jobs-api).

## How do AI agents run it through MCP?

Add `https://mcp.apify.com` as a custom connector in Claude or ChatGPT (Developer mode), or install the Apify plugin in Cursor, and sign in with OAuth or an Apify token. The agent then calls `call-actor` with `flash_scraper/multi-jobboard-scraper`, or loads the actor as its own tool, and reads the rows with `get-dataset-items`.

To load the actor as its own tool, connect to `https://mcp.apify.com?tools=flash_scraper/multi-jobboard-scraper`, and see the [MCP tab](https://apify.com/flash_scraper/multi-jobboard-scraper/api/mcp) on the Store page. This input bills at most 30 rows, $0.15 at the free-plan rate plus the run start:

```json
{"searchTerm": "software engineer", "location": "New York, NY", "sites": ["linkedin", "indeed", "glassdoor"], "maxResults": 10}
```

`call-actor` waits at most 45 seconds and returns storage IDs, not rows, while five default runs on 2026-11-17 took 24 to 80 seconds, so have the agent poll `get-actor-run` until the run finishes. `callOptions.maxTotalChargeUsd` caps what one call can spend.

## How much does it cost?

The actor charges per delivered row: $0.005 per job on Apify's free plan, or $5 per 1,000, read off the live Store pricing record on 2026-11-07, plus $0.00005 per run start. Paid plans pay the same or less. The [Pricing tab](https://apify.com/flash_scraper/multi-jobboard-scraper/pricing) on the actor's Store page is authoritative, so check it before a large run.

A job found on three boards in one search bills once, rows removed by a filter bill nothing, and an empty run bills only the start. At the free-plan rate, each plus the run start, the default form delivers at most 60 deduplicated jobs for at most $0.30, and a 500-job sweep costs $2.50.

## FAQ

### Does it need a LinkedIn, Indeed or Glassdoor account or API key?

No. The actor never signs in to any board, and every row it delivers is public data. LinkedIn, Indeed and Glassdoor are read logged out through the open-source JobSpy engine, with our own fixes on top. From code you only need your Apify token.

### Which job boards does it not cover today?

Google Jobs, ZipRecruiter and Bayt are blocked at the source, last measured on 2026-08-11: Google serves a bot-check page and the other two answer HTTP 403. The Muse closed its public jobs API in November 2026 and is never requested or billed. Boards that return nothing cost nothing.

### Is it live data or a stored dataset?

Live. Every run reads each board's current listings, so there is no cached index and no historical archive. `scraped_at` records when a row was read and `date_posted` is the board's own posting date.

### Can I export only some columns?

Yes. Pick one of the seven saved views in the Output tab, then Export. Through the API, pass `view=` with `overview`, `salary`, `dedup`, `remote`, `company`, `standard` or `all`, or choose columns with `fields=` and `omit=`.

### Can I republish the rows on my own job board?

It depends on the source. The README's licensing table covers the keyless boards: Remotive forbids republishing on another job board, Remote OK requires a visible link back that names it, and Jobicy and Himalayas ask for credit or a link back. For LinkedIn, Indeed and Glassdoor rows, read those sites' own terms. Every row keeps its `job_url` link.

### Why did a job I expected not appear?

It may have merged into another row (`found_on_sites` lists every board it was on), sat past `maxResults` on its board, been skipped as already delivered on an `onlyNewJobs` watch, or been removed by a filter. `RUN_SUMMARY.filter_removed` counts what each filter took, and filtered rows are not billed.
