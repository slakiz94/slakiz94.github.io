---
title: Tell CRM
order: 2
status: In progress
platform: CRM
summary: A CRM that fills itself in from my calls. It works alongside Tell, so the notes, the deal and the next step are already there when I hang up.
facts:
  - ["Built for", "Reps and their managers"]
  - ["Works with", "Tell, the call assistant"]
  - ["Data", "Supabase, stored in the EU"]
  - ["Thinks with", "Claude"]
shots:
  - { label: "Tell CRM deal page showing the deal story, MEDDICC with quotes from calls, and the buying committee", ratio: "1600/1044", file: "img/tell-crm-deal.webp", caption: "A deal page with sample data. The deal story and MEDDICC boxes are filled in from what was said on calls, with the quotes to back them up." }
---

## Why build a CRM

Every CRM I've used has the same problem: it only knows what someone types into it, and after a long day of calls nobody wants to type. So the notes are thin, the next step is out of date, and the forecast is a guess.

Once <a href="{{ '/built/tell/' | rel }}">Tell</a> was listening to my calls, it already knew most of what the CRM needed. The customer had said who signs off, what the deadline was and who else they were talking to. It felt daft to then copy all that across by hand, so I built a CRM that takes it straight from the call.

## How a call ends up in the CRM

When a call finishes, Tell works out which company, people and deal it was about, and suggests updates: a new next step, a stage change, a MEDDICC box ticked off, a new person on the buying committee. Each suggestion comes with the line from the transcript that supports it. I read them, untick anything I don't agree with, and save. Nothing goes in without me checking it.

On the deal page that shows up as a short "deal story so far" and a MEDDICC panel where each box says whether it was confirmed on a call, with the quote and the date. I can see the gaps at a glance before the next meeting.

<figure class="wide">
{% shot "Tell CRM home screen with quota progress, today's tasks and the deals that need attention", "1600/1044", "img/tell-crm-home.webp" %}
<figcaption>The home screen: where I am against my number, what's due today, and which deals need me, for example a next step that's overdue or a MEDDICC gap.</figcaption>
</figure>

## Focus

The screen I use most is Focus. It lines up everything I should do today, one at a time: call this person, chase that contract, reply to this email. I work through it with keyboard shortcuts and only see the next thing, which suits me much better than staring at a long task list.

<figure class="wide">
{% shot "Focus mode showing one task at a time with a large call button and the lead's background", "1600/1044", "img/tell-crm-focus.webp" %}
<figcaption>Focus mode shows one job at a time, with the context I need for it on the right.</figcaption>
</figure>

## Everything else a CRM needs

It also does the usual jobs: leads, contacts, companies and deals, with a pipeline board, reports and goals. There's email outreach with templates and sequences, a calendar with a booking page, and call lists with a built-in dialler that sends calls straight into Tell. You can import a spreadsheet from your old CRM, and there are 19 looks to choose from, because I couldn't help myself.

<figure class="wide">
{% shot "Pipeline board with deals grouped by stage", "1600/1044", "img/tell-crm-board.webp" %}
<figcaption>The pipeline board, with sample deals grouped by stage.</figcaption>
</figure>

There's also an assistant built in. You can ask it questions about the whole CRM, like which deals are at risk this week or what the most common objection is in a given sector, and it answers from your own data. Workflows work the same way: you describe what should happen in plain English, check the steps it suggests, try them on one record, then switch them on.

## How it's built

It's the same stack as Tell: React and TypeScript in the browser, with Supabase for sign-in and the database, and Claude for the assistant, the call suggestions and the AI steps in workflows. One account covers both apps, so the calls I take in Tell and the deals in the CRM always line up.

## Status

It's still early, and I'm the main user. Next I want to see how it holds up with a small team using it every day, and whether managers find the call-based MEDDICC view as useful as I do.

<p class="small">All screenshots use the CRM's built-in sample data. Every company and person shown is made up.</p>
