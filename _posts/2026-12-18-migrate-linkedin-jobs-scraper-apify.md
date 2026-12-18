---
layout: post
title: "Switch a LinkedIn or Indeed Jobs Actor to One 3-Board Run"
title_em: "One 3-Board Run"
description: "Map bebity, curious_coder and misceres job scraper inputs and outputs to one LinkedIn, Indeed and Glassdoor run, with Python, curl and JavaScript code."
image: /assets/og/migrate-linkedin-jobs-scraper-apify.jpg
date: 2026-12-18
tags: [linkedin jobs scraper, indeed scraper, glassdoor jobs, apify, apify-client, job scraping api, migration]
faq:
  - q: "Can I keep sending my old input unchanged?"
    a: "Partly. When you leave out searchTerm, the actor reads titles, keywords and position as search terms, plus rows, maxItemsPerSearch, publishedAt, datePosted and country. Fields it cannot read are listed in the run log and RUN_SUMMARY.input_fields_not_read. Write the actor's own names in new code."
  - q: "Is there a field for Hybrid-only or On-site-only jobs?"
    a: "No. isRemote is the only workplace filter applied before billing. Every row carries a workplace_type column with Remote, Hybrid, On-site or null, so you can filter hybrid or on-site rows yourself after the run."
  - q: "Do I still get one row per job if it is on LinkedIn and Indeed?"
    a: "Yes. A role found on several boards in one search is merged into one row before billing, and found_on_sites lists every board it appeared on. Within one board, only the same listing is merged."
  - q: "Do my LinkedIn search URLs still work?"
    a: "Yes, through searchUrls, when the URL carries a keywords parameter. The actor reads keywords, location, distance, f_TPR, f_JT, f_E, f_C, sortBy and start from it. A URL without keywords is reported in RUN_SUMMARY.search_url_errors and not run."
  - q: "Does it need a LinkedIn, Indeed or Glassdoor account?"
    a: "No. The actor never signs in to any board, and every row it delivers is public data. From code you only need your Apify token."
---

