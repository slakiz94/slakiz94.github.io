---
title: "Astra 6.3, Skydive, and the Claude question: who's actually ahead?"
date: 2026-12-16
category: ai-news
summary: A month ago OpenAI shipped a model nobody liked. Now it might be in front. A look at how that happened, where Claude still leads, and what all this speed means for anyone who buys software.
---

<figure class="wide">
  <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Pioneer_Building,_San_Francisco_(2019)_-1.jpg?width=1400" alt="The Pioneer Building, a brick warehouse in San Francisco's Mission District" loading="lazy">
  <figcaption>The Pioneer Building in San Francisco, OpenAI's home for years. Photo: <a href="https://commons.wikimedia.org/wiki/File:Pioneer_Building,_San_Francisco_(2019)_-1.jpg">Wikimedia Commons</a>.</figcaption>
</figure>

Four weeks ago I'd have told you OpenAI was in trouble.

GPT-6.2 landed on 17 November and people did not like it. Matt Shumer called the 6.2 models "essentially unusable". Theo Browne went further and called 6.2 Astra "the worst model OpenAI has ever released". Bloomberg, citing the Wall Street Journal, reported that OpenAI was trailing its internal revenue goals for the quarter, partly because of the launch.

Then on 11 December Sam Altman posted a new model with a line you don't often see from a tech CEO: *"Please forgive us for the last model."*

Five days on, I think the apology worked. Here's why, and where that leaves Claude.

## What OpenAI shipped in one week

GPT-6.3 Astra came out on 11 December. It's the new flagship in ChatGPT, Codex and the API, and the main changes are these:

- It takes in audio and video natively. It can re-listen to a bit of speech or zoom into a few seconds of a long video, instead of relying on a transcript.
- A new Persistent mode lets it work on its own for hours. OpenAI says some runs go past 24 hours.
- It's 25% faster in the API, and Plus, Pro and Business users get three times the Astra usage they had before.
- The API price didn't change: $8 per million input tokens and $40 per million output.

Skydive followed on 14 December, and it's the more interesting of the two. It's a mode in the ChatGPT Mac app where you tell your computer what to do, out loud or by typing, and it does it. Clicking, typing, moving between apps. OpenAI says it's 17 times faster than its existing voice product, and in its fastest setting it can click 300 times a minute. TechCrunch's demo had it writing an email and sketching a diagram.

The catch for anyone reading this in Britain: it's rolling out to Pro users outside the UK, EEA and Switzerland, plus Business Premium customers everywhere. It's also heavy on usage. TechCrunch says the $100 plan gets you about five hours a week of Skydive.

<figure>
  <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Sam_Altman_TechCrunch_SF_2019_Day_2_Oct_3_(cropped).jpg?width=1000" alt="Sam Altman speaking on stage at TechCrunch Disrupt" loading="lazy">
  <figcaption>Sam Altman, who opened the 6.3 launch with an apology. Photo: TechCrunch, <a href="https://commons.wikimedia.org/wiki/File:Sam_Altman_TechCrunch_SF_2019_Day_2_Oct_3_(cropped).jpg">CC BY 2.0 via Wikimedia Commons</a>.</figcaption>
</figure>

## So is Astra better than Claude?

On raw intelligence it's basically a tie. On cost it isn't close.

Anthropic's top model right now is Claude Fable 5.2, released 9 November. On the Artificial Analysis Intelligence Index, which is independent, Fable scores 64.8 and Astra 64.0. Fable is first out of 111 models, Astra second. You would not notice that gap in a real conversation.

The difference is what it costs to get an answer. Both models charge exactly the same per token. But Fable thinks a lot more before it replies, and you pay for every one of those thinking tokens. Here's what the same benchmark work cost each of them:

<div class="table-wrap">

| | GPT-6.3 Astra | Claude Fable 5.2 |
|---|---|---|
| Intelligence Index score | 64.0 | 64.8 |
| Average cost per task | $6.13 | $26.54 |
| Average time per task | 11.7 min | 42.1 min |
| Terminal-Bench 4.1 (coding agents) | 67.3% at $4.40 a task | 65.8% at $49.98 a task |

</div>

<p class="small">Sources: Artificial Analysis figures via <a href="https://www.datacamp.com/blog/gpt-6-3-astra-vs-claude-fable-5-2">DataCamp</a>. Terminal-Bench numbers are from OpenAI's own launch table, reported by <a href="https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode">VentureBeat</a>, so treat them as vendor marks.</p>

Same score, a quarter of the price, nearly four times quicker. If you're building something that calls a model thousands of times a day, that table is the whole story.

Claude still wins in places. Anthropic reports 89.3% for Fable on OSWorld, the standard test for using a computer like a person does, and OpenAI hasn't published a comparable number for Astra. Fable's cached input is half Astra's price, and Astra charges extra once you go past about 272,000 input tokens, which Fable doesn't. If you're feeding in big documents again and again, Claude can come out cheaper.

