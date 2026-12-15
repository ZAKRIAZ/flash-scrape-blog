---
layout: dev
title: Flash Scrape for AI agents
description: Give an AI agent job, lead, creator and Shopify data from Flash Scrape actors on Apify. Which actor fits which task, example prompts, llms.txt and costs.
permalink: /agents/
image: /assets/og/site.jpg
dev: agents
heading: Give your AI agent
heading_em: clean web data
lead: 'An AI agent can run any Flash Scrape actor as a tool and read the rows it returns. Connect it once through the <a href="/flash-scrape-blog/mcp/">Apify MCP server</a>, or call the <a href="/flash-scrape-blog/api/">Apify API</a> from your own code. Runs use your Apify account, and each actor''s Pricing tab on its Store page is the authoritative price.'
---
<section class="dv-sec" aria-labelledby="pick">
  <div class="dv-sec-head"><h2 id="pick">Which actor for <em class="grad">which task</em></h2><p>Ask in plain words. The agent picks the tool and fills the input</p></div>
  <div class="ag-grid">
  {%- for a in site.data.agent_actors %}
    <article class="ag" data-k="{{ a.id }}">
      <div class="ag-top">
        <span class="ag-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{% include dv_icon.html n=a.id %}</svg></span>
        {%- if a.sources %}<ul class="src-chips" aria-label="Reads from">{% for s in a.sources %}{% assign k = s | downcase %}<li>{% if site.data.source_icons[k] %}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="{{ site.data.source_icons[k] }}"/></svg>{% endif %}{{ s }}</li>{% endfor %}</ul>{% endif %}
      </div>
      <h3><a href="https://apify.com/flash_scraper/{{ a.id }}" rel="noopener">{{ a.name }}</a></h3>
      <p class="ag-ret">{{ a.returns }}</p>
      <div class="ag-chat"><span class="ag-av" aria-hidden="true">you</span><p class="ag-ask"><span>Try asking</span>{{ a.prompt }}</p></div>
      <button type="button" class="ag-id" data-copy="flash_scraper/{{ a.id }}" aria-label="Copy actor ID flash_scraper/{{ a.id }}"><code>flash_scraper/{{ a.id }}</code><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5" rx="2"/><path d="M3 10.5V3.8A1.3 1.3 0 0 1 4.3 2.5H11"/></svg></button>
    </article>
  {%- endfor %}
  </div>
</section>

<section class="dv-sec" aria-labelledby="setup">
  <div class="dv-sec-head"><h2 id="setup">Two ways <em class="grad">to connect</em></h2><p>Same actors, same rows</p></div>
  <div class="cx-grid">
    <a class="cx" href="{{ "/mcp/" | relative_url }}">
      <span class="cx-head"><span class="cx-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{% include dv_icon.html n="plug" %}</svg></span><span class="cx-tag">MCP</span></span>
      <h3>For Claude Code, Cursor and other MCP clients</h3>
      <p>The agent picks the actor and fills its input itself.</p>
      <code class="cx-code">claude mcp add --transport http flash-scrape "https://mcp.apify.com?tools=…"</code>
      <span class="cx-go">Build the config →</span>
    </a>
    <a class="cx" href="{{ "/api/" | relative_url }}">
      <span class="cx-head"><span class="cx-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{% include dv_icon.html n="code" %}</svg></span><span class="cx-tag">API</span></span>
      <h3>For scripts and backends</h3>
      <p>One HTTP request runs an actor and returns its rows.</p>
      <code class="cx-code">POST /v2/acts/flash_scraper~&lt;actor&gt;/run-sync-get-dataset-items</code>
      <span class="cx-go">Copy a request →</span>
    </a>
  </div>
</section>

<section class="dv-sec" aria-labelledby="cost">
  <div class="dv-sec-head"><h2 id="cost">What a run costs and <em class="grad">what the agent can do</em></h2></div>
  <ul class="tiles">
    <li><span class="tl-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{% include dv_icon.html n="wallet" %}</svg></span><b>Billed to your account</b>Each run is billed to the Apify account that connects. The actor's Pricing tab shows the price per result for each plan.</li>
    <li><span class="tl-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{% include dv_icon.html n="shield" %}</svg></span><b>Only the tools you load</b>If you load only Flash Scrape actors, the agent can run only those.</li>
    <li><span class="tl-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{% include dv_icon.html n="eye" %}</svg></span><b>Every run is visible</b>Each run shows up in your Apify Console under Runs, with its input, log and results.</li>
  </ul>
</section>

<section class="dv-sec llms" aria-labelledby="llms">
  <span class="tl-ic big" aria-hidden="true"><svg viewBox="0 0 24 24">{% include dv_icon.html n="doc" %}</svg></span>
  <div class="llms-t"><h2 id="llms">llms.txt</h2>
  <p>Point an agent at <a href="{{ "/llms.txt" | relative_url }}">llms.txt</a>. It lists every guide and comparison on this blog with a one-line summary and its date, in plain text an agent can read in one request.</p></div>
  <a class="btn" href="{{ "/llms.txt" | relative_url }}">Open llms.txt</a>
</section>
