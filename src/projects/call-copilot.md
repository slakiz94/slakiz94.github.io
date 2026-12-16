---
title: Call Copilot
order: 1
status: In progress
platform: iPad app
summary: A live call assistant for my iPad. It listens to sales calls, pops up the right battle card when a topic comes up, and tracks how well I've qualified the deal while I'm still talking.
facts:
  - ["Built for", "My own sales calls"]
  - ["Runs on", "iPad, in the browser"]
  - ["Listens with", "Deepgram live transcription"]
  - ["Thinks with", "Claude"]
shots:
  - { label: "Live screen during a call, iPad landscape", ratio: "4/3", file: "img/call-listener-1.jpg" }
  - { label: "A battle card popping up mid-call", ratio: "4/3", file: "img/call-listener-2.jpg" }
  - { label: "Past calls with summary", ratio: "4/3", file: "img/call-listener-3.jpg" }
---

## Why I built it

On a busy day I'm on calls back to back. I know the product, but in the moment it's easy to forget the one proof point that answers a customer's question, or to hang up and realise I never asked who signs off the budget. Typing notes while listening only makes that worse. I wanted something on the desk next to me that keeps up with the conversation so I can focus on the person.

## What it does

**Before the call**, I fill in a short prep form: who I'm meeting, who's in the room, what I already know and what I want from the call. I can type it or tap *Talk it through* and just say it, and the app fills in the form for me. If it has a briefing for someone's job title, it shows me what that kind of person usually cares about.

**During the call**, the iPad listens and transcribes live. When someone mentions a topic I've written a battle card for, the card pops up with the key facts, a couple of lines I could say out loud, customer proof and good follow-up questions. Live transcription mishears product names, so each card has a "sounds like" list and still pops when the words come out wrong.

Across the top of the screen are tiles for my qualification framework. It's MEDDICC by default, but you can rename the tiles to match how you sell. They fill in as the call goes on, so I can see the gaps before I hang up. Claude reads the transcript along with my company profile, battle cards and call prep, and suggests what to ask next.

**After the call**, every conversation is saved with its transcript, a summary and the cards that came up. I can ask for a playback of the whole call whenever I need it.

## How it's built

The whole app is a single web page that I open in Safari on the iPad. Deepgram handles live transcription and Claude writes the suggestions and summaries. My battle cards, company profile and instructions live in one file I can export and import, so I can move everything to another device in a minute. API keys and call history stay on the iPad.

There's also a practice mode. I paste in an old transcript and it plays back line by line as if the call were happening live, which is how I test new battle cards without waiting for a real meeting.

## Status

I use it on my own calls and keep improving it as I go. The next things I want to sort out are better speaker labels and sharper suggestions. The transcript comes from one microphone, so the app has to guess who is talking.
