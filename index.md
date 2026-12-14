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
    <dl class="hero-stats" aria-label="Recorded runs">
      <div><dt>5.4 s</dt><dd>100 remote jobs from 9 boards</dd></div>
      <div><dt>2,312</dt><dd>Shopify products in 42 s</dd></div>
      <div><dt>49</dt><dd>creator emails from 3 niches</dd></div>
    </dl>
  </div>
</section>

<section class="story" id="story" aria-labelledby="story-h">
  <div class="story-stage">
    <div class="story-head">
      <h2 id="story-h">From a page to a row</h2>
      <p>Scroll to watch one job posting become one row. The values are row 2 of the remote jobs run below; the markup is simplified.</p>
    </div>
    <div class="story-grid">
      <figure class="sp sp-html" aria-label="Simplified page markup">
        <figcaption><span class="dot"></span>Page markup</figcaption>
<pre><code><span class="n">&lt;div class="listing" data-id="88213"&gt;</span>
<span class="n">  &lt;script&gt;track("view")&lt;/script&gt;</span>
  &lt;h2 class="job-title"&gt;<mark data-f="1">Customer Service Representative</mark>&lt;/h2&gt;
<span class="n">  &lt;img srcset="logo@2x.png 2x"&gt;</span>
  &lt;a class="co" href="/c/shyftoff"&gt;<mark data-f="2">ShyftOff</mark>&lt;/a&gt;
<span class="n">  &lt;span class="ad"&gt;Sponsored&lt;/span&gt;</span>
  &lt;span class="pay"&gt;<mark data-f="3">$14-$20/hour</mark>&lt;/span&gt;
<span class="n">  &lt;div class="share"&gt;…&lt;/div&gt;</span>
  &lt;meta name="source" content="<mark data-f="4">Remotive</mark>"&gt;
<span class="n">&lt;/div&gt;</span></code></pre>
        <span class="sp-beam" aria-hidden="true"></span>
      </figure>
      <figure class="sp sp-json" aria-label="The clean record">
        <figcaption><span class="dot"></span>Clean record</figcaption>
<pre><code>{
  <span class="jl" data-f="1">"title": "Customer Service Representative",</span>
  <span class="jl" data-f="2">"company": "ShyftOff",</span>
  <span class="jl" data-f="3">"salary": "$14-$20/hour",</span>
  <span class="jl" data-f="4">"board": "Remotive"</span>
}</code></pre>
      </figure>
      <figure class="sp sp-table" aria-label="Your table">
        <figcaption><span class="dot"></span>Your table</figcaption>
        <div class="st">
          <div class="st-r st-h"><span>Title</span><span>Company</span><span>Salary</span><span>Board</span></div>
          <div class="st-r"><span>Senior Brand Manager</span><span>Ergomed</span><span>–</span><span>RemoteOK</span></div>
          <div class="st-r st-new"><span data-f="1">Customer Service Representative</span><span data-f="2">ShyftOff</span><span data-f="3">$14-$20/hour</span><span data-f="4">Remotive</span></div>
        </div>
        <p class="st-done" data-f="5">1 row added · noise dropped: script, image, ad, share box</p>
      </figure>
    </div>
    <div class="story-steps" aria-hidden="true"><span data-s="1">Find the fields</span><span data-s="2">Drop the noise</span><span data-s="3">Write the record</span><span data-s="4">Add the row</span></div>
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
    <p>Real runs recorded in the Apify Console: the input, Save &amp; start, then the results. Waiting time is sped up and labelled</p>
  </div>
  <div class="demo-grid">
    <div class="demo demo-wide">
      <video src="{{ "/assets/demo/creator.mp4" | relative_url }}" poster="{{ "/assets/demo/creator.webp" | relative_url }}" muted loop playsinline preload="none" width="1280" height="720" aria-label="A real Creator Leads Scraper run in the Apify Console: YouTube creators with business emails"></video>
      <button type="button" class="demo-sound" aria-pressed="false" aria-label="Turn sound on"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path class="w" d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13 3.5a6 6 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path class="x" d="m11 6 4 4m0-4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span>Sound</span></button>
      <div class="demo-body">
        <h3>YouTube creators with business emails</h3>
        <p>Search by niche and get channels that publish a business email, each with an email check</p>
        <a class="demo-link" href="https://apify.com/flash_scraper/creator-leads-scraper" rel="noopener">Creator Leads Scraper</a>
      </div>
    </div>
    <div class="demo">
      <video src="{{ "/assets/demo/remote.mp4" | relative_url }}" poster="{{ "/assets/demo/remote.webp" | relative_url }}" muted loop playsinline preload="none" width="1280" height="720" aria-label="A real Remote Jobs Scraper run in the Apify Console: jobs from 9 remote job boards"></video>
      <button type="button" class="demo-sound" aria-pressed="false" aria-label="Turn sound on"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path class="w" d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13 3.5a6 6 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path class="x" d="m11 6 4 4m0-4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span>Sound</span></button>
      <div class="demo-body">
        <h3>Remote jobs from 9 boards</h3>
        <p>One run, one deduplicated feed, only new jobs on repeat runs</p>
        <a class="demo-link" href="https://apify.com/flash_scraper/remote-job-aggregator" rel="noopener">Remote Jobs Scraper</a>
      </div>
    </div>
    <div class="demo">
      <video src="{{ "/assets/demo/shopify.mp4" | relative_url }}" poster="{{ "/assets/demo/shopify.webp" | relative_url }}" muted loop playsinline preload="none" width="1280" height="720" aria-label="A real Shopify Store Scraper run in the Apify Console: a store's products with prices and variants"></video>
      <button type="button" class="demo-sound" aria-pressed="false" aria-label="Turn sound on"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path class="w" d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13 3.5a6 6 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path class="x" d="m11 6 4 4m0-4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span>Sound</span></button>


      <div class="demo-body">
        <h3>A Shopify store's full catalog</h3>
        <p>Products, prices, variants and stock from the store's public feed</p>
        <a class="demo-link" href="https://apify.com/flash_scraper/shopify-store-scraper" rel="noopener">Shopify Store Scraper</a>
      </div>
    </div>
  </div>
