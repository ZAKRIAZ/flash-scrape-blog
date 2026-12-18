---
layout: post
title: "Find YouTube Creator Emails by Country: US, UK and More"
title_em: "by Country"
description: "Build a YouTube influencer email list for one country: keep channels by the country on their About page, pay nothing for the rest, flag role emails."
image: /assets/og/youtube-creator-emails-by-country.jpg
date: 2026-12-18
tags: [influencer-outreach, creator-emails, youtube, country-filter, apify]
faq:
  - q: "Can I filter YouTube creators by more than one country?"
    a: "Yes. List several ISO-2 codes in countries, such as US, GB and CA, and a channel whose About page names any one of them is kept. English names such as United Kingdom work too."
  - q: "Am I billed for channels from other countries?"
    a: "No. A channel outside your list is removed as it is fetched, takes no maxCreators slot and is never billed. With keepUnknownCountry off, the same is true for channels that show no country."
  - q: "Where does the country come from?"
    a: "From the country the channel shows on its own YouTube About page, the country column. It is what the creator chose to display, not where their audience is, and many channels show none."
  - q: "Does the country filter remove TikTok or Instagram creators?"
    a: "No. Those profiles publish no country, so their rows are never filtered by it. Use a YouTube-only run for a one-country list."
  - q: "Are role emails such as business@ removed?"
    a: "No. email_is_role, email_is_free_provider and email_is_disposable are flags only. Filter on them in your export when you want to drop a kind of address."
---

