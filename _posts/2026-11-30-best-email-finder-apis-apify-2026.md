---
layout: post
title: "Best Email Finder APIs on Apify in 2026, Compared"
description: "Four email finder and verifier APIs, the most-used per use case in our Apify Store searches on 2026-11-30, with prices and users. The fifth is ours."
image: /assets/og/best-email-finder-apis-apify-2026.jpg
date: 2026-11-30
tags: [email finder, email finder api, work email finder, linkedin email finder, domain email search, email verifier, apify, comparison]
faq:
  - q: "What is the most-used email finder API on Apify?"
    a: "Among the actors in our 20 Store searches that qualify for one of the four use cases, Contact Details Scraper had the most total users on 2026-11-30: 70,151, with 3,701 in the last 30 days. The pick for a name plus a company domain, Email Finder & Verifier, listed 3,125."
  - q: "How do I find a work email from a name and a company domain?"
    a: "Email Finder & Verifier's listing says it tests common email patterns for a first name, last name and company domain and validates them with SMTP checks. Our Email Pattern Finder ranks up to 12 guesses, puts a format seen on the company's site first, and checks the domain's MX records but not individual mailboxes."
  - q: "Can I find an email address from a LinkedIn profile URL?"
    a: "LinkedIn Email Finder's listing says you paste profile URLs and get business email addresses back without cookies or a login, paying per email found: $29 per 1,000 on the free plan on 2026-11-30. Its README summary says results also include contact data such as the person's name, company and company domain."
  - q: "Which actor verifies a list of emails?"
    a: "Among the verifiers in our searches, Bulk Email Verifier & Validator (BounceVerify) had the most total users on 2026-11-30: 9,685. Its listing names SMTP validation, catch-all detection and disposable filtering, at $0.89 per 1,000 verified emails on the free plan. Contact Details Scraper lists email verification as a paid add-on."
  - q: "How much do email finder APIs on Apify cost?"
    a: "On 2026-11-30 free-plan prices for the main billed event ran from $0.89 per 1,000 verified emails (BounceVerify) to $29 per 1,000 emails found (LinkedIn Email Finder), and four of the five list lower prices on some paid plans. Each Store page's Pricing tab is authoritative."
  - q: "Why is your own actor listed if the rule does not pick it?"
    a: "This blog covers our actors, so we compare ours on the same facts. On 2026-11-30 our Email Pattern Finder listed 7 total users, below the 3,125 of Email Finder & Verifier, the pick for the same use case, so it comes last and is marked as ours."
---

