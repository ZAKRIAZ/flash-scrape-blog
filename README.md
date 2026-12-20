# Flash Scrape Blog

Source of the Flash Scrape Blog: how-to guides for Flash Scrape's Apify actors, and dated comparisons of Apify Store actors for job data, leads, emails and Shopify.

- Site: https://zakriaz.github.io/flash-scrape-blog/
- All actors: https://apify.com/flash_scraper
- What each actor does: https://zakriaz.github.io/flash-scrape-blog/tools/

## Open-source clients

MIT-licensed Python clients and command-line tools for eight of the actors:

- [youtube-channel-email-scraper](https://github.com/ZAKRIAZ/youtube-channel-email-scraper): YouTube Email Scraper
- [linkedin-indeed-glassdoor-jobs-api](https://github.com/ZAKRIAZ/linkedin-indeed-glassdoor-jobs-api): Job Scraper API (LinkedIn, Indeed, Glassdoor)
- [linkedin-jobs-scraper](https://github.com/ZAKRIAZ/linkedin-jobs-scraper): LinkedIn Jobs Scraper
- [local-business-leads-scraper](https://github.com/ZAKRIAZ/local-business-leads-scraper): Local Business Leads
- [remote-jobs-api](https://github.com/ZAKRIAZ/remote-jobs-api): Remote Jobs Scraper
- [shopify-products-scraper](https://github.com/ZAKRIAZ/shopify-products-scraper): Shopify Scraper
- [app-store-scraper-api](https://github.com/ZAKRIAZ/app-store-scraper-api): Apple App Store Scraper
- [youtube-transcript-scraper](https://github.com/ZAKRIAZ/youtube-transcript-scraper): YouTube Transcript Scraper

## How the site is built

GitHub Pages builds it with Jekyll 3 (minima theme) from the `main` branch. Actor names and Store URLs on the cards and the `/tools/` page come from `_data/actors.json`, a snapshot of the public Apify Store API; `_data/tools.yml` holds the README-sourced facts and the fallback names.
