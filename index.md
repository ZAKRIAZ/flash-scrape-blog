---
layout: default
---
{%- assign comparisons = site.posts | where_exp: "p", "p.slug contains 'apify-2026'" -%}
{%- assign guides = "" | split: "" -%}
{%- for p in site.posts -%}{%- unless p.slug contains 'apify-2026' -%}{%- assign guides = guides | push: p -%}{%- endunless -%}{%- endfor -%}

<section class="scene" aria-labelledby="hero-h">
  <canvas class="glyphs" aria-hidden="true" data-logo="{{ "/assets/brand/logo_mark.png" | relative_url }}"></canvas>
  <div class="scene-inner">
    <div class="hero-text">
      <h1 id="hero-h">Job boards, creators and stores, <span class="dim">read into</span> clean rows</h1>
      <p class="lead">Flash Scrape builds and maintains actors <a href="https://apify.com/flash_scraper">on the Apify Store</a>. Guides show one actor doing one job, with an input you can run. Comparisons rank the most-used actors for a job by the users the public Apify Store API listed on a stated date, and mark ours as ours.</p>
      <div class="hero-cta">
        <a class="btn btn-primary" href="#guides">Read the guides</a>
        <a class="btn" href="#runs">Open a recorded run</a>
      </div>
    </div>
    <dl class="hero-stats">
      <div><dt>5.4 s</dt><dd>100 remote jobs from 9 boards</dd></div>
      <div><dt>2,312</dt><dd>Shopify products in 42 s</dd></div>
      <div><dt>49</dt><dd>creator emails from 3 niches</dd></div>
    </dl>
  </div>
</section>

<section class="runs" id="runs" aria-labelledby="runs-h">
  <div class="section-head">
    <h2 id="runs-h">Open a recorded run</h2>
    <p>Rows from real runs, emails masked</p>
  </div>
  <figure class="run" aria-label="Rows from recorded Flash Scrape runs">
    <div class="run-bar">
      <span class="run-dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <div class="run-tabs" role="tablist" aria-label="Recorded runs">
        {%- for run in site.data.hero_runs %}
        <button type="button" role="tab" id="tab-{{ run.id }}" aria-controls="panel-{{ run.id }}" aria-selected="{% if forloop.first %}true{% else %}false{% endif %}"{% unless forloop.first %} tabindex="-1"{% endunless %}>{{ run.tab }}</button>
        {%- endfor %}
      </div>
      <span class="run-state"><span class="live" aria-hidden="true"></span><span class="run-status">Run succeeded</span></span>
    </div>
    {%- for run in site.data.hero_runs %}
    <div class="run-panel" role="tabpanel" id="panel-{{ run.id }}" aria-labelledby="tab-{{ run.id }}"{% unless forloop.first %} hidden{% endunless %}>
      <div class="run-actor">flash_scraper / <b>{{ run.actor }}</b></div>
      <div class="run-head" aria-hidden="true">{% for h in run.head %}<span>{{ h }}</span>{% endfor %}</div>
      <ol class="run-rows">
        {%- for r in run.rows %}
        <li style="--i:{{ forloop.index0 }}"><span class="t">{{ r[0] }}</span><span class="c">{{ r[1] }}</span><span class="s">{{ r[2] }}</span>{% if run.tagcls %}<span class="b b-{{ r[3] | downcase }}">{{ r[3] }}</span>{% else %}<span class="c">{{ r[3] }}</span>{% endif %}</li>
        {%- endfor %}
      </ol>
      <div class="run-foot">
        {%- for f in run.foot %}<span><b data-count="{{ f[0] }}">{{ f[0] }}</b> {{ f[1] }}</span>{% endfor %}
        <span class="run-note">{{ run.note }}</span>
      </div>
    </div>
    {%- endfor %}
  </figure>
</section>

