---
layout: post
title: "Scrape Remote and Hybrid Jobs: LinkedIn, Indeed, Glassdoor"
title_em: "LinkedIn, Indeed, Glassdoor"
description: "A workplace_type column marks LinkedIn, Indeed and Glassdoor jobs Remote, Hybrid or On-site, and the remote filter drops hybrid rows before billing."
image: /assets/og/remote-hybrid-onsite-jobs-scraper.jpg
date: 2026-12-18
tags: [remote jobs, hybrid jobs, job scraping, linkedin jobs, indeed jobs, glassdoor jobs, apify]
faq:
  - q: "Is a null workplace_type an on-site job?"
    a: "No. Null means the board published no work arrangement and the title, location and labelled description lines gave no clear evidence. The actor never fills the column from is_remote or from free prose, so a null row can be remote, hybrid or on-site."
  - q: "Why are most LinkedIn rows null?"
    a: "The actor reads no work-arrangement field from LinkedIn, so LinkedIn rows are filled only from standalone wording in the title or location, or a labelled description line. In our tests on Dec 17, 2026, that was 1 of 30 LinkedIn rows on city searches."
  - q: "Does Remote jobs only drop rows with a null workplace_type?"
    a: "No. It drops rows whose workplace_type is Hybrid or On-site and rows whose is_remote is false. A row with a null workplace_type passes unless is_remote says otherwise. Every dropped row is unbilled, and RUN_SUMMARY counts what the gate removed."
  - q: "Does it need a LinkedIn, Indeed or Glassdoor account?"
    a: "No. The actor never signs in to any board, and every row it delivers is public data. LinkedIn, Indeed and Glassdoor are read logged out. From code you only need your Apify token."
  - q: "Can I filter for hybrid jobs before billing?"
    a: "Not today. isRemote is the only workplace filter applied before billing. For hybrid or on-site lists, run an ordinary search and filter the workplace_type column in your sheet or code; those rows are billed when they are delivered."
---

