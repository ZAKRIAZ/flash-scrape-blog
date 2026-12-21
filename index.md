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
      <p class="lead">Ready-to-run scrapers <a href="https://apify.com/flash_scraper">on the Apify Store</a>. Type a search, get a clean table you can export or call from code.</p>
      <div class="hero-cta">
        <a class="btn btn-primary" href="#actors">Browse the scrapers</a>
        <a class="btn" href="#guides">Read the guides</a>
      </div>
    </div>
    <dl class="hero-stats" aria-label="Recorded runs">
      <div><dt>5.4 s</dt><dd>100 remote jobs from 9 boards</dd></div>
      <div><dt>2,312</dt><dd>Shopify products in 42 s</dd></div>
      <div><dt>49</dt><dd>creator emails from 3 niches</dd></div>
    </dl>
    <div class="works">
      <p>Send the rows to</p>
      <ul class="works-row">
        <li><a href="{{ '/mcp/' | relative_url }}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg><span>Claude</span></a></li>
        <li><a href="https://apify.com/integrations" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.8 16.8c.45 0 .6-.15.6-.6V15c0-1.8.6-2.4 2.4-2.4H9c1.8 0 2.4.6 2.4 2.4v1.2c0 .45.15.6.6.6s.6-.15.6-.6V15c0-1.8.6-2.4 2.4-2.4h1.2c1.8 0 2.4.6 2.4 2.4v1.2c0 .45.15.6.6.6s.6-.15.6-.6V15c0-1.8.6-2.4 2.4-2.4h1.2c.45 0 .6-.15.6-.6s-.15-.6-.6-.6h-1.2c-1.8 0-2.4-.6-2.4-2.4V7.8c0-.45-.15-.6-.6-.6s-.6.15-.6.6V9c0 1.8-.6 2.4-2.4 2.4H15c-1.8 0-2.4-.6-2.4-2.4V7.8c0-.45-.15-.6-.6-.6s-.6.15-.6.6V9c0 1.8-.6 2.4-2.4 2.4H7.8c-1.8 0-2.4-.6-2.4-2.4V7.8c0-.45-.15-.6-.6-.6s-.6.15-.6.6V9c0 1.8-.6 2.4-2.4 2.4H.6c-.45 0-.6.15-.6.6s.15.6.6.6h1.2c1.8 0 2.4.6 2.4 2.4v1.2c0 .45.15.6.6.6"/></svg><span>n8n</span></a></li>
        <li><a href="https://apify.com/integrations" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.38 3.498c-.27 0-.511.19-.566.465L9.85 18.986a.578.578 0 0 0 .453.678l4.095.826a.58.58 0 0 0 .682-.455l2.963-15.021a.578.578 0 0 0-.453-.678l-4.096-.826a.589.589 0 0 0-.113-.012zm-5.876.098a.576.576 0 0 0-.516.318L.062 17.697a.575.575 0 0 0 .256.774l3.733 1.877a.578.578 0 0 0 .775-.258l6.926-13.781a.577.577 0 0 0-.256-.776L7.762 3.658a.571.571 0 0 0-.258-.062zm11.74.115a.576.576 0 0 0-.576.576v15.426c0 .318.258.578.576.578h4.178a.58.58 0 0 0 .578-.578V4.287a.578.578 0 0 0-.578-.576Z"/></svg><span>Make</span></a></li>
        <li><a href="https://apify.com/integrations" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.157 0A4.151 4.151 0 0 0 0 4.161v15.678A4.151 4.151 0 0 0 4.157 24h15.682A4.152 4.152 0 0 0 24 19.839V4.161A4.152 4.152 0 0 0 19.839 0H4.157Zm10.61 8.761h.03a.577.577 0 0 1 .23.038.585.585 0 0 1 .201.124.63.63 0 0 1 .162.431.612.612 0 0 1-.162.435.58.58 0 0 1-.201.128.58.58 0 0 1-.23.042.529.529 0 0 1-.235-.042.585.585 0 0 1-.332-.328.559.559 0 0 1-.038-.235.613.613 0 0 1 .17-.431.59.59 0 0 1 .405-.162Zm2.853 1.572c.03.004.061.004.095.004.325-.011.646.064.937.219.238.144.431.355.552.609.128.279.189.582.185.888v.193a2 2 0 0 1 0 .219h-2.498c.003.227.075.45.204.642a.78.78 0 0 0 .646.265.714.714 0 0 0 .484-.136.642.642 0 0 0 .23-.318l.915.257a1.398 1.398 0 0 1-.28.537c-.14.159-.321.284-.521.355a2.234 2.234 0 0 1-.836.136 1.923 1.923 0 0 1-1.001-.245 1.618 1.618 0 0 1-.665-.703 2.221 2.221 0 0 1-.227-1.036 1.95 1.95 0 0 1 .48-1.398 1.9 1.9 0 0 1 1.3-.488Zm-9.607.023c.162.004.325.026.48.079.207.065.4.174.563.314.26.302.393.692.366 1.088v2.276H8.53l-.109-.711h-.065c-.064.163-.155.31-.272.439a1.122 1.122 0 0 1-.374.264 1.023 1.023 0 0 1-.453.083 1.334 1.334 0 0 1-.866-.264.965.965 0 0 1-.329-.801.993.993 0 0 1 .076-.431 1.02 1.02 0 0 1 .242-.363 1.478 1.478 0 0 1 1.043-.303h.952v-.181a.696.696 0 0 0-.136-.454.553.553 0 0 0-.438-.154.695.695 0 0 0-.378.086.48.48 0 0 0-.193.254l-.99-.144a1.26 1.26 0 0 1 .257-.563c.14-.174.321-.302.533-.378.261-.091.54-.136.82-.129.053-.003.106-.007.163-.007Zm4.384.007c.174 0 .347.038.506.114.182.083.34.211.458.374.257.423.377.911.351 1.406a2.53 2.53 0 0 1-.355 1.448 1.148 1.148 0 0 1-1.009.517c-.204 0-.401-.045-.582-.136a1.052 1.052 0 0 1-.48-.457 1.298 1.298 0 0 1-.114-.234h-.045l.004 1.784h-1.059v-4.713h.904l.117.805h.057c.068-.208.177-.401.328-.56a1.129 1.129 0 0 1 .843-.344h.076v-.004Zm7.559.084h.903l.113.805h.053a1.37 1.37 0 0 1 .235-.484.813.813 0 0 1 .313-.242.82.82 0 0 1 .39-.076h.234v1.051h-.401a.662.662 0 0 0-.313.008.623.623 0 0 0-.272.155.663.663 0 0 0-.174.26.683.683 0 0 0-.027.314v1.875h-1.054v-3.666Zm-17.515.003h3.262v.896L3.73 13.104l.034.113h1.973l.042.9H2.4v-.9l1.931-1.754-.045-.117H2.441v-.896Zm11.815 0h1.055v3.659h-1.055V10.45Zm3.443.684.019.016a.69.69 0 0 0-.351.045.756.756 0 0 0-.287.204c-.11.155-.174.336-.189.522h1.545c-.034-.526-.257-.787-.74-.787h.003Zm-5.718.163c-.026 0-.057 0-.083.004a.78.78 0 0 0-.31.053.746.746 0 0 0-.257.189 1.016 1.016 0 0 0-.204.695v.064c-.015.257.057.507.204.711a.634.634 0 0 0 .253.196.638.638 0 0 0 .314.061.644.644 0 0 0 .578-.265c.14-.223.204-.48.189-.74a1.216 1.216 0 0 0-.181-.711.677.677 0 0 0-.503-.257Zm-4.509 1.266a.464.464 0 0 0-.268.102.373.373 0 0 0-.114.276c0 .053.008.106.027.155a.375.375 0 0 0 .087.132.576.576 0 0 0 .397.11v.004a.863.863 0 0 0 .563-.182.573.573 0 0 0 .211-.457v-.14h-.903Z"/></svg><span>Zapier</span></a></li>
        <li><a href="https://apify.com/integrations" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.318 12.545H7.91v-1.909h3.41v1.91zM14.728 0v6h6l-6-6zm1.363 10.636h-3.41v1.91h3.41v-1.91zm0 3.273h-3.41v1.91h3.41v-1.91zM20.727 6.5v15.864c0 .904-.732 1.636-1.636 1.636H4.909a1.636 1.636 0 0 1-1.636-1.636V1.636C3.273.732 4.005 0 4.909 0h9.318v6.5h6.5zm-3.273 2.773H6.545v7.909h10.91v-7.91zm-6.136 4.636H7.91v1.91h3.41v-1.91z"/></svg><span>Google Sheets</span></a></li>
        <li><a href="https://apify.com/integrations" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"/></svg><span>Slack</span></a></li>
        <li><a href="https://apify.com/integrations" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.796 0a6.93 6.93 0 0 0-4.91 2.019L5.451 5.455l3.273 3.27 3.432-3.432a2.284 2.284 0 0 1 3.277 0 2.28 2.28 0 0 1 0 3.275L12 12.001l3.273 3.273 3.433-3.435c2.692-2.692 2.692-7.127 0-9.82A6.92 6.92 0 0 0 13.796 0m-5.07 8.728-3.433 3.434c-2.692 2.693-2.692 7.126 0 9.819A6.92 6.92 0 0 0 10.203 24a6.93 6.93 0 0 0 4.911-2.02l3.432-3.432-3.271-3.272-3.433 3.433a2.284 2.284 0 0 1-3.277 0 2.28 2.28 0 0 1 0-3.276L12 12z"/></svg><span>LangChain</span></a></li>
        <li><a href="{{ '/api/' | relative_url }}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088"/></svg><span>Python</span></a></li>
      </ul>
    </div>
  </div>