<section class="demos" aria-labelledby="demos-h">
  <div class="section-head">
    <h2 id="demos-h">Watch a run</h2>
    <p>Each one opens on the actor's public Apify Store page, then plays a real run. Emails masked</p>
  </div>
  <div class="demo-grid">
    <a class="demo demo-wide" href="https://apify.com/flash_scraper/creator-leads-scraper" rel="noopener">
      <video src="{{ "/assets/demo/creator.mp4" | relative_url }}" poster="{{ "/assets/demo/creator.jpg" | relative_url }}" autoplay muted loop playsinline preload="metadata" width="1280" height="720" aria-label="The Creator Leads Scraper Store page, then a real run: YouTube creators with business emails"></video>
      <div class="demo-body">
        <h3>YouTube creators with business emails</h3>
        <p>Search by niche and get channels that publish a business email, each with an email check</p>
        <span class="demo-link">Creator Leads Scraper</span>
      </div>
    </a>
    <a class="demo" href="https://apify.com/flash_scraper/remote-job-aggregator" rel="noopener">
      <video src="{{ "/assets/demo/remote.mp4" | relative_url }}" poster="{{ "/assets/demo/remote.jpg" | relative_url }}" autoplay muted loop playsinline preload="metadata" width="1280" height="720" aria-label="The Remote Jobs Scraper Store page, then a real run: jobs from 9 remote job boards"></video>
      <div class="demo-body">
        <h3>Remote jobs from 9 boards</h3>
        <p>One run, one deduplicated feed, only new jobs on repeat runs</p>
        <span class="demo-link">Remote Jobs Scraper</span>
      </div>
    </a>
    <a class="demo" href="https://apify.com/flash_scraper/shopify-store-scraper" rel="noopener">
      <video src="{{ "/assets/demo/shopify.mp4" | relative_url }}" poster="{{ "/assets/demo/shopify.jpg" | relative_url }}" autoplay muted loop playsinline preload="metadata" width="1280" height="720" aria-label="The Shopify Store Scraper Store page, then a real run: a store's products with prices and variants"></video>
      <div class="demo-body">
        <h3>A Shopify store's full catalog</h3>
        <p>Products, prices, variants and stock from the store's public feed</p>
        <span class="demo-link">Shopify Store Scraper</span>
      </div>
    </a>
  </div>
</section>

<section id="guides" aria-labelledby="guides-h">
  <div class="section-head">
    <h2 id="guides-h">Guides</h2>
    <p><span class="num">{{ guides.size }}</span> guides with inputs you can run</p>
  </div>
  <ul class="guide-grid">
  {%- for post in guides %}
    <li><a class="guide" href="{{ post.url | relative_url }}">
      <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %-d, %Y" }}</time>
      <h3>{{ post.title | escape }}</h3>
      <p>{{ post.description | escape }}</p>
      <span class="read">Read the guide</span>
    </a></li>
  {%- endfor %}
  </ul>
</section>

<section id="comparisons" aria-labelledby="comparisons-h">
  <div class="section-head">
    <h2 id="comparisons-h">Comparisons</h2>
    <p><span class="num">{{ comparisons.size }}</span> dated comparisons of Apify Store actors</p>
  </div>
  <ol class="ledger">
  {%- for post in comparisons %}
    <li><a href="{{ post.url | relative_url }}">
      <time class="l-date" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %-d, %Y" }}</time>
      <span class="l-main"><span class="l-title">{{ post.title | escape }}</span><span class="l-desc">{{ post.description | escape }}</span></span>
      <svg class="l-go" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </a></li>
  {%- endfor %}
  </ol>
</section>

<section class="closing">
  <h2>Prices live on the Store page</h2>
  <p>The pricing tab on each actor's Store page is the authoritative price. Read <a href="{{ "/about/" | relative_url }}">how we write</a>, or follow new posts <a href="{{ "/feed.xml" | relative_url }}">via RSS</a>.</p>
  <a class="btn btn-primary" href="https://apify.com/flash_scraper" rel="noopener">Open Flash Scrape on Apify</a>
</section>

<script src="{{ "/assets/glyphs.js" | relative_url }}" defer></script>
