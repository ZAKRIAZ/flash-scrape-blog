---
layout: page
title: For agents, MCP and API
description: Use Flash Scrape actors from AI agents through the Apify MCP server, or call them from code with the Apify API. Example inputs and setup.
permalink: /agents/
image: /assets/og/site.jpg
---

<div class="agents">

<p class="lead-p">Every Flash Scrape actor runs on Apify, so an AI agent can call it as a tool through the Apify MCP server, and your code can call it through the Apify API. Runs use your own Apify account and token, and each actor's Pricing tab on its Store page is the authoritative price.</p>

<nav class="agent-jump" aria-label="On this page">
  <a href="#agents"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>For agents</a>
  <a href="#mcp"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2.5 8.5 7.8 3.2a2 2 0 0 1 2.8 2.8L5.6 11M7 7.2l3.6-3.6a2 2 0 0 1 2.8 2.8l-5 5a2 2 0 0 0 0 2.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>MCP</a>
  <a href="#api"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M5.5 4 1.5 8l4 4M10.5 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>API</a>
</nav>

<section id="agents" markdown="1">

## For agents

Point an agent at [llms.txt]({{ "/llms.txt" | relative_url }}). It lists every guide and comparison on this blog with a one-line summary and its date, in plain text an agent can read in one request.

The actors an agent is most likely to need:

| Actor | Returns | Apify ID |
|---|---|---|
| [Job Scraper API](https://apify.com/flash_scraper/multi-jobboard-scraper) | LinkedIn, Indeed and Glassdoor jobs in one deduplicated table | `flash_scraper/multi-jobboard-scraper` |
| [Remote Jobs Scraper](https://apify.com/flash_scraper/remote-job-aggregator) | Remote jobs from remote job boards in one feed | `flash_scraper/remote-job-aggregator` |
| [LinkedIn Jobs Scraper](https://apify.com/flash_scraper/linkedin-jobs-scraper) | LinkedIn jobs by title and location, or from a search URL | `flash_scraper/linkedin-jobs-scraper` |
| [Creator Leads Scraper](https://apify.com/flash_scraper/creator-leads-scraper) | YouTube, TikTok and Instagram creators with public business emails | `flash_scraper/creator-leads-scraper` |
| [Shopify Scraper](https://apify.com/flash_scraper/shopify-store-scraper) | A Shopify store's products, prices, variants and stock | `flash_scraper/shopify-store-scraper` |

</section>

<section id="mcp" markdown="1">

## MCP

Apify runs a hosted MCP server at `https://mcp.apify.com`. Its `tools` parameter picks which actors it loads, and each actor becomes a tool named `{username}--{actor-name}`, such as `flash_scraper--multi-jobboard-scraper`. This URL loads the five actors above:

```text
https://mcp.apify.com?tools=flash_scraper/multi-jobboard-scraper,flash_scraper/remote-job-aggregator,flash_scraper/linkedin-jobs-scraper,flash_scraper/creator-leads-scraper,flash_scraper/shopify-store-scraper
```

**Claude Code**

```bash
claude mcp add --transport http flash-scrape \
  "https://mcp.apify.com?tools=flash_scraper/multi-jobboard-scraper,flash_scraper/creator-leads-scraper,flash_scraper/shopify-store-scraper" \
  --header "Authorization: Bearer $APIFY_TOKEN"
```

**Clients that take a server URL in JSON**

```json
{
  "mcpServers": {
    "flash-scrape": {
      "url": "https://mcp.apify.com?tools=flash_scraper/multi-jobboard-scraper,flash_scraper/creator-leads-scraper,flash_scraper/shopify-store-scraper",
      "headers": { "Authorization": "Bearer <your Apify token>" }
    }
  }
}
```

To pick tools visually, Apify's [MCP configurator](https://mcp.apify.com/) builds the configuration for your client. Setup for other clients is in [Apify's MCP docs](https://docs.apify.com/platform/integrations/mcp).

</section>

<section id="api" markdown="1">

## API

One request runs an actor and returns its rows. This one asks the Job Scraper API for data analyst jobs in Chicago from Indeed:

```bash
curl -X POST \
  "https://api.apify.com/v2/acts/flash_scraper~multi-jobboard-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"searchTerm": "data analyst", "location": "Chicago, IL", "sites": ["indeed"], "maxResults": 30}'
```

The same call with Apify's Python client:

```python
from apify_client import ApifyClient

client = ApifyClient("<your Apify token>")
run = client.actor("flash_scraper/creator-leads-scraper").call(run_input={
    "platforms": ["youtube"],
    "searchKeywords": ["real estate"],
    "maxCreators": 25,
    "onlyWithEmail": True,
})
for row in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(row["handle"], row["email"], row["email_status"])
```

Every actor's input fields are on its Store page under Input, and its API tab shows the same call in other languages. The Apify API reference is at [docs.apify.com/api/v2](https://docs.apify.com/api/v2).

</section>

</div>
