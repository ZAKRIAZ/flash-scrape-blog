---
layout: default
---

# Flash Scrape Blog

Flash Scrape builds and maintains actors [on the Apify Store](https://apify.com/flash_scraper). This blog has two kinds of posts. How-to guides cover one of our actors for one job, such as collecting job postings, finding contact details for local businesses or building creator outreach lists, and include an example input you can run. Comparisons pick the most-used actors for a job from several publishers, by the total users the public Apify Store API listed on the date each post gives, and mark our own actors as ours.

The pricing tab on each actor's Store page is the authoritative price. Read [how we write]({{ "/about/" | relative_url }}).

## Latest guides

<ul class="post-list">
{%- for post in site.posts %}
<li>
<span class="post-meta">{{ post.date | date: "%b %-d, %Y" }}</span>
<h3><a class="post-link" href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
<p>{{ post.description | escape }}</p>
</li>
{%- endfor %}
{%- if site.posts.size == 0 %}
<li>No guides yet.</li>
{%- endif %}
</ul>

<p class="rss-subscribe">Subscribe <a href="{{ "/feed.xml" | relative_url }}">via RSS</a>.</p>
