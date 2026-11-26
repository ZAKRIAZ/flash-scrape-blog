---
layout: default
---

# Flash Scrape Blog

Guides to the actors we build and maintain [on the Apify Store](https://apify.com/flash_scraper). Each post covers one job, such as collecting job postings, finding contact details for local businesses or building creator outreach lists, and includes an example input you can run.

We built every actor we write about. Facts come from each actor's README or from our own measurements, and the pricing tab on the actor's Store page is the authoritative price. Read [how we write]({{ "/about/" | relative_url }}).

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
