---
title: Tell
order: 1
status: In progress
platform: Call assistant
summary: A live call assistant I'm building in my own time, because nothing I could find felt worth paying a subscription for. It started on an iPad and now runs on a computer too.
facts:
  - ["Built", "In my own time"]
  - ["Runs on", "iPad or computer, in the browser"]
  - ["Listens with", "Deepgram"]
  - ["Thinks with", "Claude"]
shots:
  - { label: "Tom at his desk with the Tell prep screen on the monitor and the app open on the iPad", ratio: "4/3", file: "img/call-copilot-desk.webp", caption: "My setup at home: the prep screen on the big monitor, and the iPad beside the laptop." }
---

## The thing I always wanted on calls

For years I've had the same wish on sales calls: something sitting next to me that keeps up with the conversation while I get on with talking to the person. Someone mentions a competitor, and the one proof point that answers it is right there. They give a deadline, and something reminds me to find out what happens if it slips.

I looked at the tools out there. Some were good, but they were built for whole sales teams and priced that way, and none of them fitted how I like to run a call closely enough to justify the subscription. At some point it dawned on me that building my own was about as easy as finding one, and that way it would do exactly what I wanted. So I started building it.

## How it works

<ol class="steps">
<li><div>Before the call, you fill in a short prep form: who you're meeting, what you already know, who they use today and what you want from the call. You can type it, or tap <em>Talk it through</em> and just say it, and the app fills in the form for you.</div></li>
<li><div>When the call starts, it listens and writes a live transcript.</div></li>
<li><div>When a topic comes up, the matching battle card slides in: key facts, a couple of lines you could say out loud, a customer story and a good follow-up question. You write the cards yourself. Live transcription sometimes mishears product names, so each card also knows what the wrong versions sound like.</div></li>
<li><div>All the way through, Claude reads the conversation and suggests the next question, with a line on why it matters right now.</div></li>
<li><div>Before you hang up, the tiles across the top show what you've covered. MEDDICC, plus why change, why now and why us. Any gaps are easy to spot while there's still time to ask.</div></li>
<li><div>After the call, it's all saved with the transcript, a summary and the cards that came up, and you can ask for a playback whenever you need it.</div></li>
</ol>

The suggested question is the part I'm proudest of. It isn't a script. It reads what the other person has just said and points at the gap, so if they mention a problem, it nudges you to find out what that problem is costing them before you start talking about fixes.

## What it's for

The idea is that it lets you listen. Instead of typing notes during a call, you can pay attention to the person rather than the keyboard. The proof point you meant to mention is in front of you, and you find out about the missing piece of qualification while there's still time to ask, not when you're writing up notes afterwards.

It also does things the way I like them done. If I want a new card or a different set of tiles, I change it that evening.

## How it's built

Tell runs in the browser, so there's nothing to install. It's built with React and TypeScript. Deepgram handles the live transcription, and Claude writes the suggestions and summaries. Once you sign in, calls and setup stay in step across devices, through the same account as the CRM.

There's a simple practice mode as well. You paste in a transcript and it plays back line by line as if the call were live, which is how I test new cards.

<figure class="wide">
{% shot "Tom at his desk looking at the monitor, with Tell open on the iPad", "4/3", "img/call-copilot-ipad.webp" %}
</figure>

## What's changed since the first version

Tell started as one web page on my iPad. It's since been rebuilt properly, and it's grown a lot.

It now runs on a computer as well. There it can hear both sides of a video call, so the transcript knows who said what instead of guessing from one microphone. A small pop-out window sits on top of Zoom or Teams, so the cards and the next question stay in view.

There's an AI practice mode too. You talk, and an AI buyer talks back out loud, playing someone built from your call prep. The cards and suggestions work just as they would on a real call, so you can rehearse a tricky conversation.

Saved calls can be replayed. Drag a slider to any moment and you see the transcript, the cards and the suggestions exactly as they were at that point.

The biggest change is that calls no longer stop at a summary. When a call ends, Tell suggests what to update in the CRM, quoting what was actually said, and you check it before anything is saved. Copying notes across by hand seemed like the obvious thing to get rid of, so I built the CRM as well: <a href="{{ '/built/tell-crm/' | rel }}">Tell CRM</a>.

## Status

It's a personal project and still in progress. I've tested it myself, but not on real sales calls at work.
