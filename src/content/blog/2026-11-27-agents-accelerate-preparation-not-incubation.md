---
title: "Agents Accelerate Preparation, Not Incubation"
pubDate: "2026-11-27T20:12:00Z"
description: "Coding agents made producing code cheap, but understanding the problem didn't get any faster. Here is how to structure your workflow so there is still room to think."
tags: ["programming", "artificial-intelligence", "architecture"]
---

Coding agents have made implementation dramatically cheaper. Work that used to take an afternoon of typing now takes a prompt and a few minutes of review — and the natural reaction has been to run even more agents in parallel.

What *hasn't* gotten cheaper is understanding the problem.

The real cost has shifted from producing code to validating assumptions. Generated code is fluent enough to look right while quietly encoding an idea that was wrong from the start. The most dangerous failure mode of AI-assisted development isn't sloppy code — it's **well-formed code built on a misconception**.

So the useful question isn't how to squeeze more output out of our agents. It's where our own thinking actually happens, and whether this way of working leaves any room for it.

## Two modes of thinking (only one of which we schedule)

It helps to distinguish between two kinds of thinking. I'll use two shorthand names here rather than formal psychology categories: the *foreground mind* and the *background mind*.

1. The **foreground mind** is analytical and tactical. It takes in facts, weighs the options directly in front of it, and critiques ideas. It decides which way to jump when something is chasing us, and it's very good at that job.
2. The **background mind** is strategic and associative. It draws analogies, spots hidden relationships between things we gathered hours or days apart, and produces the abstraction that collapses a hard problem into a straightforward one. It runs while we're walking, showering, or sleeping.

To keep the psychology honest, the actual evidence is narrower than pop science suggests. Research on *incubation* finds that setting a problem aside can improve later problem solving, that the payoff grows with the preparation done beforehand, and that it shrinks when the break itself is mentally demanding. The exact mechanism — mind wandering, memory reorganization, or simply escaping a bad framing — is still unsettled.

Psychology calls the time away from the problem **incubation**, and the work done beforehand **preparation**. Preparation means stating the problem clearly, gathering constraints, dissecting failed approaches, and naming what's still unknown. It's the half of the process we directly control — and the half that coding agents actually change.

The foreground mind also has a classic blind spot: it optimizes for the *local maximum* and misses the *global* one, because it's preoccupied with whatever is immediately in front of it. We end up climbing the small hill right ahead of us and never notice the larger one behind us.

## The prompting loop keeps us on the small hill

Think about what a day spent running parallel agents actually feels like. We dispatch a task, skim a diff, correct a wrong assumption, fire off a follow-up prompt, then jump to the second agent's branch, then the third. Every one of those interactions is a small tactical decision made against material sitting right in front of us.

That keeps the foreground mind running at 100% duty cycle — in the exact mode most likely to get stuck on local maxima.

It *feels* productive because the day is packed with decisions and visible output. Yet the loop quietly biases us toward polishing the abstraction already in front of us. A better abstraction is almost never hiding inside the diff we're currently reviewing.

Worse, the agent loop is a terrible environment for the background mind. A computer is a continuous stream of input, and an agent is a computer that generates novel input on demand. There is always one more variation to prompt, one more refactor to try, so the loop never closes on its own.

The trap is obvious once you see it: the cheaper implementation gets, the more tempting it is to spend the whole day in tactical mode — and the less of the day is left for deciding whether any of it was the right thing to build in the first place.

Building the wrong thing faster is still building the wrong thing.

## Tactical work is still most of the work

To be clear, I'm not arguing that tactical mode is bad. Chores, small bug fixes, and production firefighting are tactical by nature, and the foreground mind is the right tool for them. There is nothing new to design; iterating tightly against a failing test is the fastest way through.

What makes that work fast is that the understanding is *already there*. We're spending abstractions our background mind produced months ago on some earlier problem we actually took the time to understand. The hard thinking already happened.

Preparation and incubation are for the problems where that stored understanding runs out — where the honest answer to *"how should this work?"* is *"I don't know yet."*

Telling the two apart is the judgment call that matters. Running a full design process on a routine chore wastes an afternoon. Skipping it on a problem that genuinely needed it ships a misconception.

## Types and tests don't catch a bad idea

When teams talk about guardrails for AI-generated code, the usual list comes up: strong static types, thorough test suites, adversarial code reviews, and so on.

All of those are worth having, and they catch real classes of bugs. Types catch category errors; tests catch logical slips. (I've written before about [why static types matter](/2017/01/24/dont-fear-the-type-system/).)

What neither of them can tell us is whether our underlying premise is right, because both take our model of the problem as a given. A test suite written against a misconception passes green with the misconception completely intact.

Agents raise the stakes here. The volume of plausible-looking code goes up, our review attention per line goes down, and a flawed premise has far more places to hide. When every branch compiles and every check is green, nothing left in the pipeline is questioning the premise.

A misconception is cheapest to fix while it's still an idea.

## Agents accelerate preparation, not incubation

The way out isn't to use coding agents less — it's to be deliberate about which mode of thinking they serve.

Gathering facts, enumerating constraints, and taking prior art apart is largely mechanical work, and it's exactly what agents excel at. Used this way, they act as a huge multiplier on **preparation**. Research that used to take a week compresses into an afternoon: five approaches surveyed, three throwaway prototypes built until their failure modes surface, relevant parts of the codebase pulled together and summarized.

The mistake is treating that output as the *answer* instead of the *input*.

A survey isn't a decision, and a prototype that runs isn't a design. That material only turns into a good solution after the background mind has had a pass at it — and getting there takes a deliberate sequence.

## What good preparation looks like

Here is a six-step sequence that puts both modes — and the agents — in the right place. The first two steps are ours, the middle two are where agents earn their keep, and the last two require setting them aside.

1. **State the problem in writing.** This is the seed everything else grows from. Agents will happily run with a vague prompt and hand back plausible results, so nothing forces precision unless we do it ourselves.
2. **Write down what isn't known.** A design doc with no question marks in it isn't finished. The open questions are the exact part of the problem most worth carrying into a break.
3. **Gather the facts and constraints.** Requirements, runtime environment, user needs, and the things we aren't allowed to change. Agents are great at pulling these out of a codebase — and at pointing out what the codebase *doesn't* tell us.
4. **Take the prior art apart.** Look at how others solved adjacent problems, then pull those solutions apart to see where they break down. Knowing *why* an approach ran out of road gives us the raw pieces for a better synthesis. *"Find me three systems that solved this and where each one breaks down"* beats staring at a blank page.
5. **Externalize the moving parts.** Working memory holds roughly four chunks at once (closer to four than the often-cited seven), and real design problems have far more moving parts than that. Get the whole picture into one written place so nothing evaporates the moment it leaves your head.
6. **Step away.** This is the step that feels like doing nothing — and looks like doing nothing — which is why it's always the first one cut. Skip it, and everything you gathered stays raw research. A walk or a lunch break is often enough; a genuinely hard problem usually wants a night. The break works best when it doesn't demand much focused thinking of its own.

## What the day looks like instead

Following those six steps leads to a very different rhythm from the one our tools nudge us toward.

Kick off the agents in the morning to survey options, map constraints, and poke at prototypes. Read through what comes back, write down what's still unclear, and then *close the laptop*. Take a walk or grab lunch. Come back in the afternoon — or the next morning — with a synthesized idea, and *then* let the foreground mind (and your agents) attack it.

Agents are great at producing material quickly. Deciding what it means is still on us — and that part hasn't gotten faster, because it never ran on a machine to begin with.

When was the last time you did the preparation, stepped away, and waited before choosing a design?