**Disclosure:** we built and maintain the actor this guide migrates to, [Job Scraper API](https://apify.com/flash_scraper/multi-jobboard-scraper) (formerly Job Board Scraper; `flash_scraper/multi-jobboard-scraper`) on the Apify Store. The three actors we map from are popular, maintained tools, and they each do things ours does not, listed below. Their field names come from their public input and dataset schemas, read through the Apify API on 2026-12-18.

## What changes when you switch?

Three things change: the actor ID, a handful of input names, and the output column names. One call then searches LinkedIn, Indeed and Glassdoor together and returns one deduplicated row per role, with the same columns on every row. Your Apify token, the client library and the run-and-read pattern stay the same.

This guide maps from three actors developers often hard-code: `bebity/linkedin-jobs-scraper` (build 0.0.227), `curious_coder/linkedin-jobs-scraper` (build 1.7.34) and `misceres/indeed-scraper` (build 0.0.133). The build numbers are the default builds we read on 2026-12-18; a later build may rename a field, so check their Input tab if a name below looks off.

If you are still choosing a tool, our comparisons of [LinkedIn jobs scrapers]({{ "/linkedin-jobs-scrapers-apify-2026/" | relative_url }}) and [Indeed scrapers]({{ "/indeed-jobs-scrapers-apify-2026/" | relative_url }}) cover the alternatives.

## Which bebity/linkedin-jobs-scraper inputs map across?

The core search maps one to one: `titles` becomes `searchTerms`, `locations` keeps its name, and `publishedAt` becomes `hoursOld` in hours. `rows` counts jobs per search on one board, while `maxResults` counts jobs per board per search, so a value of 50 means the same thing on each board.

| bebity field | Job Board Scraper field | Notes |
|---|---|---|
| `titles` | `searchTerms` | Up to 5 terms per run |
| `locations` | `locations` | Same name; up to 10 places, 50 term x location searches |
| `rows` | `maxResults` | Per board per search, 1-500 |
| `publishedAt`: `r86400`, `r604800`, `r2592000` | `hoursOld`: `24`, `168`, `720` | Empty = any age |
| `workTypes`: `["2"]` (Remote) | `isRemote: true` | Hybrid and On-site have no pre-billing filter; use the `workplace_type` column |
| `contractTypes`: `F`, `P`, `C`, `I` | `jobType`: `fulltime`, `parttime`, `contract`, `internship` | One value, not a list; no Temporary or Volunteer |
| `experienceLevels`: `1`-`5` | `experienceLevel`: `internship`, `entry`, `associate`, `mid_senior`, `director` | Best-effort filter, applied before billing |
| `easyApply` | `easyApply` | Same name; LinkedIn and Indeed |
| `companyId` | `linkedinCompanyIds` | Numeric LinkedIn company IDs |
| `companyName` | `targetCompanies` | Ours drops other employers after the search, before billing |
| `startUrls` | `searchUrls` | LinkedIn URLs that carry `keywords` |

`under10Applicants`, `industry`, `companyUrls`, `maxRowsPerUrl`, `companyProfile` and `enrichCompany` have no equivalent input. Company columns ship on every run anyway, filled where the board publishes them.

## Which curious_coder/linkedin-jobs-scraper inputs map across?

`keywords` becomes `searchTerm` (or a list in `searchTerms`), `location` and `distance` keep their names, and `datePosted` becomes `hoursOld`. Its `urls` list moves to `searchUrls`, which reads LinkedIn search URLs with their filters. `limitPerSource` becomes `maxResults`, counted per board.

| curious_coder field | Job Board Scraper field | Notes |
|---|---|---|
| `keywords` | `searchTerm` or `searchTerms` | |
| `location` | `location` | Same name |
| `distance` | `distance` | Same name, miles; LinkedIn and Indeed honor it |
| `datePosted`: `past24Hours`, `pastWeek`, `pastMonth` | `hoursOld`: `24`, `168`, `720` | `anyTime` = leave it empty |
| `companyIds` | `linkedinCompanyIds` | Numeric LinkedIn company IDs |
| `urls` | `searchUrls` | Each URL needs a `keywords` parameter |
| `limitPerSource` | `maxResults` | Per board per search |
| `scrapeCompany` | none needed | The company block ships on every run |

`geoId`, `under10Applicants`, `splitByLocation`, `splitCountry` and `autoConvertToAiSearch` have no equivalent. For several cities, list them in `locations` instead of splitting one search.

## Which misceres/indeed-scraper inputs map across?

`position` becomes `searchTerm`, `location` keeps its name, and `country` becomes `countryIndeed`, which takes a country name such as `usa` or `uk`. `maxItemsPerSearch` becomes `maxResults`. Add `"sites": ["indeed"]` to keep the Indeed-only behaviour, or list all three boards to widen it.

| misceres field | Job Board Scraper field | Notes |
|---|---|---|
| `position` | `searchTerm` or `searchTerms` | |
| `location` | `location` | Same name |
| `country`: `US`, `GB` | `countryIndeed`: `usa`, `uk` | Also sets the Glassdoor country where supported |
| `maxItemsPerSearch` | `maxResults` | Per board per search |
| `startUrls` | `searchUrls` | Indeed search URLs from any country |
| `saveOnlyUniqueItems` | none needed | Rows are deduplicated in every run; `onlyNewJobs` skips jobs earlier runs delivered |
| `parseCompanyDetails` | none needed | Company columns are filled where Indeed publishes them |

`followApplyRedirects` has no equivalent. The employer's own posting link is in `job_url_direct` where Indeed gives one.

## What happens if you send the old input unchanged?

Much of it is read. When your input leaves `searchTerm` out, the actor reads `titles`, `keywords`, `position` or `title` as search terms, and also reads `rows`, `maxItemsPerSearch`, `publishedAt`, `datePosted` and `country`. The run log says which names it read and which it ignored, so a first test run shows the gaps.

We checked this on 2026-12-18 by passing rival-shaped inputs through the actor's input translator locally, without starting a run. Four caveats came out of it:

- **Counts are split across boards.** `rows` and `maxItemsPerSearch` count one search on one board, so the actor divides them over the boards it searches. With `sites` left out, the default list has four entries, one of them The Muse, which closed its API in November 2026 and is never searched; so `maxItemsPerSearch: 100` became `maxResults: 25` per board. Send `sites` explicitly.
- **`rows: 0` is not read.** bebity's "all available" has no equivalent; set `maxResults` up to 500.
- **`urls` alone is not read.** An input with only `urls` and `limitPerSource` came through unchanged, so the run would search the form's default term, `software engineer`. Move the URLs to `searchUrls`.
- **Your own fields win.** If `searchTerm` or `searchTerms` is set, the other actor's term names are ignored.

`workTypes`, `contractTypes`, `experienceLevels`, `companyName`, `companyId`, `companyIds`, `limitPerSource`, `under10Applicants` and `parseCompanyDetails` were reported as not read. Every not-read name lands in the run log and in `RUN_SUMMARY.input_fields_not_read`, so nothing is dropped silently.

## What does the Python migration look like?

Change the actor ID and rename the input keys; the `apify-client` calls stay the same. Here is a bebity-style call before the switch, using the field names from its input schema:

```python
from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")

run = client.actor("bebity/linkedin-jobs-scraper").call(run_input={
    "titles": ["data analyst"],
    "locations": ["Austin, TX", "Denver, CO"],
    "rows": 20,
    "publishedAt": "r604800",
})
```

And the same search on LinkedIn, Indeed and Glassdoor after it:

```python
from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")

run = client.actor("flash_scraper/multi-jobboard-scraper").call(run_input={
    "searchTerms": ["data analyst"],
    "locations": ["Austin, TX", "Denver, CO"],
    "sites": ["linkedin", "indeed", "glassdoor"],
    "maxResults": 20,
    "hoursOld": 168,
})

# Older apify-client releases return a dict, newer ones a model object.
dataset_id = run["defaultDatasetId"] if isinstance(run, dict) else run.default_dataset_id
for job in client.dataset(dataset_id).iterate_items():
    print(job["site"], job["title"], job["company"], job["job_url"])
```

That input as plain JSON, for the Console's JSON editor or any HTTP client:

```json
{
  "searchTerms": ["data analyst"],
  "locations": ["Austin, TX", "Denver, CO"],
  "sites": ["linkedin", "indeed", "glassdoor"],
  "maxResults": 20,
  "hoursOld": 168
}
```

Two locations on three boards at 20 rows each is at most 120 rows, fewer after duplicates merge.

## How do you call it with curl or JavaScript?

Post the input to the `run-sync-get-dataset-items` endpoint and the response body is the job rows. Your Apify token is the only key; the actor never signs in to LinkedIn, Indeed or Glassdoor. Here is a misceres-style Indeed search moved over, with Glassdoor added:

```bash
curl -X POST "https://api.apify.com/v2/acts/flash_scraper~multi-jobboard-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer YOUR_APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"searchTerm": "web developer", "location": "San Francisco", "countryIndeed": "usa", "sites": ["indeed", "glassdoor"], "maxResults": 50}'
```

The same call from Node.js 18 or later, with the built-in `fetch`:

```javascript
const res = await fetch(
  "https://api.apify.com/v2/acts/flash_scraper~multi-jobboard-scraper/run-sync-get-dataset-items",
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.APIFY_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      searchTerm: "web developer",
      location: "San Francisco",
      sites: ["indeed", "glassdoor"],
      maxResults: 50,
    }),
  },
);
const jobs = await res.json();
for (const job of jobs) console.log(job.site, job.title, job.company, job.job_url);
```

The [API tab](https://apify.com/flash_scraper/multi-jobboard-scraper/api) on the Store page shows the official JavaScript and Python clients too.

## How do the output fields map?

Most fields have a direct column; the names are snake_case and identical on every board. Where a column is filled only on some boards, the table says so, because a column that is always present can still be null. The full fill-rate tables are in the actor's README.

| bebity | curious_coder | misceres | Job Board Scraper column |
|---|---|---|---|
| `title` | `title` | `positionName` | `title` |
| `companyName` | `companyName` | `company` | `company` |
| `location` | `location` | `location` | `location` |
| `jobUrl` | `link` | `url` | `job_url` |
| `applyUrl` | `applyUrl` | `externalApplyLink` | `job_url_direct` (Indeed rows) |
| `description` | `descriptionText` | `description` | `description` (LinkedIn needs detail fetching, on by default) |
| none | `descriptionHtml` | `descriptionHTML` | `description_html` (with `descriptionHtml: true`) |
| `salary` | `salary` | `salary` | `salary_text`, plus `salary_min`, `salary_max`, `salary_currency`, `salary_interval` |
| `contractType` | `employmentType` | `jobType` | `job_type` |
| `experienceLevel` | `seniorityLevel` | none | `job_level` (LinkedIn rows) |
| `jobFunction` | `jobFunction` | none | `job_function` |
| `workType` | none | `jobSetting` | `workplace_type`: `Remote`, `Hybrid`, `On-site` or null |
| `publishedAt` | `postedAt` | `postingDateParsed` | `date_posted` |
| `applicationsCount` | `applicantsCount` | none | `applicants` (LinkedIn rows) |
| `companyLogo` | `companyLogo` | none | `company_logo` |
| `companyId` | none | none | `company_linkedin_id` (LinkedIn rows) |
| none | none | `id` | `id` |
| none | none | `scrapedAt` | `scraped_at` |

Columns with no counterpart in ours: the job poster fields (`posterFullName`, `jobPosterName` and the rest), `benefits`, and the relative "3 days ago" strings. Columns only ours has: `site`, `found_on_sites` and `duplicate_count`, which show which boards listed the same role.

## What do you give up, and what do you gain?

You give up board-specific depth. Both LinkedIn actors return the job poster and offer an under-10-applicants filter, bebity can search Hybrid or On-site roles only, and curious_coder targets places by LinkedIn `geoId`. If your pipeline depends on one of those, keep that actor for it.

You gain breadth and one schema. Indeed and Glassdoor come in the same run, and a role listed on several boards is merged into one row and billed once. Every row has the same columns, so one parser handles every board, and `onlyNewJobs` turns a schedule into a feed of postings earlier runs have not delivered.

## How much does it cost?

The actor charges per delivered row: $5 per 1,000 rows on Apify's free plan ($0.005 per job), read off the live pricing record on 2026-12-02, plus $0.00005 per run start; paid plans pay the same or less. Rows removed by a filter are never billed. The [Pricing tab](https://apify.com/flash_scraper/multi-jobboard-scraper/pricing) is authoritative.

For more on the shared table and its columns, see [LinkedIn, Indeed and Glassdoor jobs in one CSV]({{ "/linkedin-indeed-glassdoor-jobs-one-csv/" | relative_url }}), and for the workplace column, [remote, hybrid and on-site jobs]({{ "/remote-hybrid-onsite-jobs-scraper/" | relative_url }}).

## FAQ

### Can I keep sending my old input unchanged?

Partly. When you leave out `searchTerm`, the actor reads `titles`, `keywords` and `position` as search terms, plus `rows`, `maxItemsPerSearch`, `publishedAt`, `datePosted` and `country`. Fields it cannot read are listed in the run log and `RUN_SUMMARY.input_fields_not_read`. Write the actor's own names in new code.

### Is there a field for Hybrid-only or On-site-only jobs?

No. `isRemote` is the only workplace filter applied before billing. Every row carries a `workplace_type` column with `Remote`, `Hybrid`, `On-site` or null, so you can filter hybrid or on-site rows yourself after the run.

### Do I still get one row per job if it is on LinkedIn and Indeed?

Yes. A role found on several boards in one search is merged into one row before billing, and `found_on_sites` lists every board it appeared on. Within one board, only the same listing is merged.

### Do my LinkedIn search URLs still work?

Yes, through `searchUrls`, when the URL carries a `keywords` parameter. The actor reads `keywords`, `location`, `distance`, `f_TPR`, `f_JT`, `f_E`, `f_C`, `sortBy` and `start` from it. A URL without `keywords` is reported in `RUN_SUMMARY.search_url_errors` and not run.

### Does it need a LinkedIn, Indeed or Glassdoor account?

No. The actor never signs in to any board, and every row it delivers is public data. From code you only need your Apify token.