</section>

<section class="story" id="story" aria-labelledby="story-h">
  <div class="story-stage">
    <div class="story-head">
      <h2 id="story-h">From a page <em class="grad">to a row</em></h2>
      <p>One job posting becomes one row. Real values from the remote jobs run below, markup simplified</p>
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

<section class="lineup" id="actors" aria-labelledby="actors-h">
  <div class="section-head">
    <h2 id="actors-h">What <em class="grad">we run</em></h2>
    <p>{{ site.data.agent_actors | size }} actors on the Apify Store and the sites each one reads</p>
  </div>
  {%- comment %} Actor order and source order keep the wires from crossing; an actor or source missing from these lists is added at the end {% endcomment %}
  {%- assign wb_ids = "multi-jobboard-scraper,linkedin-jobs-scraper,remote-job-aggregator,creator-leads-scraper,youtube-transcript-scraper,shopify-store-scraper,local-business-leads" | split: "," -%}
  {%- assign wb_acts = "" | split: "" -%}
  {%- for id in wb_ids -%}{%- assign a = site.data.agent_actors | where: "id", id | first -%}{%- if a -%}{%- assign wb_acts = wb_acts | push: a -%}{%- endif -%}{%- endfor -%}
  {%- for a in site.data.agent_actors -%}{%- unless wb_ids contains a.id -%}{%- assign wb_acts = wb_acts | push: a -%}{%- endunless -%}{%- endfor -%}
  {%- assign wb_src = "Indeed,Glassdoor,LinkedIn,9 remote boards,TikTok,Instagram,YouTube,Shopify,OpenStreetMap" | split: "," -%}
  {%- assign wb_used = "" | split: "" -%}
  {%- for a in wb_acts -%}{%- for s in a.sources -%}{%- assign wb_used = wb_used | push: s -%}{%- unless wb_src contains s -%}{%- assign wb_src = wb_src | push: s -%}{%- endunless -%}{%- endfor -%}{%- endfor %}
  <div class="wb" data-wb>
    <ul class="wb-src" aria-hidden="true">
    {%- for s in wb_src %}{% if wb_used contains s %}
      <li class="wb-s" data-k="{{ s | downcase | replace: ' ', '-' }}"><span>{{ s }}</span><span class="wb-port"></span></li>
    {%- endif %}{% endfor %}
    </ul>
    <svg class="wb-svg" aria-hidden="true" focusable="false"></svg>
    <ul class="wb-acts">
    {%- for a in wb_acts %}
      {%- capture keys %}{% for s in a.sources %}{{ s | downcase | replace: ' ', '-' }} {% endfor %}{% endcapture %}
      <li><a class="wb-a" href="https://apify.com/flash_scraper/{{ a.id }}" rel="noopener" data-k="{{ keys | strip }}">
        <span class="wb-port" aria-hidden="true"></span>
        <span class="wb-main">
          <h3 class="wb-name">{{ a.name }}</h3>
          <span class="wb-ret">{{ a.returns }}</span>
          {%- if a.sources %}
          <span class="wb-from"><span class="vh">Reads from </span>{% for s in a.sources %}{% assign k = s | downcase %}<span class="chip">{% if site.data.source_icons[k] %}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="{{ site.data.source_icons[k] }}"/></svg>{% endif %}{{ s }}</span>{% unless forloop.last %}<span class="vh">, </span>{% endunless %}{% endfor %}<span class="vh">. Opens on the Apify Store</span></span>
          {%- endif %}
        </span>
        <svg class="wb-go" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a></li>
    {%- endfor %}
    </ul>
  </div>
  <p class="lu-note">The pricing tab on each actor's Store page is the authoritative price. See <a href="{{ "/tools/" | relative_url }}">what each actor does</a>, read <a href="{{ "/about/" | relative_url }}">how we write</a>, or follow new posts <a href="{{ "/feed.xml" | relative_url }}">via RSS</a>.</p>
