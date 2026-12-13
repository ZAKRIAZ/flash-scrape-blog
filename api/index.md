---
layout: page
title: Flash Scrape API examples
description: Run Flash Scrape actors through the Apify API. Pick an actor and a language, copy a working request with real inputs, and get rows back as JSON or CSV.
permalink: /api/
image: /assets/og/site.jpg
---
<div class="dev">
{% include dev_nav.html on="api" %}

<p class="dev-lead">One HTTP request runs an actor and returns its rows. Every request needs your Apify token in an <code>Authorization: Bearer</code> header; find it in the Apify Console under Settings, then API &amp; Integrations. Runs are billed to that account.</p>

<section class="api-builder" aria-labelledby="ab-h">
  <h2 id="ab-h">Copy a request</h2>
  <div class="api-row">
    <label class="api-sel"><span>Actor</span>
      <select id="api-actor">
      {%- for a in site.data.agent_actors %}
        <option value="{{ a.id }}" data-input='{{ a.input }}' data-py='{{ a.py }}'>{{ a.name }}</option>
      {%- endfor %}
      </select>
    </label>
    <div class="seg" role="tablist" aria-label="Language">
      <button type="button" role="tab" aria-selected="true" data-l="curl">cURL</button>
      <button type="button" role="tab" aria-selected="false" data-l="py">Python</button>
      <button type="button" role="tab" aria-selected="false" data-l="js">JavaScript</button>
    </div>
  </div>
  <p class="mcp-where" id="api-where">Set APIFY_TOKEN in your shell first.</p>
<div class="language-bash highlighter-rouge"><div class="highlight"><pre class="highlight"><code id="api-out"></code></pre></div></div>
  <p class="api-note" id="api-note"></p>
</section>

<h2 id="endpoints">The three calls you need</h2>
<div class="api-calls">
  <div><h3>Run and wait</h3><code>POST /v2/acts/flash_scraper~&lt;actor&gt;/run-sync-get-dataset-items</code><p>For runs that finish within 300 seconds. The rows come back in the response.</p></div>
  <div><h3>Start a run</h3><code>POST /v2/acts/flash_scraper~&lt;actor&gt;/runs</code><p>For longer runs. Returns the run at once, with its <code>id</code> and <code>defaultDatasetId</code>.</p></div>
  <div><h3>Get the rows</h3><code>GET /v2/datasets/&lt;datasetId&gt;/items?format=csv</code><p>After a run. <code>format</code> can be json, jsonl, csv, xlsx, xml, html or rss.</p></div>
</div>

<h2 id="notes">Good to know</h2>
<ul>
  <li>If a run-and-wait request passes 300 seconds, the request times out but the run keeps going. Get its rows later from the run's dataset.</li>
  <li>Add <code>?format=csv</code> to run-and-wait to get a CSV instead of JSON.</li>
  <li>Any input field you leave out uses the actor's default. Each actor's Store page lists every field on its Input tab.</li>
  <li>The official clients are <code>pip install apify-client</code> and <code>npm install apify-client</code>. Full reference: <a href="https://docs.apify.com/api/v2" rel="noopener">Apify API docs</a>.</li>
</ul>
</div>