**Disclosure:** we built and maintain [Email Pattern Finder](https://apify.com/flash_scraper/email-pattern-finder), the fifth of the five actors compared here. It is not the most-used actor for its use case, so the selection rule below does not pick it; it is listed last and marked as ours. The other four were chosen by that rule and ordered by total users, and each is described only with what its own Apify Store listing says. Every user count, rating and price was read from the public Apify API on 2026-11-30.

## How did we pick these email finder APIs?

We ran 20 email-related searches on the public Apify Store API on 2026-11-30 and saved every response. We kept the actors whose main function is finding or verifying email addresses, sorted them into four use cases by the input their listing names, then took the actor with the most total users in each use case.

The searches were `email finder`, `email finder api`, `find email`, `work email`, `business email`, `email permutator`, `email pattern`, `email lookup`, `linkedin email`, `linkedin email finder`, `domain email`, `domain search`, `email extractor`, `company emails`, `contact details`, `website email`, `email scraper`, `email verifier`, `email validator` and `email verification`, each sent to `https://api.apify.com/v2/store?search=...&limit=20`. The four use cases start from (a) a person's name and company domain, (b) a LinkedIn profile URL, (c) a company domain or website, or (d) a list of emails to verify.

An actor's main function counts as finding or verifying emails when its listing title, or the first sentence of its description, names that job before any other, as in "Email Finder", "Email extractor" or "Email Verifier". A title that names another tool first and adds email, such as a LinkedIn profile scraper "+ Email", does not count, and we applied the same test to our own actor. An actor whose listing names more than one input counts under the one it names first, reading the title and then the description. B2B contact databases searched by filters, Google Maps scrapers and creator or social email scrapers are out of scope; [Best Lead Scraping APIs on Apify in 2026, Compared]({{ "/best-lead-scraping-apis-apify-2026/" | relative_url }}) covers them.

The test leaves out bigger actors that offer email finding only as an option: [LinkedIn Profile Scraper + Email](https://apify.com/harvestapi/linkedin-profile-scraper), for example, listed 105,872 total users on 2026-11-30, and its listing says it can optionally find and verify emails for profiles. One actor per use case also leaves out alternatives: that day two more LinkedIn email finders listed 5,090 and 4,353 total users, and another website email scraper listed 5,393. The 4,353-user actor's README summary also names lookups by name plus company domain, but its title and description name LinkedIn first, so it counts under (b), not (a).

## How do the five actors compare?

The table shows each actor's use case, what its listing says it returns, its listed price for the main billed event, its users and its rating, all as the public Apify API returned them on 2026-11-30, ordered by total users with ours last. Prices change, and the Pricing tab on each actor's Store page is authoritative.

| # | Actor | Use case | Returns, per its listing | Listed price: free plan; paid plans | Users: total / 30 days | Rating (reviews) |
|---|---|---|---|---|---|---|
| 1 | [Contact Details Scraper](https://apify.com/vdrmota/contact-info-scraper) | (c) Domain or website | Emails, phone numbers and social profiles from the websites you list | $2 per 1,000 pages; $0.378-$2 | 70,151 / 3,701 | 4.2 (93) |
| 2 | [Bulk Email Verifier & Validator (BounceVerify)](https://apify.com/bounceverify/bounceverify-email-verifier) | (d) Email list | Deliverability status, quality score, risk classification and typo suggestions per address | $0.89 per 1,000 emails verified; $0.65-$0.80 | 9,685 / 3,135 | 4.8 (5) |
| 3 | [LinkedIn Email Finder](https://apify.com/vulnv/linkedin-email-finder) | (b) LinkedIn profile URL | Business emails with the person's name, company and company domain | $29 per 1,000 emails found; $26-$28 | 6,248 / 828 | 5.0 (6) |
| 4 | [Email Finder & Verifier](https://apify.com/clearpath/email-finder-api) | (a) Name and company domain | A best-match email, alternative emails and confidence scores | $0.005 per run plus $8 per 1,000 patterns tested; same | 3,125 / 422 | 3.8 (4) |
| 5 | [Email Pattern Finder](https://apify.com/flash_scraper/email-pattern-finder) (ours) | (a) Name and company domain | Ranked guesses with a best guess, confidence, MX result and mail provider | $10 per 1,000 people; $5-$9 | 7 / 3 | No reviews |

All five charge per event. Run-start fees are listed as $0.005 per run (Email Finder & Verifier), $0.001 per GB of run memory (Contact Details Scraper) and $0.00005 per GB (LinkedIn Email Finder); BounceVerify and our actor list none. Three of the ratings rest on six or fewer reviews, and ours has none.

## What does each actor do, according to its listing?

Each entry uses only the actor's own Store listing as the public Apify API returned it on 2026-11-30: its title, descriptions, README summary, pricing record and users. Our entry also draws on its README. Entries follow the table order, ours last.

### 1. Contact Details Scraper

[Contact Details Scraper](https://apify.com/vdrmota/contact-info-scraper): its listing calls it an email extractor and lead scraper that takes lists of URLs and returns the emails, phone numbers and social profiles, such as LinkedIn, Instagram and Telegram, found on each website. Optional add-ons and extras, billed separately, include business leads with names, work emails and job titles, and a deliverability label for each email. On 2026-11-30 it listed 70,151 total users, and scraped pages cost $2 per 1,000 on the free plan and $0.378 to $2 on paid plans.

### 2. Bulk Email Verifier & Validator (BounceVerify)

[Bulk Email Verifier & Validator (BounceVerify)](https://apify.com/bounceverify/bounceverify-email-verifier): its listing describes a bulk email verifier and validator with SMTP validation, catch-all detection and disposable filtering, for lists from Apollo, LinkedIn or any scraper. Its README summary lists six layers of checks, including syntax, MX record lookup and an SMTP handshake, and per-address results with deliverability status, a quality score, risk classification and typo suggestions. On 2026-11-30 it listed 9,685 total users, and verified emails cost $0.89 per 1,000 on the free plan and $0.65 to $0.80 on paid plans.

### 3. LinkedIn Email Finder

[LinkedIn Email Finder](https://apify.com/vulnv/linkedin-email-finder): its listing says you paste LinkedIn profile URLs and get business email addresses back in bulk, with the person's name, company and company domain, and that it needs no cookies or login and works on free Apify plans. On 2026-11-30 it listed 6,248 total users, and emails found cost $29 per 1,000 on the free plan and $26 to $28 on paid plans.

### 4. Email Finder & Verifier

[Email Finder & Verifier](https://apify.com/clearpath/email-finder-api): its listing says it finds business emails from a first name, last name and company domain by testing common patterns and validating them with SMTP checks, accepts CSV or Excel uploads for bulk runs, and returns quality-ranked results with alternative emails and confidence scores. On 2026-11-30 it listed 3,125 total users. Its pricing lists $0.005 per run and $0.008 per email address pattern tested and validated, the same on every plan, and its README summary says results report how many patterns were tested.

### 5. Email Pattern Finder (ours)

[Email Pattern Finder](https://apify.com/flash_scraper/email-pattern-finder) is ours. Its listing says it turns names and a company domain into ranked work email guesses, using the format on the company's own pages when they show one, and checks the domain's MX records and mail provider. Its README adds that it returns up to 12 candidates per person and never probes a mailbox or sends email, so every address is a guess, not a verified mailbox. On 2026-11-30 it listed 7 total users, and person rows cost $10 per 1,000 on the free plan and $5 to $9 on paid plans; names that produce no address are not billed.

## Which one should you use?

Start from what you already have: a name and a company domain, a LinkedIn profile URL, a company website or a list of addresses. Then compare prices on each Pricing tab and test a small run first. The pointers below match common needs to what each listing says; they are not a ranking.

- **A name and a company domain:** [Email Finder & Verifier](https://apify.com/clearpath/email-finder-api), whose listing names pattern tests validated with SMTP checks, or our [Email Pattern Finder](https://apify.com/flash_scraper/email-pattern-finder), whose README says it ranks guesses and checks the domain's MX records but not individual mailboxes.
- **A LinkedIn profile URL:** [LinkedIn Email Finder](https://apify.com/vulnv/linkedin-email-finder), whose README summary lists the person's name, company and company domain among its results.
- **A company domain or website:** [Contact Details Scraper](https://apify.com/vdrmota/contact-info-scraper), for the emails, phone numbers and social profiles found on each site.
- **A list of emails to check before sending:** [Bulk Email Verifier & Validator (BounceVerify)](https://apify.com/bounceverify/bounceverify-email-verifier).

Contact data use is subject to local law, such as the GDPR in the EU and CAN-SPAM in the US, so check the rules that apply to you.

## FAQ

### What is the most-used email finder API on Apify?

Among the actors in our 20 Store searches that qualify for one of the four use cases, Contact Details Scraper had the most total users on 2026-11-30: 70,151, with 3,701 in the last 30 days. The pick for a name plus a company domain, Email Finder & Verifier, listed 3,125.

### How do I find a work email from a name and a company domain?

Email Finder & Verifier's listing says it tests common email patterns for a first name, last name and company domain and validates them with SMTP checks. Our Email Pattern Finder ranks up to 12 guesses, puts a format seen on the company's site first, and checks the domain's MX records but not individual mailboxes.

### Can I find an email address from a LinkedIn profile URL?

LinkedIn Email Finder's listing says you paste profile URLs and get business email addresses back without cookies or a login, paying per email found: $29 per 1,000 on the free plan on 2026-11-30. Its README summary says results also include contact data such as the person's name, company and company domain.

### Which actor verifies a list of emails?

Among the verifiers in our searches, Bulk Email Verifier & Validator (BounceVerify) had the most total users on 2026-11-30: 9,685. Its listing names SMTP validation, catch-all detection and disposable filtering, at $0.89 per 1,000 verified emails on the free plan. Contact Details Scraper lists email verification as a paid add-on.

### How much do email finder APIs on Apify cost?

On 2026-11-30 free-plan prices for the main billed event ran from $0.89 per 1,000 verified emails (BounceVerify) to $29 per 1,000 emails found (LinkedIn Email Finder), and four of the five list lower prices on some paid plans. Each Store page's Pricing tab is authoritative.

### Why is your own actor listed if the rule does not pick it?

This blog covers our actors, so we compare ours on the same facts. On 2026-11-30 our Email Pattern Finder listed 7 total users, below the 3,125 of Email Finder & Verifier, the pick for the same use case, so it comes last and is marked as ours.