This guide shows influencer marketers how to build a list of YouTube creators in one country, with any email those creators published, using the `countries` filter in [YouTube Email Scraper](https://apify.com/flash_scraper/creator-leads-scraper), an actor on the Apify Store.

**Disclosure:** we are Flash Scrape, and we built and maintain YouTube Email Scraper (formerly Creator Leads Scraper), so read this as a vendor guide and compare other tools before you choose. Every behaviour described below comes from the actor's README, input schema or source code.

## How do you find YouTube creators in one country?

Search YouTube by keyword and keep only channels whose About page names your country. Creator Leads Scraper reads the country each channel shows on its YouTube About page into a `country` column. Set `countries` to ISO-2 codes such as `US` or `GB`, and channels from anywhere else are removed before they are delivered or billed.

The keyword search itself takes no country, so the filter works on the channels the search returns. The country a channel chooses to show on its About page is what the filter reads. The actor fetches that page anyway for the description, links, counts and join date, so the country check needs no extra request.

The filter is judged as each channel is fetched. A channel outside your list never takes one of your `maxCreators` slots, so the slots go to channels that pass, until the run has delivered `maxCreators` rows or has no candidates left.

## What does the countries input accept?

A list of ISO-2 country codes, such as `US`, `GB` or `DE`, in any letter case. English country names such as `United States` work too, and so does `UK`, which is read as GB. You can put one code per line or several in one line separated by commas, such as `US, GB`.

YouTube prints the country on the About page as an English name, never a code, so the actor maps each name to its code through a bundled table of English country names. A few names YouTube or buyers use differ from that table, so extra names are matched as well: `Hong Kong`, `Türkiye` and `Turkey`, `Czech Republic`, `USA`, `UAE` and others. Matching ignores case, accents and apostrophe style.

An entry that matches no country is ignored, and the run log names it, so a typo such as `Untied States` never silently empties your list. It just does not filter on that entry.

## What happens to channels that show no country?

They are kept by default. Many channels list no country on their About page, and `keepUnknownCountry` decides what happens to them. Left on, its default, those channels stay in your list next to the channels that match. Turned off, they are removed before billing, so you pay only for channels that name one of your countries.

Which setting suits you depends on the campaign. For a brand that can only ship to one country, turn it off: a channel with no country is a guess, and you would rather have fewer, surer rows. For a wide first pass where you plan to check each creator by hand anyway, leave it on and sort by the `country` column; the blank ones are the ones to look into.

A country name the table cannot map is treated the same way as a blank one, so `keepUnknownCountry` covers it too.

## Does the country filter work on TikTok and Instagram?

No. The `countries` filter applies to YouTube rows only, because TikTok and Instagram profiles publish no country that the actor can read. In a run that mixes platforms, TikTok and Instagram rows are never filtered by country, and they are delivered and billed as usual whatever `countries` holds.

TikTok and Instagram also cannot be searched by keyword in this actor: you supply their handles yourself. For a one-country creator list, the practical setup is a YouTube-only run, with `platforms` set to `["youtube"]`, so every row is judged against your country list.

## How do you set up a one-country run?

Open the actor, switch the input to JSON, and paste an input like the one below. It asks for 50 US channels that published an email, found from two keywords at up to 40 channels each, and removes channels that show no country. Every field in it is part of the actor's input schema.

1. Open [YouTube Email Scraper on the Apify Store](https://apify.com/flash_scraper/creator-leads-scraper) and sign in to your Apify account.
2. Paste the input and start the run.
3. In the Output tab, the **Email-ready** view lists each email with its source, its status and the three new email flags; export the rows as CSV, JSON or Excel.

```json
{
  "platforms": ["youtube"],
  "searchKeywords": ["home workout", "fitness coach"],
  "maxResults": 40,
  "countries": ["US"],
  "keepUnknownCountry": false,
  "onlyWithEmail": true,
  "maxCreators": 50
}
```

For UK YouTubers, change `countries` to `["GB"]` or `["UK"]`. For a regional list, name several countries, such as `["GB", "IE"]`. `maxCreators` defaults to 10 and goes up to 300.

## How many creators will a country filter leave?

Fewer than an unfiltered run, and the README publishes no measured share per country, so plan for that. Each YouTube keyword returns about 30 unique channels; the README measured 28, 27 and 36 for three keywords on 2026-08-09. A strict country list keeps only part of each keyword's channels.

The filter cannot find channels the search did not return. It only chooses among them, so the lever for a longer one-country list is more keywords. `maxResults` sets the channels read per keyword on the first search (default 20, at most 40). Keywords in your market's own words, or with a place name in them, are worth trying.

`onlyWithEmail` helps here: with it on, the run keeps discovering in at most 3 extra waves until `maxCreators` leads are delivered, and it never scrapes more than 4 times that number. Without an email or score filter, there are no extra waves, and a run that runs out of channels in your country simply delivers fewer rows.

## Which creator emails are worth sending to?

Read `email_status` first, then the three flag columns added on 2026-12-17. `email_status` grades the best email `deliverable`, `risky`, `undeliverable`, `unknown` or `missing`, using syntax, a mail-server (MX) lookup, a role-address check and a disposable-domain list. No mailbox is probed over SMTP, so warm a new list with a soft first send.

The flags sit next to it, and none of them removes or regrades a row:

| Column | True when |
|---|---|
| `email_is_role` | The email is a shared alias such as `info@`, `contact@`, `business@`, `booking@`, `press@` or `collabs@`, not a named person |
| `email_is_free_provider` | The email is on a free mailbox provider such as Gmail, Yahoo, Outlook or Hotmail, iCloud, Proton or GMX |
| `email_is_disposable` | The email is on a known temporary-mail domain, from a bundled list of about 8,000 domains |

All three are `null` on a row with no email. `email_is_role` reads a wider set of aliases than the `risky` grade does, because for creators an address such as `business@` is often the intended sponsorship contact: it can grade `deliverable` and still be flagged as a role alias. A disposable address also grades `undeliverable`.

The `has_business_email` column records whether YouTube shows its "View email address" button. That button needs a Google sign-in, so the actor never reads the address behind it; a channel with the button and no public email is one to contact through YouTube itself.

## How much does a one-country list cost?

The pricing tab on the actor's Apify Store page is authoritative. The README states the free-plan rate read on 2026-11-07: $0.003 per delivered YouTube creator lead, or $3 per 1,000, with paid plans paying less, down to $2.40 per 1,000. Rows your filters remove, including every channel outside your countries, are never billed.

So the country filter changes what you pay for, not the rate. A 50-creator US list at the free-plan rate costs at most $0.15, whatever number of non-US channels the run fetched and threw away along the way.

## Can you run it on a schedule or from code?

Yes. Schedule the actor in Apify with `onlyNewCreators: true`, and each run delivers and bills only creators that watch has not delivered before; a run that finds nothing new returns zero rows and charges nothing. A watch set with `countries` is tracked separately from the same search without it.

From Python, with `apify-client` version 3 or later:

```python
from apify_client import ApifyClient
client = ApifyClient("<APIFY_TOKEN>")
run = client.actor("flash_scraper/creator-leads-scraper").call(run_input={"platforms": ["youtube"], "searchKeywords": ["uk travel vlog"], "countries": ["GB"], "maxCreators": 20})
rows = client.dataset(run.default_dataset_id).list_items().items
```

The same JSON input works from the REST API and from Apify's MCP server for AI agents.

## What should you check before emailing creators?

Check the consent and opt-out rules that apply to you and to the creator's country before the first send, such as the GDPR in the EU, the UK GDPR in the UK and CAN-SPAM in the US. The actor collects only public profile data that anyone can see without signing in; how you use the addresses is the regulated part.

In the US, CAN-SPAM requires a commercial email to carry, among other things, a valid physical postal address and an opt-out mechanism the recipient is told about. Follow YouTube's terms as well. This is general information, not legal advice.

## Frequently asked questions

### Can I filter YouTube creators by more than one country?

Yes. List several ISO-2 codes in `countries`, such as `US`, `GB` and `CA`, and a channel whose About page names any one of them is kept. English names such as `United Kingdom` work too.

### Am I billed for channels from other countries?

No. A channel outside your list is removed as it is fetched, takes no `maxCreators` slot and is never billed. With `keepUnknownCountry` off, the same is true for channels that show no country.

### Where does the country come from?

From the country the channel shows on its own YouTube About page, the `country` column. It is what the creator chose to display, not where their audience is, and many channels show none.

### Does the country filter remove TikTok or Instagram creators?

No. Those profiles publish no country, so their rows are never filtered by it. Use a YouTube-only run for a one-country list.

### Are role emails such as business@ removed?

No. `email_is_role`, `email_is_free_provider` and `email_is_disposable` are flags only. Filter on them in your export when you want to drop a kind of address.
