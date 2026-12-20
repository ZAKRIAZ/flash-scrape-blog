---
layout: post
title: "YouTube Transcripts for RAG and AI Agents: Text, SRT and Chunks"
title_em: "for RAG and AI Agents"
description: "Get YouTube transcripts for a video, channel, playlist or search as text, timestamped segments, SRT or VTT, with LLM-ready chunks that link back to the second they start."
image: /assets/og/youtube-transcripts-for-rag-ai-agents.jpg
date: 2026-12-19
tags: [youtube, transcripts, rag, ai-agents, mcp, apify]
faq:
  - q: "Does it transcribe videos that have no captions?"
    a: "No. It reads the captions YouTube already has, human-made or auto-generated, and does not transcribe audio. A video without captions gets a no_captions row and is not charged. In our 2026-12-19 test those were mostly music, ASMR and no-talking videos."
  - q: "Can I get the transcript of a whole channel or playlist?"
    a: "Yes. Put a channel URL or @handle, a playlist URL or search keywords in the same run as single videos. maxVideosPerSource sets how many videos each source gives, and maxVideos caps the whole run."
  - q: "Which languages work?"
    a: "Every language YouTube has captions for. List your preferences in languages, in order. Human-made captions come first and auto-generated ones are the fallback. With languageFallback on, a video with none of your languages returns its own track and language_note says so."
  - q: "Do I need a YouTube API key or my own proxy?"
    a: "No. There is no login, cookie or API key. YouTube refuses most caption requests from cloud servers, so the actor sends them through Apify's residential proxy by default, and that cost is part of the price per transcript."
  - q: "What am I charged for?"
    a: "One event per delivered transcript. Rows for videos without captions, private or deleted videos, live streams still in progress, refused requests and invalid links are never charged. The price per plan is on the Store page's Pricing tab."
---