## Further down the range

Most people don't need a flagship model for most of what they do. Where Anthropic is strong is the range underneath Fable:

<div class="table-wrap">

| Claude model | Input / output, per million tokens |
|---|---|
| Fable 5.2 | $8 / $40 |
| Opus 5.5 | $4 / $20 |
| Sonnet 5.5 | $2 / $10 |
| Haiku 5.5 | $0.10 / $0.50 |

</div>

<p class="small">Source: <a href="https://benchlm.ai/anthropic/api-pricing">BenchLM's Anthropic price list</a>, December 2026.</p>

A lot of real work doesn't need the smartest model available. Summarising a call, tagging a ticket or drafting a quick reply needs something fast and cheap, and Haiku at ten cents per million input tokens is very hard to beat for that. Who's ahead depends a lot on what you're building.

## Will Anthropic respond?

Almost certainly, but nobody outside the company knows when.

What's on the record: Anthropic's last launch was Fable 5.2 and Mythos 5.2 on 9 November. Its IPO closed on 20 November. Its news page this month has been about safety research, a cryptography statement it co-signed with OpenAI, and hardware standards. No new model.

What isn't on the record: names like Fable 5.5 and Opus 6 keep turning up on X and YouTube, but none of them has a second reliable source. The one pattern worth noting is that Opus releases have come roughly every two months, and Opus 5.5 came out on 22 September. Draw your own conclusions.

The market has drawn some already. Anthropic's shares fell about 4% in overnight trading after Astra 6.3 came out, and one analyst, Adam Crisafulli at Vital Knowledge, said Astra is a big improvement but "could be outpaced" by Anthropic's and Google's next releases. That's the pattern of this whole year. One side leaps ahead, and a few weeks later the other side catches up.

<figure>
  <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Dario_Amodei_at_TechCrunch_Disrupt_2023_01.jpg?width=1000" alt="Dario Amodei speaking on stage at TechCrunch Disrupt 2023" loading="lazy">
  <figcaption>Anthropic CEO Dario Amodei. The ball is in his court. Photo: TechCrunch, <a href="https://commons.wikimedia.org/wiki/File:Dario_Amodei_at_TechCrunch_Disrupt_2023_01.jpg">CC BY 2.0 via Wikimedia Commons</a>.</figcaption>
</figure>

## What this means for people who buy software

Look at the speed of it. OpenAI shipped a model, got roasted, and replaced it 24 days later with something that's a coin flip with the best model in the world at a quarter of the cost. Three days after that it shipped a product that uses your computer for you. A year ago that would have been a good year's news. Now it's a week.

That pace changes how companies think about buying software. If the tools get noticeably better every few weeks, it's reasonable to ask whether you need to buy a product at all, or whether your own team could build something close enough in a month or two. More and more buyers seem to be asking exactly that, and some are holding off on purchases while they find out.

The numbers back it up. McKinsey's 2026 State of AI survey of 1,719 people in 97 countries found that 32% of companies using AI had decided against buying at least one software product because they thought they could build it with coding agents. Among tech companies it was 41%. McKinsey itself says "the jury is still out" on whether those decisions pay off.

I suspect a lot of them won't, at least not fully. Building the first version is the easy bit now. Running it, securing it, keeping it compliant and supporting it for years is where the cost sits, and that part hasn't got much cheaper. What has changed is that "why don't we just build it?" is now a fair question in almost every software decision, and vendors need a better answer than a feature list. The things that are hard to copy, like years of data, a track record in a regulated market, and support people can rely on, matter more than they did. Software priced per seat may also start to look odd next to what the same job costs in model calls.

## So, who's ahead?

Today, OpenAI, by a nose. Not because Astra is smarter than Claude, because it isn't really, but because it gets to the same answer far quicker and for far less money, and Skydive shows where they think this is going. The 6.2 mess has been cleaned up faster than anyone expected.

But I wouldn't bet on that lasting into February. Anthropic still has the top-scoring model, the stronger computer-use numbers and a sensible price ladder below it. They've also just gone public, so there's pressure to answer. I'd expect a reply before long. When it lands I'll write it up, and I'll probably be making the opposite argument.

*Sources: [VentureBeat](https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode), [Fortune](https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/), [Yahoo Finance/Bloomberg](https://finance.yahoo.com/technology/ai/articles/openai-astra-6-3-off-053754725.html), [TechCrunch on Skydive](https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/), [OpenAI on X](https://x.com/OpenAI/status/2132557299093017008), [DataCamp](https://www.datacamp.com/blog/gpt-6-3-astra-vs-claude-fable-5-2), [Anthropic news](https://www.anthropic.com/news), [The AI Journal on McKinsey](https://aijourn.com/mckinsey-state-of-ai-2026-build-vs-buy-software/).*
