---
layout: post
title: "YouTube Email Finder: Find YouTube Channel Emails by Keyword"
title_em: "Find YouTube Channel Emails by Keyword"
description: "How to find YouTube channel emails by keyword and TikTok or Instagram emails by handle in one Apify run, with a verification status on every row."
image: /assets/og/find-youtube-tiktok-creator-emails.jpg
date: 2026-11-26
tags: [influencer-outreach, creator-emails, youtube, tiktok, instagram, apify]
faq:
  - q: "Does it read the email behind YouTube's \"View email address\" button?"
    a: "No. That button needs a Google sign-in, and the actor stays logged out. It reads the About text, recent video descriptions and the linked website instead, and has_business_email shows which channels keep an address behind YouTube's own gate."
  - q: "Are the creator emails guessed?"
    a: "No. Every address was found in public text: a bio, a YouTube About page or video description, or the creator's linked website. No pattern such as firstname@domain is ever constructed, and a creator who published none gets an email_status of missing."
  - q: "Am I billed twice for a creator on two platforms?"
    a: "Yes. A creator found on YouTube and TikTok comes back as two rows and two leads, because followers, bios and often emails differ per platform. The rows are cross-linked in also_on_platforms."
  - q: "Do I need an API key, a login or a proxy?"
    a: "No API key, login or cookie is needed on any of the three platforms. Keep the default proxy setting: YouTube is fetched directly, and TikTok and Instagram try Apify datacenter exits before the RESIDENTIAL group, at the same per-lead price. An OpenAI or Anthropic key is needed only for the optional AI openers."
  - q: "How many creators can one run deliver?"
    a: "Up to 300, set with maxCreators (default 10). With an email or score filter on, the run keeps discovering in at most 3 extra waves until it delivers that many or runs out of candidates."
---