**Disclosure:** we built and maintain the actor this guide covers, [Job Scraper API](https://apify.com/flash_scraper/multi-jobboard-scraper) (formerly Job Board Scraper) on the Apify Store. Read it as a vendor guide and compare other tools before you choose. Every number comes from the actor's README, its source code or our own test runs, dated where we have a date.

## How do you tell remote, hybrid and on-site jobs apart?

Read the `workplace_type` column. Since a release on 2026-12-17, every row from LinkedIn, Indeed, Glassdoor and the other boards carries `Remote`, `Hybrid`, `On-site` or null. The value comes from the board's own work-arrangement field or explicit wording, and it is null when the posting gives no evidence.

Null means unknown, not on-site. The actor never guesses the arrangement from the older `is_remote` column, and for a good reason: `is_remote` on LinkedIn and Indeed rows is a keyword check, and remote wording anywhere in a description can set it. In a live sample of 600 Indeed jobs, 76 carried Indeed's own "Hybrid work" label, and 40 of those 76 also came out `is_remote` true.

So a hybrid job could reach you looking fully remote, with nothing on the row to say otherwise. `workplace_type` is the column built to answer that question, and the Remote & location view in the Output tab shows it next to `is_remote` and the location.

## Where does each board's value come from?

Each board fills `workplace_type` from its own published field first. Indeed has a work-arrangement label, Glassdoor has a remote-work-type field, and several company careers platforms label each posting. When no field exists, the actor reads only standalone wording in the title or location, or a labelled line such as "Work Location: In person".

| Board | Where `workplace_type` comes from | What to expect |
|---|---|---|
| Indeed | Indeed's own label: Remote, Hybrid work, Work from home or In person | Filled where the employer set the label |
| Glassdoor | Glassdoor's `remoteWorkTypes` field on each listing | An empty field stays null |
| LinkedIn | No field: only title or location wording such as `Analyst (Hybrid)`, or a labelled description line | Mostly null; we say so plainly |
| Lever, Ashby, Workable, Recruitee, Workday (through `atsCompanies`) | The platform's own workplace label | Filled where the employer set it |
| Remotive, Jobicy, Himalayas, Remote OK, We Work Remotely, Working Nomads | `Remote` on every row, since they list remote jobs only | Always filled |

The wording rule is deliberately tight. "Data Analyst (Hybrid)", "Remote - US" and "Hybrid remote in London" count; "Remote Patient Monitoring", "Hybrid Cloud Engineer" and "On-site Technician" do not, and free prose such as "fully remote company" is never read. A posting that says both remote and on-site, with no hybrid wording, gets null.

## How often is the column filled?

It depends on the search. On city searches it is filled on about a quarter of rows, mostly from Indeed; on remote searches, Indeed and Glassdoor filled it on every row in our tests on Dec 17, 2026. LinkedIn rarely publishes an arrangement at all, so its rows stay null in most runs.

| Search, our tests on Dec 17, 2026 | Indeed | Glassdoor | LinkedIn |
|---|---|---|---|
| Two city searches | 21 of 50 rows | 6 of 33 rows | 1 of 30 rows |
| Remote searches | 40 of 40 rows | 20 of 20 rows | not measured |

Across the two city searches that is 28 of 113 rows, the 25% figure in the actor's README. A null row is a posting whose board gave no evidence either way. If you need a decision on every row, read the job's `location` and description yourself, or keep only rows with a value.

`RUN_SUMMARY`, a record each run writes to its key-value store, includes `workplace_type_per_board`: the delivered rows per board for each value, with null counted separately. Check it after a first run to see the fill rate for your own search.

## How does the remote-only filter use it?

Turn on **Remote jobs only** (`isRemote`). The actor asks each board for its own remote filter, then removes rows itself before billing: a row whose `is_remote` is false, and since 2026-12-17 any row whose `workplace_type` is `Hybrid` or `On-site`. Rows with a null `workplace_type` and no contrary evidence are kept.

The second check exists because board filters leak. LinkedIn accepts its remote parameter, `f_WT`, and ignores it, and Indeed's remote filter can return rows labelled "Hybrid work". On 2026-08-08, before the workplace check existed, the `is_remote` gate alone dropped 19 rows before billing, and 0 of the billed rows had `is_remote` false. Before that gate, 10 of 10 LinkedIn rows billed under the remote preset were on-site jobs in Midland TX, El Paso TX and Pittsburgh PA.

Rows the gate removes are never billed. `RUN_SUMMARY.is_remote_dropped_by_workplace_type` counts how many were dropped as Hybrid and how many as On-site, and `RUN_SUMMARY.filter_removed` records what each filter took.

## Do the remote-only boards join automatically?

Only from an API input that leaves `sites` out, or lists the old four-board default. Then **Remote jobs only** adds seven remote-only boards: Remotive, Jobicy, Himalayas, Hacker News "Who is hiring?", Remote OK, We Work Remotely and Working Nomads. More boards add rows, so that run costs more. In the Console form, tick them yourself.

They are never run on an ordinary city search, because they carry remote jobs only. `RUN_SUMMARY.remote_boards_auto_added` tells you when the auto-add happened. Their licensing differs: Remotive forbids republishing its rows on another job board, and Remote OK requires a visible link back; the README's licensing table covers each board.

## How do you get only hybrid or only on-site jobs?

There is no hybrid-only or on-site-only input today; `isRemote` is the only workplace filter, and the actor applies it before billing. For hybrid or on-site lists, run an ordinary search and keep the rows whose `workplace_type` matches. Those other rows are billed, because the actor delivered them to you.

In a spreadsheet, filter the Workplace type column. From code, read the run's dataset and keep the value you want:

```bash
curl -s "https://api.apify.com/v2/datasets/DATASET_ID/items?view=remote&format=json" \
  -H "Authorization: Bearer YOUR_APIFY_TOKEN" \
  | jq '[.[] | select(.workplace_type == "Hybrid")]'
```

The `remote` view returns `title`, `company`, `is_remote`, `workplace_type`, `work_from_home_type`, `location`, the address columns, the board and the job link. Remember that most LinkedIn rows will be null, so a hybrid list built this way leans on Indeed and Glassdoor.

## How do you keep jobs in one country?

Turn on **Only jobs in my search's country** (`strictCountry`). It is off by default. When on, it drops rows whose location clearly names a different country than your `location` or the `countryIndeed` you set, before billing. Places that are unclear, such as `Worldwide`, `Remote` or `Georgia`, are kept.

This matters most for remote searches, where boards return postings from other countries. Both countries must be certain before a row is dropped, and rows from employers' own careers boards (`atsCompanies`) are never dropped by it. With it off, `RUN_SUMMARY.rows_outside_country` still counts the out-of-country rows per board, so you can see the problem before paying to filter it.

## What does a working input look like?

Open the actor in Apify Console, switch the input editor to JSON, paste the block below and press Save & start. It searches LinkedIn, Indeed and Glassdoor for remote data analyst roles across the United States, drops hybrid and on-site rows before billing, and keeps only rows located in the US.

```json
{
  "searchTerm": "data analyst",
  "location": "United States",
  "sites": ["linkedin", "indeed", "glassdoor"],
  "maxResults": 20,
  "isRemote": true,
  "strictCountry": true
}
```

To add the remote-only boards, list them in `sites`: `remotive`, `jobicy`, `himalayas`, `hn_hiring`, `remoteok`, `weworkremotely` and `working_nomads`. Then pick the Remote & location view in the Output tab and export as CSV.

The same JSON works through the API. Send it to the `run-sync-get-dataset-items` endpoint and the response body is your job rows; your Apify token is the only key, because the actor never signs in to LinkedIn, Indeed or Glassdoor:

```bash
curl -X POST "https://api.apify.com/v2/acts/flash_scraper~multi-jobboard-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer YOUR_APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"searchTerm": "data analyst", "location": "United States", "isRemote": true, "maxResults": 20}'
```

That second input leaves `sites` out, so the seven remote-only boards join and the run costs more. The [API tab](https://apify.com/flash_scraper/multi-jobboard-scraper/api) on the Store page shows Node.js and Python clients.

## How much does it cost?

The actor charges per delivered row: $0.005 per job on Apify's free plan, or $5 per 1,000, read off the live Store pricing record on 2026-12-02, plus $0.00005 per run start. Paid plans pay the same or less. The [Pricing tab](https://apify.com/flash_scraper/multi-jobboard-scraper/pricing) on the Store page is authoritative, so check it before a large run.

Rows removed by `isRemote` or `strictCountry` are never billed, and a role found on several boards in one search is merged into one row and billed once. With the form's three boards and 20 rows per board, a search delivers at most 60 rows, $0.30 at the free-plan rate plus the start.

## FAQ

### Is a null workplace_type an on-site job?

No. Null means the board published no work arrangement and the title, location and labelled description lines gave no clear evidence. The actor never fills the column from `is_remote` or from free prose, so a null row can be remote, hybrid or on-site.

### Why are most LinkedIn rows null?

The actor reads no work-arrangement field from LinkedIn, so LinkedIn rows are filled only from standalone wording in the title or location, or a labelled description line. In our tests on Dec 17, 2026, that was 1 of 30 LinkedIn rows on city searches.

### Does Remote jobs only drop rows with a null workplace_type?

No. It drops rows whose `workplace_type` is `Hybrid` or `On-site` and rows whose `is_remote` is false. A row with a null `workplace_type` passes unless `is_remote` says otherwise. Every dropped row is unbilled, and `RUN_SUMMARY` counts what the gate removed.

### Does it need a LinkedIn, Indeed or Glassdoor account?

No. The actor never signs in to any board, and every row it delivers is public data. LinkedIn, Indeed and Glassdoor are read logged out. From code you only need your Apify token.

### Can I filter for hybrid jobs before billing?

Not today. `isRemote` is the only workplace filter applied before billing. For hybrid or on-site lists, run an ordinary search and filter the `workplace_type` column in your sheet or code; those rows are billed when they are delivered.