</section>

<section class="tryit" id="live" aria-labelledby="live-h">
  <div class="section-head">
    <h2 id="live-h">Try it <em class="grad">live</em></h2>
    <p>NASA's latest 147 YouTube videos, pulled with the YouTube Transcript Scraper</p>
  </div>
  <form class="try-card" action="{{ '/nasa/' | relative_url }}" method="get" role="search">
    <div class="try-num"><b>380×</b><span>NASA said “moon”</span></div>
    <div class="try-right">
      <label class="try-box"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input name="q" type="search" placeholder="Type any word" autocomplete="off" spellcheck="false" aria-label="Search NASA video transcripts" required><button type="submit" class="btn btn-primary btn-sm">Search</button></label>
      <div class="try-chips">
        <a href="{{ '/nasa/?q=mars' | relative_url }}">mars <b>73</b></a>
        <a href="{{ '/nasa/?q=artemis' | relative_url }}">artemis <b>218</b></a>
        <a href="{{ '/nasa/?q=houston' | relative_url }}">houston <b>38</b></a>
        <a href="{{ '/nasa/?q=astronaut' | relative_url }}">astronaut <b>73</b></a>
        <a href="{{ '/nasa/?q=alien' | relative_url }}">alien <b>2</b></a>
      </div>
      <p class="try-foot">Every result jumps to the exact second in the video. <a href="https://apify.com/flash_scraper/youtube-transcript-scraper" rel="noopener">Run it on any channel</a></p>
    </div>
  </form>