This guide shows agencies and brands how to collect creator emails, social profiles and a verification status for YouTube, TikTok and Instagram creators with [YouTube Email Scraper](https://apify.com/flash_scraper/creator-leads-scraper), an actor on the Apify Store.

**Disclosure:** we are Flash Scrape, and we built and maintain YouTube Email Scraper (formerly Creator Leads Scraper), so read this as a vendor guide and compare other tools before you choose. Every figure below comes from our READMEs or our own recorded test runs, dated where the source gives a date.

<video src="{{ "/assets/demo/creator.mp4" | relative_url }}" poster="{{ "/assets/demo/creator.webp" | relative_url }}" autoplay muted loop playsinline preload="metadata" width="1280" height="720" style="width:100%;height:auto;border-radius:10px" aria-label="A real YouTube Email Scraper run: YouTube creators with business emails and email checks, emails masked"></video>

## How do you find YouTube and TikTok creator emails?

Look where creators publish them, because neither platform has a contact-email field: a YouTube About page or video description, a TikTok bio, or the website the creator links to. Creator Leads Scraper reads all of those in one run; its default test run on 2026-10-01 found an email for 4 of 10 creators across YouTube, TikTok and Instagram.

On YouTube the About text comes first, and by default every creator's linked website (home page, `/contact` and `/about`) is crawled. When the About text has no email and time allows, the channel's latest 15 video descriptions are read too. A description address wins over a website address, which moves to `extra_emails`.

Rules guard against sponsor and guest addresses: a description address is used only when, for example, it follows a business label such as "Business inquiries:" and appears in two or more descriptions, or carries the channel's handle. On TikTok and Instagram, an email can come only from the bio or the linked website. A link shortener is followed to its destination, and if that is not a real site the creator gets no email rather than somebody else's.

YouTube's "View email address" button needs a Google sign-in, so the actor never reads the address behind it. The `has_business_email` column only records whether the button is there: 184 of 238 channels measured on 2026-11-22 had it. A channel with the button and no public email is one to contact through YouTube itself.

## How many creators publish an email?

It depends on the platform and the niche. On YouTube, a live run over 12 keywords on 2026-11-23 found an email on 144 of 238 channels (60.5%). TikTok and Instagram samples were small and lower: in verification runs on 2026-08-09, 3 of 9 TikTok and 1 of 5 Instagram creators ended with an email.

Of those 144 YouTube emails, 58 came from the About text, 31 from recent video descriptions and 55 from the linked website. On TikTok, the bio itself rarely holds an address: an earlier version of our standalone TikTok actor measured an email in the bio on 1 of 28 profiles (3.6%) and a bio link on 15 of 28 (54%) on 2026-08-09.

| What | YouTube | TikTok | Instagram |
|---|---|---|---|
| Finds new creators by keyword | Yes, about 30 channels per keyword | No, you supply handles | No, you supply handles |
| Where an email can come from | About text, latest 15 video descriptions, linked website | Bio or linked website | Bio or linked website |
| Follower count | Rounded by YouTube, flagged in `followers_estimated` | Exact | Exact |
| Engagement rate | No; lifetime average views per video instead | No | No |
| Email fill, 2026-08-09 runs | 6 of 9 and 4 of 8 channels on two keywords, before descriptions were read | 3 of 9 creators | 1 of 5 creators |

## How do you get all three platforms in one run?

List all three platforms, give YouTube one or more search keywords, and paste the TikTok and Instagram handles you already have. The actor returns one table with the same 54 columns on every row, whichever platform it came from. Its default form input, 10 creators across all three platforms, finished in 22 seconds on 2026-10-01.

1. Open [YouTube Email Scraper on the Apify Store](https://apify.com/flash_scraper/creator-leads-scraper) and sign in to your Apify account.
2. Switch the input to JSON and paste the input below, which matches the form's pre-filled example.
3. Start the run. In the Output tab, the **Email-ready** view lists each email with its source and status; export the rows as CSV, JSON or Excel.

```json
{
  "platforms": ["tiktok", "instagram", "youtube"],
  "searchKeywords": ["home barista"],
  "profiles": ["gymshark"],
  "usernames": ["gymshark"],
  "maxCreators": 10
}
```

On 2026-10-01 it returned 8 YouTube channels, 1 TikTok and 1 Instagram profile; 4 of the 10 had an email, 3 from a bio and 1 from the creator's own website.

For an outreach list, add filters. `onlyWithEmail: true` delivers and bills only creators with an email, `minFollowers` and `maxFollowers` set a follower band, and `crossPlatformDiscovery: true` adds the TikTok and Instagram profiles that the discovered YouTube channels link to. Each linked profile is a billed row, so set `maxCreators` above `maxResults` (default 20) times your number of keywords. This is the README's micro-influencer recipe:

```json
{
  "platforms": ["tiktok", "instagram", "youtube"],
  "searchKeywords": ["home coffee gear"],
  "crossPlatformDiscovery": true,
  "minFollowers": 5000,
  "maxFollowers": 50000,
  "onlyWithEmail": true,
  "maxCreators": 50
}
```

One keyword finds about 30 YouTube channels, and only some carry an email, so add keywords when you need a long list.

## How can you tell whether a creator email will work?

Read the `email_status` column. Every row's best email is graded `deliverable`, `risky`, `undeliverable` or `unknown`, or `missing` when there is none, using four DNS checks: syntax, a mail-server (MX) lookup, a role-address check and a list of disposable domains. Grading has been included in the price since 2026-08-29.

No mailbox is probed over SMTP, so an address on a catch-all domain, or a deleted mailbox on a domain that still runs mail servers, can still grade `deliverable`; warm a new list with a soft first send. Role addresses such as `info@` grade `risky`, and `extra_emails` are delivered unverified.

Set `onlyVerifiedEmail: true` to drop creators with no email or an `undeliverable` one before billing; it keeps `unknown`, so a DNS failure never deletes a good lead. The 0–100 lead score does not yet weight `email_status`, so filter on that column when deliverability matters.

## Can you search TikTok or Instagram by keyword?

No. This actor cannot search TikTok or Instagram by keyword or hashtag; YouTube keyword search is its only keyword discovery path. You supply TikTok and Instagram handles, or turn on `crossPlatformDiscovery` to add the profiles that discovered YouTube channels link to. On 2026-08-09, 3 of 9 YouTube channels found by keyword linked a TikTok profile.

When we probed on 2026-08-09, TikTok's logged-out hashtag and search pages returned zero usernames, and Instagram's search endpoints answered 302/401. Other limits to plan around:

- No phone numbers on any platform, because none of the three publishes one.
- Instagram rate-limits shared proxy pools, so at volume some handles are refused. A refused handle is reported by name and never billed, so ask for a handful of Instagram handles per run.
- No follower lists, post scraping or DM sending.

## How much does a creator email list cost?

The pricing tab on the actor's Apify Store page is authoritative. The README states the free-plan rate read on 2026-11-07: $0.003 per delivered YouTube creator lead, or $3 per 1,000, and $0.004 per TikTok or Instagram lead. Paid plans pay less. Rows removed by filters, blocked handles and nonexistent handles are never billed.

At those rates the 10-creator default run above costs at most $0.032, and a free Apify account's $5 monthly platform credit covers up to 1,666 YouTube creator leads. The optional AI cold-opener costs $0.002 each and runs only with your own OpenAI or Anthropic key, which is used once per run and never stored.

## Can you run it from the API, an AI agent or a schedule?

Yes. The same JSON input works in the Apify Console, the REST API, the Python apify-client and Apify's MCP server, where AI agents such as Claude, ChatGPT or Cursor can call it. For a recurring list, schedule the actor with `onlyNewCreators: true` so each run delivers and bills only creators it has not delivered before.

In Claude or ChatGPT (Developer mode), add `https://mcp.apify.com` as a custom connector; the URL `https://mcp.apify.com?tools=flash_scraper/creator-leads-scraper` loads this actor as its own tool, named `flash_scraper--creator-leads-scraper`. `call-actor` waits at most 45 seconds and returns the run status, not rows, so poll `get-actor-run`, then read rows with `get-dataset-items`; a 20-creator YouTube run took 52 seconds on 2026-10-01. See [the agent section of the actor's README](https://apify.com/flash_scraper/creator-leads-scraper#use-it-from-an-ai-agent-mcp) and [Apify's MCP documentation](https://docs.apify.com/mcp).

From Python, with `apify-client` version 3 or later:

```python
from apify_client import ApifyClient
client = ApifyClient("<APIFY_TOKEN>")
run = client.actor("flash_scraper/creator-leads-scraper").call(run_input={"platforms": ["youtube"], "searchKeywords": ["home barista"], "maxCreators": 5, "enrichEmails": False})
rows = client.dataset(run.default_dataset_id).list_items().items
```

That 5-creator input delivered 5 rows in 9 and 14 seconds on two local test runs on 2026-08-29. On a schedule, the watch forgets a creator it has not delivered or refreshed for 90 days, and `webhookUrl` posts a digest to Slack, Discord or any webhook when a run delivers new creators.

An open-source (MIT) Python client and command-line tool for this actor's YouTube channel search, with examples, is on GitHub: [ZAKRIAZ/youtube-channel-email-scraper](https://github.com/ZAKRIAZ/youtube-channel-email-scraper).

## What should you check before emailing creators?

Check the consent and opt-out rules that apply to you before the first send, such as the GDPR in the EU and CAN-SPAM in the US. The actor collects only public profile data that anyone can see without signing in; how you use the addresses is the regulated part, and the sending is yours.

In the US, CAN-SPAM requires a commercial email to carry, among other things, a valid physical postal address and an opt-out mechanism the recipient is told about. Follow each platform's terms as well. This is general information, not legal advice.

## Frequently asked questions

### Does it read the email behind YouTube's "View email address" button?

No. That button needs a Google sign-in, and the actor stays logged out. It reads the About text, recent video descriptions and the linked website instead, and `has_business_email` shows which channels keep an address behind YouTube's own gate.

### Are the creator emails guessed?

No. Every address was found in public text: a bio, a YouTube About page or video description, or the creator's linked website. No pattern such as `firstname@domain` is ever constructed, and a creator who published none gets an `email_status` of `missing`.

### Am I billed twice for a creator on two platforms?

Yes. A creator found on YouTube and TikTok comes back as two rows and two leads, because followers, bios and often emails differ per platform. The rows are cross-linked in `also_on_platforms`.

### Do I need an API key, a login or a proxy?

No API key, login or cookie is needed on any of the three platforms. Keep the default proxy setting: YouTube is fetched directly, and TikTok and Instagram try Apify datacenter exits before the RESIDENTIAL group, at the same per-lead price. An OpenAI or Anthropic key is needed only for the optional AI openers.

### How many creators can one run deliver?

Up to 300, set with `maxCreators` (default 10). With an email or score filter on, the run keeps discovering in at most 3 extra waves until it delivers that many or runs out of candidates.
