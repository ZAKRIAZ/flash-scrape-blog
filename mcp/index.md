---
layout: page
title: Flash Scrape MCP server setup
description: Load Flash Scrape actors as MCP tools through the hosted Apify MCP server. Pick actors, pick your client, copy the config for Claude Code, Cursor or any MCP client.
permalink: /mcp/
image: /assets/og/site.jpg
---
<div class="dev">
{% include dev_nav.html on="mcp" %}

<p class="dev-lead">Apify runs a hosted MCP server at <code>https://mcp.apify.com</code>. Its <code>tools</code> parameter picks which actors it loads, and each actor becomes its own tool, named <code>flash_scraper--&lt;actor&gt;</code>. Pick what you need and copy the config.</p>

<section class="mcp-builder" aria-labelledby="b-h">
  <h2 id="b-h">Build your config</h2>
  <fieldset class="mcp-pick">
    <legend>1. Actors to load</legend>
    {%- for a in site.data.agent_actors %}
    <label><input type="checkbox" value="flash_scraper/{{ a.id }}"{% if forloop.index <= 3 or a.id == "shopify-store-scraper" %} checked{% endif %}><span><b>{{ a.name }}</b><small>{{ a.returns }}</small></span></label>
    {%- endfor %}
    <label class="mcp-extra"><input type="checkbox" value="actors,docs" id="mcp-discovery"><span><b>Also load Apify's search and docs tools</b><small>Lets the agent find and run other Store actors too</small></span></label>
  </fieldset>
  <fieldset class="mcp-auth">
    <legend>2. Sign-in</legend>
    <label><input type="radio" name="auth" value="oauth" checked><span><b>Sign in with Apify</b><small>Your browser opens on first connect. No token in the config</small></span></label>
    <label><input type="radio" name="auth" value="token"><span><b>API token</b><small>Sends <code>Authorization: Bearer</code> with your Apify token</small></span></label>
  </fieldset>
  <div class="mcp-client">
    <p class="mcp-legend">3. Your client</p>
    <div class="seg" role="tablist" aria-label="MCP client">
      <button type="button" role="tab" aria-selected="true" data-c="claude">Claude Code</button>
      <button type="button" role="tab" aria-selected="false" data-c="cursor">Cursor</button>
      <button type="button" role="tab" aria-selected="false" data-c="json">Any MCP client</button>
      <button type="button" role="tab" aria-selected="false" data-c="url">Server URL</button>
    </div>
    <p class="mcp-where" id="mcp-where">Run this in your terminal.</p>
<div class="language-bash highlighter-rouge"><div class="highlight"><pre class="highlight"><code id="mcp-out">claude mcp add --transport http flash-scrape "https://mcp.apify.com?tools=flash_scraper/multi-jobboard-scraper,flash_scraper/remote-job-aggregator,flash_scraper/linkedin-jobs-scraper,flash_scraper/shopify-store-scraper"</code></pre></div></div>
    <p class="mcp-tools">Tools your agent gets: <span id="mcp-names"></span></p>
  </div>
</section>

<h2 id="how">How it works</h2>
<ul>
  <li>The <code>tools</code> parameter replaces the server's default tool set, so list everything you want. Without it, the server loads Apify's own default tools instead of ours.</li>
  <li>Sign in with Apify uses OAuth: on first connection your browser opens so you can sign in and approve access. With a token, keep it out of shared files.</li>
  <li>If you use the Apify CLI, <code>apify mcp install cursor</code> writes a config for you.</li>
  <li>Apify's own <a href="https://mcp.apify.com/" rel="noopener">MCP configurator</a> and <a href="https://docs.apify.com/platform/integrations/mcp" rel="noopener">MCP docs</a> cover more clients.</li>
</ul>

<h2 id="first">A first prompt to try</h2>
<p>After connecting, ask your agent in plain words. It picks the tool and fills the input:</p>
<ul class="dev-prompts">
{%- for a in site.data.agent_actors limit: 4 %}
  <li>“{{ a.prompt }}”</li>
{%- endfor %}
</ul>
</div>