</section>

<section class="runs" id="runs" aria-labelledby="runs-h">
  <div class="section-head">
    <h2 id="runs-h">Open a <em class="grad">recorded run</em></h2>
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
    <h2 id="demos-h">Watch <em class="grad">a run</em></h2>
    <p>Real runs recorded in the Apify Console: the input, Save &amp; start, then the results. Waiting time is sped up and labelled</p>
  </div>
  <div class="demo-grid">
    <div class="demo demo-wide">
      <video src="{{ "/assets/demo/creator.mp4" | relative_url }}" poster="{{ "/assets/demo/creator.webp" | relative_url }}" muted loop playsinline preload="none" width="1280" height="720" aria-label="A real YouTube Email Scraper run in the Apify Console: YouTube creators with business emails"></video>
      <button type="button" class="demo-sound" aria-pressed="false" aria-label="Turn sound on"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path class="w" d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13 3.5a6 6 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path class="x" d="m11 6 4 4m0-4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span>Sound</span></button>
      <div class="demo-body">
        <h3>YouTube creators with business emails</h3>
        <p>Search by niche and get channels that publish a business email, each with an email check</p>
        <a class="demo-link" href="https://apify.com/flash_scraper/creator-leads-scraper" rel="noopener">YouTube Email Scraper</a>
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
      <video src="{{ "/assets/demo/shopify.mp4" | relative_url }}" poster="{{ "/assets/demo/shopify.webp" | relative_url }}" muted loop playsinline preload="none" width="1280" height="720" aria-label="A real Shopify Scraper run in the Apify Console: a store's products with prices and variants"></video>
      <button type="button" class="demo-sound" aria-pressed="false" aria-label="Turn sound on"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor"/><path class="w" d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13 3.5a6 6 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path class="x" d="m11 6 4 4m0-4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span>Sound</span></button>


      <div class="demo-body">
        <h3>A Shopify store's full catalog</h3>
        <p>Products, prices, variants and stock from the store's public feed</p>
        <a class="demo-link" href="https://apify.com/flash_scraper/shopify-store-scraper" rel="noopener">Shopify Scraper</a>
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
    <h2 id="guides-h"><em class="grad">Guides</em></h2>
    <p><span class="num">{{ guides.size }}</span> guides with inputs you can run</p>
  </div>
  <ul class="gx">
  {%- for post in guides %}
    {%- assign sl = post.slug -%}{%- if sl contains 'job' or sl contains 'linkedin' or sl contains 'indeed' or sl contains 'glassdoor' or sl contains 'remote' or sl contains 'workday' -%}{%- assign tp = 'jobs' -%}{%- elsif sl contains 'youtube' or sl contains 'creator' or sl contains 'influencer' or sl contains 'tiktok' or sl contains 'instagram' -%}{%- assign tp = 'creators' -%}{%- elsif sl contains 'shopify' or sl contains 'amazon' or sl contains 'store' -%}{%- assign tp = 'stores' -%}{%- else -%}{%- assign tp = 'leads' -%}{%- endif -%}
    {%- assign gi = site.data.guide_inputs[post.slug] -%}
    {%- assign pa = site.data.post_actors[post.slug] | first -%}
    {%- assign act = site.data.agent_actors | where: "id", pa | first %}
    <li data-topic="{{ tp }}"><a class="gx-a" href="{{ post.url | relative_url }}">
      <span class="gx-in">{% if gi %}<code><span class="k">"{{ gi.key }}"</span><span class="p">: </span><span class="{{ gi.type }}">{{ gi.value | escape | replace: '[', '<span class="p">[</span>' | replace: ']', '<span class="p">]</span>' | replace: ', ', '<span class="p">, </span>' }}</span></code>{% endif %}{% if act %}<span class="gx-act">{{ act.name }}</span>{% endif %}</span>
      <span class="gx-body"><h3 class="gx-t">{{ post.title | escape }}</h3><span class="gx-d">{{ post.description | escape }}</span></span>
      <time class="gx-date" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %-d, %Y" }}</time>
    </a></li>
  {%- endfor %}
  </ul>
