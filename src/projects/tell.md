---
title: Tell
order: 1
status: In progress
platform: Call assistant
summary: A live call assistant I built for myself, because nothing I could find was worth paying a subscription for. It started on my iPad and now runs on my computer too.
facts:
  - ["Built for", "My own sales calls"]
  - ["Runs on", "iPad or computer, in the browser"]
  - ["Listens with", "Deepgram"]
  - ["Thinks with", "Claude"]
shots:
  - { label: "Tell on an iPad mid-call, showing the live transcript, MEDDICC tracker, a battle card and a suggested question", ratio: "1600/1112", file: "img/call-copilot-classic.webp", caption: "Classic view, ten minutes into a made-up discovery call. Transcript on the left, the card that just came up in the middle, and the next question underneath." }
---

## The thing I always wanted on calls

For years I've had the same wish on sales calls: something sitting next to me that keeps up with the conversation while I get on with talking to the person. Someone mentions a competitor, and the one proof point that answers it is right there. They give me a deadline, and something reminds me to find out what happens if it slips.

I looked at the tools out there. Some were good, but they were built for whole sales teams and priced that way, and none of them fitted how I actually run a call closely enough to justify the subscription. At some point it dawned on me that building my own was about as easy as finding one, and that way it would do exactly what I wanted. So I built it.

<figure class="wide">
{% shot "Tom at his desk with the Tell prep screen on the monitor and the app open on the iPad", "4/3", "img/call-copilot-desk.webp" %}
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

Tell runs in the browser, so there's nothing to install. It's built with React and TypeScript. Deepgram handles the live transcription, and Claude writes the suggestions and summaries. When I sign in, my calls and setup stay in step across the iPad and the computer, through the same account as the CRM.

There's a simpler practice mode as well. I paste in an old transcript and it plays back line by line as if the call were live, which is how I test new cards without waiting for a real meeting.

## What's changed since the first version

Tell started as one web page on my iPad. It's since been rebuilt properly, and it's grown a lot.

It now runs on a computer as well. There it can hear both sides of a video call, so the transcript knows who said what instead of guessing from one microphone. A small pop-out window sits on top of Zoom or Teams, so the cards and the next question stay in view while I'm looking at the customer.

There's an AI practice mode too. I talk, and an AI buyer talks back out loud, playing someone built from my call prep. The cards and suggestions work just as they would on a real call, so I can rehearse a tricky conversation the night before.

Saved calls can be replayed. I drag a slider to any moment and see the transcript, the cards and the suggestions exactly as they were at that point.

The biggest change is that calls no longer stop at a summary. When a call ends, Tell suggests what to update in my CRM, quoting what the customer actually said, and I check it before anything is saved. I got tired of copying notes across by hand, so I built the CRM as well: <a href="{{ '/built/tell-crm/' | rel }}">Tell CRM</a>.

<p class="small">The screenshots come from a practice run using a made-up company, Fernbrook Bank. No real customer data is shown.</p>
