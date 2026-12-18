---
layout: post
title: "Hiring Signals and Creator Emails in Clay with Apify"
title_em: "in Clay with Apify"
description: "Pull LinkedIn, Indeed and Glassdoor hiring signals and YouTube creator emails into a Clay table with Clay's Run Apify Actor enrichment. Paste-ready inputs and per-row costs."
image: /assets/og/clay-hiring-signals-creator-emails-apify.jpg
date: 2026-12-16
tags: [clay, hiring signals, job scraping, creator emails, lead generation, apify]
faq:
  - q: "Do I need a separate subscription to run these actors from Clay?"
    a: "You need an Apify account; the free plan works. Clay's Apify actions are marked Bring Your Own Account: you add your Apify API token in Clay, and each run is billed to your Apify account at the actor's per-row price. Check Clay's own pricing for whether the action also uses Clay credits."
  - q: "What does one Clay row cost?"
    a: "On Apify's free plan, Job Board Scraper charges $0.005 per delivered job row plus a $0.00005 start fee per run, and Creator Leads Scraper $0.003 per delivered YouTube creator lead. A Clay row that returns 10 jobs costs about $0.05; a channel that returns one creator row costs $0.003. Paid Apify plans pay the same or less."
  - q: "Does it need a LinkedIn, Indeed, Glassdoor or YouTube login?"
    a: "No. Both actors read public pages logged out and never use your accounts. The only credential involved is your Apify API token, which Clay stores as a connection."
---

**Disclosure:** we built and maintain both actors this guide uses, [Job Scraper API](https://apify.com/flash_scraper/multi-jobboard-scraper) (formerly Job Board Scraper) and [YouTube Email Scraper](https://apify.com/flash_scraper/creator-leads-scraper) (formerly Creator Leads Scraper) on the Apify Store. Read it as a vendor guide. Clay's steps below are quoted from Clay's own [Apify integration overview](https://university.clay.com/docs/apify-integration-overview), read on 2026-12-16.

## Can Clay run an Apify actor?

Yes. Clay lists two Apify actions, "Run Apify Actor" (an enrichment on an existing table) and "Import data from Apify Actor" (a source that starts a table), both marked Bring Your Own Account. You connect your own Apify API token once, and every run is billed to your Apify account at the actor's normal price.

That makes any Apify Store actor a Clay data source. The two below cover the signals growth teams ask for most: companies hiring for a role, and creators with a published business email.

## How do you connect Apify to Clay?

1. In Apify Console, copy your API token from **Settings → API & Integrations** ([console.apify.com/account#/integrations](https://console.apify.com/account#/integrations)).
2. In Clay, go to **Settings → Connections → Add Connection**, pick Apify and paste the token. You can also do it inside the enrichment panel with **Add account**.
3. In your Clay table, click **Add enrichment**, search "Apify" and choose **Run Apify Actor**.
4. Pick the actor, then paste the input JSON from the recipes below into **Input Data**. Clay's guide has you get that JSON from Apify by opening the actor, clicking **Create Task** and switching the input from Manual to JSON; the recipes below are already in that form.
5. Clay's run settings: **Autoupdate** (on by default) runs the actor for new rows; a **Conditional run** formula limits which rows run. Open the result cell to see what the actor returned and turn its fields into columns.

To use a column's value in the input, type the JSON key in quotes and insert the column token after it without quotes, as Clay's guide shows. Below, `<Company>` and `<Channel URL>` mark where the token goes.

## Recipe 1: which companies are hiring for a role right now?

Hiring is a buying signal: a company posting for sales development reps this week is about to spend on that team. One run of Job Board Scraper searches LinkedIn, Indeed and Glassdoor together and returns one deduplicated row per role, with company, location, posting date, salary where published and the company's own website when Indeed or Glassdoor give it.

```json
{
  "searchTerms": ["sales development representative", "account executive"],
  "location": "United States",
  "hoursOld": 168,
  "maxResults": 20,
  "maxCompanyEmployees": 3000,
  "excludeAgencies": true,
  "findCompanyEmails": true
}
```

That input asks each of the three default boards for up to 20 rows per term, so it delivers at most 120 rows, about $0.60 on the free plan. `maxCompanyEmployees` keeps employers with at most 3,000 employees, `excludeAgencies` drops staffing agencies by name, and `findCompanyEmails` adds an address at the company's own domain when its site shows one, never a guessed one. For a weekly list that only bills new postings, run it as a saved task with `"onlyNewJobs": true`.

## Recipe 2: is this account hiring?

Start from a table of target accounts and add one column that answers "what are they hiring for?". The `atsCompanies` input reads a company's own careers board on Greenhouse, Lever, Ashby, Recruitee, BambooHR, Workable or Workday, so the answer comes from the employer itself rather than a job board.

```json
{
  "atsCompanies": [<Company>],
  "sites": [],
  "maxResults": 10
}
```

Each Clay row starts one run and bills at most 10 rows, $0.05 plus the $0.00005 start fee. The name is matched to the board's company slug (`Stripe Inc.` becomes `stripeinc`); a company not found on any of those systems returns nothing, is named in the run summary and costs nothing. Use a Conditional run formula to skip rows you have already enriched.

## Recipe 3: a creator's business email from their YouTube channel

Agencies running creator outreach keep a list of channels and need a contact for each. Creator Leads Scraper reads the channel's About page, its recent video descriptions and the creator's own linked site, and returns the email the creator published, with its source and an MX check. It never guesses an address.

```json
{
  "platforms": ["youtube"],
  "channels": [<Channel URL>],
  "maxCreators": 1,
  "enrichEmails": true
}
```

One channel is one delivered row at $0.003 on the free plan. The row also carries subscribers, total views, average views per video, country, website, social links and a 0-100 lead score. YouTube's hidden "View email address" button needs a signed-in account, so an address shown only there is not read; the row says whether the channel has one.

For a long list, one run is cheaper on time than one run per row: paste up to 300 channels into `channels` with `maxCreators` set to the list's length, and import the dataset with Clay's **Import data from Apify Actor** source instead.

## What Clay's guide does not say

Clay's overview does not state run time limits, whether the Run action waits for long runs, or how many dataset rows land in one cell. Keep per-row runs small, as in Recipes 2 and 3, and use the import source for anything over a few dozen rows. If a field you expect is missing, the actor's run in Apify Console shows the full dataset and a run summary.