</section>

<section id="comparisons" aria-labelledby="comparisons-h">
  <div class="section-head">
    <h2 id="comparisons-h"><em class="grad">Comparisons</em></h2>
    <p><span class="num">{{ comparisons.size }}</span> dated comparisons of Apify Store actors</p>
  </div>
  <div class="cmpx" data-cmpx>
    <ul class="cmpx-list">
    {%- for post in comparisons %}
      {%- assign sl = post.slug -%}{%- if sl contains 'job' or sl contains 'linkedin' or sl contains 'indeed' or sl contains 'glassdoor' or sl contains 'remote' or sl contains 'workday' -%}{%- assign tp = 'jobs' -%}{%- elsif sl contains 'youtube' or sl contains 'creator' or sl contains 'influencer' or sl contains 'tiktok' or sl contains 'instagram' -%}{%- assign tp = 'creators' -%}{%- elsif sl contains 'shopify' or sl contains 'amazon' or sl contains 'store' -%}{%- assign tp = 'stores' -%}{%- else -%}{%- assign tp = 'leads' -%}{%- endif -%}
      {%- assign lb = site.data.leaderboards[post.slug] %}
      <li data-topic="{{ tp }}"><a class="cmpx-i" href="{{ post.url | relative_url }}" data-d="{{ post.date | date: '%b %-d, %Y' }}"{% if lb %} data-n="{{ lb.count }}" data-top="{{ lb.top | jsonify | escape }}"{% endif %}>
        <h3 class="cmpx-t">{{ post.title | remove: " on Apify in 2026, Compared" | remove: ", Compared" | escape }}</h3>
        <time class="cmpx-date" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %-d, %Y" }}</time>
        {%- if lb %}
        <span class="cmpx-lead" aria-hidden="true">Most used: <b>{{ lb.top[0].name | escape }}</b>, <span>{{ lb.top[0].label }} users</span></span>
        <span class="vh">{{ lb.count }} actors compared. Most used by total users: {% for r in lb.top %}{{ r.name | escape }}, {{ r.label }}{% unless forloop.last %}; {% endunless %}{% endfor %}</span>
        {%- else %}
        <span class="cmpx-lead">{{ post.description | escape }}</span>
        {%- endif %}
      </a></li>
    {%- endfor %}
      <li class="cmpx-ask"><a href="https://github.com/ZAKRIAZ/flash-scrape-blog/issues/new?title=Comparison%20request%3A%20&amp;body=Which%20scrapers%20or%20use%20case%20should%20we%20compare%3F" rel="noopener"><span class="cmpx-t">Request a comparison</span><span class="cmpx-ask-d">Name a use case or a set of Apify Store actors. We read the public Store data, date it and rank by users, the same way as these</span></a></li>
    </ul>
    <div class="cmpx-stage" aria-hidden="true">
      <a class="cmpx-card" href="#comparisons" tabindex="-1">
        <span class="cmpx-st"></span>
        <span class="cmpx-sub"></span>
        <span class="cmpx-rows">
          <span class="cmpx-r"><span class="cmpx-n"></span><span class="cmpx-u">users</span><span class="cmpx-nm"></span><span class="cmpx-bar"><i></i></span></span>
          <span class="cmpx-r"><span class="cmpx-n"></span><span class="cmpx-nm"></span><span class="cmpx-bar"><i></i></span></span>
          <span class="cmpx-r"><span class="cmpx-n"></span><span class="cmpx-nm"></span><span class="cmpx-bar"><i></i></span></span>
        </span>
        <span class="cmpx-go">Read the comparison</span>
      </a>
    </div>
  </div>
</section>


<script src="{{ "/assets/glyphs.js" | relative_url }}?v={{ site.time | date: "%s" }}" defer></script>