</section>

<nav class="topics" aria-label="Filter guides and comparisons by topic">
  <span class="topics-label">Topic</span>
  <button type="button" aria-pressed="true" data-t="all">All</button>
  <button type="button" aria-pressed="false" data-t="jobs">Jobs</button>
  <button type="button" aria-pressed="false" data-t="leads">Leads and emails</button>
  <button type="button" aria-pressed="false" data-t="creators">Creators</button>
  <button type="button" aria-pressed="false" data-t="stores">Stores</button>
</nav>

<section id="guides" aria-labelledby="guides-h">
  <div class="section-head">
    <h2 id="guides-h">Guides</h2>
    <p><span class="num">{{ guides.size }}</span> guides with inputs you can run</p>
  </div>
  <ul class="guide-grid">
  {%- for post in guides %}
    {%- assign sl = post.slug -%}{%- if sl contains 'job' or sl contains 'linkedin' or sl contains 'indeed' or sl contains 'glassdoor' or sl contains 'remote' or sl contains 'workday' -%}{%- assign tp = 'jobs' -%}{%- elsif sl contains 'youtube' or sl contains 'creator' or sl contains 'influencer' or sl contains 'tiktok' or sl contains 'instagram' -%}{%- assign tp = 'creators' -%}{%- elsif sl contains 'shopify' or sl contains 'amazon' or sl contains 'store' -%}{%- assign tp = 'stores' -%}{%- else -%}{%- assign tp = 'leads' -%}{%- endif -%}
    <li data-topic="{{ tp }}"><a class="guide" href="{{ post.url | relative_url }}">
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
  <ol class="cmp-grid">
  {%- for post in comparisons %}
    {%- assign sl = post.slug -%}{%- if sl contains 'job' or sl contains 'linkedin' or sl contains 'indeed' or sl contains 'glassdoor' or sl contains 'remote' or sl contains 'workday' -%}{%- assign tp = 'jobs' -%}{%- elsif sl contains 'youtube' or sl contains 'creator' or sl contains 'influencer' or sl contains 'tiktok' or sl contains 'instagram' -%}{%- assign tp = 'creators' -%}{%- elsif sl contains 'shopify' or sl contains 'amazon' or sl contains 'store' -%}{%- assign tp = 'stores' -%}{%- else -%}{%- assign tp = 'leads' -%}{%- endif -%}
    {%- assign lb = site.data.leaderboards[post.slug] -%}
    <li data-topic="{{ tp }}"><a class="cmp" href="{{ post.url | relative_url }}">
      <span class="cmp-meta"><span class="cmp-tp">{% case tp %}{% when 'jobs' %}Jobs{% when 'creators' %}Creators{% when 'stores' %}Stores{% else %}Leads and emails{% endcase %}</span><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %-d, %Y" }}</time>{% if lb %}<span>{{ lb.count }} actors</span>{% endif %}</span>
      <h3 class="cmp-title">{{ post.title | remove: " on Apify in 2026, Compared" | remove: ", Compared" | escape }}</h3>
      {%- if lb %}
      <span class="cmp-board" aria-label="Most used by total Apify users on {{ post.date | date: '%b %-d, %Y' }}">
        <span class="cmp-cap">Most used, total users</span>
        {%- for r in lb.top %}
        <span class="cmp-row"><span class="cmp-rank">{{ forloop.index }}</span><span class="cmp-name">{{ r.name | escape }}</span><span class="cmp-n">{{ r.label }}</span><span class="cmp-bar" style="--p:{{ r.pct }}%"></span></span>
        {%- endfor %}
      </span>
      {%- else %}
      <span class="cmp-desc">{{ post.description | escape }}</span>
      {%- endif %}
      <span class="cmp-go">Read the comparison <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </a></li>
  {%- endfor %}
  </ol>
</section>

<section class="closing">
  <h2>Prices live on the Store page</h2>
  <p>The pricing tab on each actor's Store page is the authoritative price. Read <a href="{{ "/about/" | relative_url }}">how we write</a>, or follow new posts <a href="{{ "/feed.xml" | relative_url }}">via RSS</a>.</p>
  <a class="btn btn-primary" href="https://apify.com/flash_scraper" rel="noopener">Open Flash Scrape on Apify</a>
</section>

<script src="{{ "/assets/glyphs.js" | relative_url }}?v={{ site.time | date: "%s" }}" defer></script>
