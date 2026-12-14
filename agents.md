---
layout: page
title: Flash Scrape for AI agents
description: Give an AI agent job, lead, creator and Shopify data from Flash Scrape actors on Apify. Which actor fits which task, example prompts, llms.txt and costs.
permalink: /agents/
image: /assets/og/site.jpg
---
<div class="dev">
{% include dev_nav.html on="agents" %}

<p class="dev-lead">An AI agent can run any Flash Scrape actor as a tool and read the rows it returns. Connect it once through the <a href="{{ "/mcp/" | relative_url }}">Apify MCP server</a>, or call the <a href="{{ "/api/" | relative_url }}">Apify API</a> from your own code. Runs use your Apify account, and each actor's Pricing tab on its Store page is the authoritative price.</p>

<h2 id="pick">Which actor for which task</h2>
<div class="dev-cards">
{%- for a in site.data.agent_actors %}
  <article class="dev-card">
    <h3><a href="https://apify.com/flash_scraper/{{ a.id }}" rel="noopener">{{ a.name }}</a></h3>
    <p>{{ a.returns }}</p>
    {%- if a.sources %}<ul class="src-chips" aria-label="Reads from">{% for s in a.sources %}{% assign k = s | downcase %}<li>{% if site.data.source_icons[k] %}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="{{ site.data.source_icons[k] }}"/></svg>{% endif %}{{ s }}</li>{% endfor %}</ul>{% endif %}
    <p class="dev-prompt"><span>Try asking</span>“{{ a.prompt }}”</p>
    <code>flash_scraper/{{ a.id }}</code>
  </article>
{%- endfor %}
</div>

<h2 id="setup">Two ways to connect</h2>
<ol class="dev-steps">
  <li><b>MCP</b> for Claude Code, Cursor and other MCP clients: the agent picks the actor and fills its input itself. <a href="{{ "/mcp/" | relative_url }}">Build the config</a>.</li>
  <li><b>API</b> for scripts and backends: one HTTP request runs an actor and returns its rows. <a href="{{ "/api/" | relative_url }}">Copy a request</a>.</li>
</ol>

<h2 id="llms">llms.txt</h2>
<p>Point an agent at <a href="{{ "/llms.txt" | relative_url }}">llms.txt</a>. It lists every guide and comparison on this blog with a one-line summary and its date, in plain text an agent can read in one request.</p>

<h2 id="cost">What a run costs and what the agent can do</h2>
<ul>
  <li>Each run is billed to the Apify account that connects. The actor's Pricing tab shows the price per result for each plan.</li>
  <li>An agent only gets the tools you load. If you load only Flash Scrape actors, it can run only those.</li>
  <li>Every run shows up in your Apify Console under Runs, with its input, log and results.</li>
</ul>
</div>
