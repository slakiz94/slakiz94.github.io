---
title: Call Copilot
order: 1
status: In progress
platform: iPad app
summary: A live call assistant I built for my iPad, because nothing I could find was worth paying a subscription for.
facts:
  - ["Built for", "My own sales calls"]
  - ["Runs on", "iPad, in Safari"]
  - ["Listens with", "Deepgram"]
  - ["Thinks with", "Claude"]
shots:
  - { label: "Call Copilot on an iPad mid-call, showing the live transcript, MEDDICC tracker, a battle card and a suggested question", ratio: "1600/1112", file: "img/call-copilot-classic.webp", caption: "Classic view, ten minutes into a made-up discovery call. Transcript on the left, the card that just came up in the middle, and the next question underneath." }
---

## The thing I always wanted on calls

For years I've had the same wish on sales calls: something sitting next to me that keeps up with the conversation while I get on with talking to the person. Someone mentions a competitor, and the one proof point that answers it is right there. They give me a deadline, and something reminds me to find out what happens if it slips.

I looked at the tools out there. Some were good, but they were built for whole sales teams and priced that way, and none of them fitted how I actually run a call closely enough to justify the subscription. At some point it dawned on me that building my own was about as easy as finding one, and that way it would do exactly what I wanted. So I built it.

<figure class="wide">
{% shot "Tom at his desk with the Call Copilot prep screen on the monitor and the app open on the iPad", "4/3", "img/call-copilot-desk.webp" %}
<figcaption>My setup: the prep screen on the big monitor, and the iPad beside the laptop, ready to listen once the call starts.</figcaption>
</figure>

## What happens on a call

<ol class="steps">
<li><div>Before the call, I fill in a short prep form: who I'm meeting, what I already know, who they use today and what I want from the call. I can type it, or tap <em>Talk it through</em> and just say it, and the app fills in the form for me.</div></li>
<li><div>When the call starts, the iPad listens and writes a live transcript. I tap Start and leave it alone.</div></li>
<li><div>When a topic comes up, the matching battle card slides in: key facts, a couple of lines I could say out loud, a customer story and a good follow-up question. Live transcription sometimes mishears product names, so each card also knows what the wrong versions sound like.</div></li>
<li><div>All the way through, Claude reads the conversation and suggests the next question, with a line on why it matters right now.</div></li>
<li><div>Before I hang up, the tiles across the top show what I've covered. MEDDICC, plus why change, why now and why us. Any gaps are easy to spot while there's still time to ask.</div></li>
<li><div>After the call, it's all saved with the transcript, a summary and the cards that came up, and I can ask for a playback whenever I need it.</div></li>
</ol>

<figure class="wide">
{% shot "Focus view: battle cards floating as coloured tiles with a coach question underneath", "1600/1112", "img/call-copilot-focus.webp" %}
<figcaption>Focus view hides the transcript. Cards drift in as small tiles as topics come up, and the coach's question sits underneath where I can glance at it.</figcaption>
</figure>

The question at the bottom is the part I rely on most. It isn't a script. It reads what the customer has just said and points at the gap, so if someone tells me a third of their applicants drop off, it nudges me to find out whether those people ever come back before I start talking about fixes.

<figure class="wide">
{% shot "Three battle cards open side by side with a highlighted key question", "1600/1112", "img/call-copilot-cards.webp" %}
<figcaption>Tap a tile and the full cards open. When the app spots a question that ties the whole call together, it highlights it as the key question.</figcaption>
</figure>

## What it gives me

Mostly, it lets me listen. I don't type notes during calls any more, so I'm paying attention to the person rather than my keyboard. I don't lose the proof point I know I should mention, and I find out about the missing piece of qualification while the customer is still on the line, not when I'm writing up notes afterwards. My follow-ups are better as well, because the summary is waiting for me when the call ends.

It also does things the way I like them done. If I want a new card or a different set of tiles, I change it that evening.

## How it's built

The whole app is one web page that I open in Safari on the iPad. Deepgram handles the live transcription and Claude writes the suggestions and summaries. My battle cards, company profile and instructions live in a single file I can export and import, so moving everything to a new device takes a minute. API keys and call history stay on the iPad.

There's a practice mode too. I paste in an old transcript and it plays back line by line as if the call were live, which is how I test new cards without waiting for a real meeting.

## What's next

The transcript comes from one microphone, so the app has to guess who's speaking, and that's the next thing I want to improve. After that, I'd like the suggestions to get sharper as it learns which questions actually move a deal forward.

<p class="small">The screenshots come from a practice run using a made-up company, Fernbrook Bank. No real customer data is shown.</p>