This guide shows developers and AI builders how to pull YouTube transcripts into an LLM, a vector database or an agent with [YouTube Transcript Scraper](https://apify.com/flash_scraper/youtube-transcript-scraper), an actor on the Apify Store.

**Disclosure:** we are Flash Scrape, and we built and maintain YouTube Transcript Scraper, so read this as a vendor guide and compare other tools before you choose. Every figure below comes from our own test runs on 2026-12-19.

## How do you get a YouTube transcript for an AI pipeline?

Read the caption track YouTube already shows in its player, then cut it into pieces your model can handle. YouTube Transcript Scraper does both in one run: give it a video URL and it returns the transcript as plain text plus timestamped segments, and with `chunkSize` set it also returns chunks with a start time and a link to that second of the video.

```json
{
  "urls": ["https://www.youtube.com/watch?v=aircAruvnKk"],
  "languages": ["en"],
  "outputFormats": ["text", "segments"],
  "chunkSize": 1500
}
```

Each row carries the video's title, channel, publish date, views, duration and description next to the text, so a model can cite where an answer came from.

## What does a transcript row look like?

This is part of a real row from a test run on 2026-12-19, for the first video ever uploaded to YouTube:

```json
{
  "video_id": "jNQXAC9IVRw",
  "title": "Me at the zoo",
  "channel_name": "jawed",
  "language": "en",
  "is_auto_generated": false,
  "transcript": "All right, so here we are, in front of the elephants the cool thing about these guys is that they have really... really really long trunks and that's cool (baaaaaaaaaaahhh!!) and that's pretty much all there is to say",
  "segments": [
    {"start": 1.2, "duration": 2.16, "text": "All right, so here we are, in front of the elephants"},
    {"start": 5.318, "duration": 2.656, "text": "the cool thing about these guys is that they have really..."}
  ],
  "chunks": [
    {"index": 0, "start": 1.2, "end": 18.881, "start_hms": "0:01", "chars": 217,
     "url": "https://www.youtube.com/watch?v=jNQXAC9IVRw&t=1s"}
  ],
  "word_count": 39,
  "status": "ok"
}
```

The `chunks` text is left out above for length. Every row has the same columns, and `status` says what happened to that video.

## Which output format should you pick?

Pick by where the text goes next. `outputFormats` takes any combination of these five:

| Format | Column | Use it for |
|---|---|---|
| `text` | `transcript` | Summaries, prompts, full-text search |
| `segments` | `segments` | Timestamped JSON for your own chunking or highlights |
| `timestamped_text` | `transcript_timestamped` | `[m:ss]` lines a person can read |
| `srt` | `srt` | Video editors and subtitle tools |
| `vtt` | `vtt` | Web players |

For RAG, `chunkSize` usually matters more than the format. Chunks are cut between caption lines, so a line is never split in two, and `chunkOverlap` repeats the last lines of one chunk at the start of the next. A chunk's `url` opens the video at the moment it starts, which gives an agent a source link for free.

## Can you get transcripts for a whole channel, playlist or search?

Yes. `urls` takes videos, channel URLs or `@handles`, and playlist URLs in the same list, and `searchKeywords` adds YouTube searches. Channels can read the `videos`, `shorts` or `streams` tab with `channelTabs`.

```json
{
  "urls": ["@3blue1brown", "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi"],
  "searchKeywords": ["vector database tutorial"],
  "maxVideosPerSource": 10,
  "maxVideos": 50,
  "chunkSize": 2000,
  "chunkOverlap": 200
}
```

Duplicates across sources are removed, so a video found by both the channel and the search ships once.

## How do you call it from Python, an agent or n8n?

**Python**, with the `apify-client` package:

```python
from apify_client import ApifyClient

client = ApifyClient("<APIFY_TOKEN>")
run = client.actor("flash_scraper/youtube-transcript-scraper").call(run_input={
    "urls": ["https://www.youtube.com/watch?v=aircAruvnKk"],
    "chunkSize": 1500,
})
for row in client.dataset(run.default_dataset_id).iterate_items():
    if row["status"] == "ok":
        for chunk in row["chunks"]:
            print(chunk["start_hms"], chunk["url"], chunk["text"][:80])
```

An open-source (MIT) Python client and command-line tool for this actor, with examples, is on GitHub: [ZAKRIAZ/youtube-transcript-scraper](https://github.com/ZAKRIAZ/youtube-transcript-scraper). It needs no dependencies, saves SRT files per video and has a script that turns the chunks into records for a vector database.

**MCP** (Claude, Cursor, ChatGPT and other MCP clients): point the client at `https://mcp.apify.com?tools=flash_scraper/youtube-transcript-scraper`. The actor shows up as one tool, and the agent fills the same JSON input from a plain request such as "get the transcript of this video in 2,000-character chunks". Set `maxVideos` to cap what one call can spend. The [MCP setup page]({{ "/mcp/" | relative_url }}) builds the config for you.

**n8n, Make and Zapier**: use the Apify node with **Run an Actor** and then **Get dataset items**. A common flow is a schedule or RSS trigger, this actor, an LLM node that summarises each `transcript`, then Notion, Google Sheets or Slack.

## Why do some videos come back without a transcript?

Because not every video has captions. In a test of 108 varied videos on 2026-12-19 (10 languages, Shorts, videos up to 8 hours, a channel, a playlist, live streams and an invalid id), the actor delivered 91 transcripts in 106 seconds. Of the rest, 14 videos had no captions at all, 2 were live streams still in progress and 1 id did not exist. A check from a home connection confirmed all 14 "no captions" answers, and no video ended as `blocked`.

Those rows still arrive, with `status` and `error` saying why, and only `ok` rows are charged. The main statuses:

| `status` | Meaning | Charged |
|---|---|---|
| `ok` | Transcript delivered | Yes |
| `no_captions` | The video has no caption track | No |
| `unavailable` | Private, deleted, members-only or a live stream in progress | No |
| `language_unavailable` | Captions exist, but none in your languages | No |
| `blocked` | YouTube refused every attempt | No |
| `invalid_input` | Not a YouTube video, channel, playlist or handle | No |

## Why does it use a residential proxy?

Because YouTube refuses caption requests from cloud servers. On 2026-12-19 we sent the same 100 videos (85 with captions) three ways:

| Route | Captioned videos delivered |
|---|---|
| No proxy, Apify server IP | 1 of 85 |
| Apify datacenter proxy, 3 attempts | 3 of 85 |
| Apify residential proxy, fresh IP per attempt | 85 of 85 |

So the default setting sends caption requests through Apify's residential proxy and retries a refused video on a fresh IP. Channel, playlist and search pages load fine without it. These numbers are from one day: YouTube can change its blocking, and a video it refuses on every attempt ends as `blocked` and is not charged.

## What it does not do

- It does not transcribe audio, so a video without captions stays without a transcript.
- It does not sign in, so private, age-restricted and members-only videos return `unavailable`.
- It does not translate. You get the caption track in the language YouTube has it in.
