---
layout: post
title: "Why AI Engineers Need to Think Like SREs"
date: 2026-08-15
categories: [tech]
author: "Yicheng Guo"
description: "What building AI in production taught me about reliability, evals, and why the mindset of a Site Reliability Engineer matters more than ever."
image: /images/ai-sre/reliability.webp
---

Imagine you're on call for an AI service. The dashboard is green. Requests are coming back with HTTP 200, latency is within the target, and there hasn't been a single exception. Then a customer reports that your AI has been telling them things that aren't true.

Is your system healthy?

I spent almost a decade in DevOps before moving into machine learning. At the time, I thought I was starting a completely new career. The more AI products I build, though, the more I realise how much of my old job is still relevant.

Site Reliability Engineering (SRE) is about making systems reliable without pretending that failures can be eliminated. I think we need the same mindset in AI engineering, but with a slightly different definition of reliability.

{% include image.html src="/images/ai-sre/reliability.webp" alt="An engineer observes a control room with conventional system metrics and probabilistic evaluation signals." %}

## A successful request isn't necessarily a successful result

In traditional software, a lot of failures are easy to observe: a request times out, a process crashes, or a database returns an error. Of course, software has logic bugs too, and a green dashboard has never guaranteed a good user experience.

With generative AI, the gap between technical success and user success gets even bigger. An LLM response can be perfectly formatted, fast, and completely wrong.

Imagine a feature that summarises long product descriptions. It's easy to generate a short, readable summary. Now imagine the summary substitutes an incorrect material or invents a feature that wasn't in the original description. Technically, the model responded successfully. From the user's perspective, the product failed at its job.

Better prompts may reduce such errors, but a few successful examples don't tell us how reliably the system works. We need to measure quality and control failures continuously.

I explored this challenge in my [talk at AI Engineer Melbourne](https://conffab.com/presentation/our-ai-hallucinated-in-production-how-we-fixed-it-with-evals/), where I discussed how evaluations can help make AI systems more reliable in production.

## Evals are the tests for a probabilistic system

Say you're building an AI assistant that summarises product specifications. In ordinary software, you might write a unit test with a known input and expected output. Every time you run it, the output should match.

Now give the same specification to an LLM. It might summarise the details in slightly different words each time. That's fine. What matters is whether it preserves the facts, includes the relevant information, and avoids making things up.

Rather than testing for the exact string, we need to test for properties of a good answer. I think of an evaluation dataset as a collection of inputs, expectations, and failure scenarios that lets us repeat the experiment whenever the system changes.

A useful way to evaluate a system like this is to combine three types of checks. Anthropic describes a similar approach in its [guide to agent evaluations](https://www.anthropic.com/research/demystifying-evals-for-ai-agents):

1. **Deterministic checks.** If the product requires exactly three summary points within a character limit, there's no reason to ask an AI to check that. Write a normal software test.
2. **Human judgments.** Have reviewers compare generated claims against the original source. These labels help establish what counts as a correct answer, especially when the source is ambiguous.
3. **An LLM as a judge.** Validate its decisions against the human-labelled dataset before relying on it to scale evaluation.

The third layer is important, but an LLM judge isn't automatically a trustworthy source of truth. It can make mistakes just like the model it's evaluating. I would want to know how often a judge lets an incorrect answer through, not just how often it agrees with a human on average. Keep some labelled examples out of the judge-development process and check its performance against them. Keep reviewing new examples.

An evaluation suite should include ordinary cases as well as known failures. I'd also run repeated generations on the cases that really matter. A single passing result doesn't tell you whether the model gets the same question right reliably.

## Define reliability from the user's perspective

One concept I like from SRE is the service level objective, or SLO. Instead of saying the service should never fail, you define how reliable it needs to be, measure it, and make engineering decisions based on that.

For an AI feature, what should we actually measure? I would start with:

- How often does the system return an answer that meets our factuality and task-completion criteria?
- How often does it make a consequential unsupported claim?
- How often do we withhold a response or fall back to something less sophisticated?
- Are latency, availability and cost still acceptable while we make those quality improvements?

These are different measurements. Blocking a bad answer may improve the quality of the answers people see, but if we block almost everything, we've still built a poor product. And a single error involving money or safety may be much more serious than many small wording differences.

An evaluation score is an estimate of quality, not quality itself. In production, look at samples of real traffic, user reports, and changes in the types of failures. Record enough context to trace a result back to its model, prompt and data version, while respecting the privacy of that data. Compare results across meaningful groups of inputs. An average can easily hide a failing category.

## Release AI changes the way we release software

It's tempting to update a prompt directly because it's just a few lines of text. But that update might change the behaviour of every request in production.

I'd treat prompts, models, retrieval settings, and agent tools as versioned parts of the application. Run a representative evaluation dataset against the current version and the proposed change. Inspect where things get worse, not just whether the aggregate score goes up. Release to a small proportion of traffic first, monitor the results, then expand the rollout if both quality and operational metrics look good.

And have a rollback plan before you deploy. Sometimes that means restoring an old model or prompt. Sometimes it means turning the AI feature off and falling back to a conventional workflow.

For a summarisation feature, we can build evaluation into the generation process itself. If a response fails the checks, try generating and evaluating it again within a bounded retry limit. If the result still doesn't meet the quality bar, leave out the summary and let the user read the original source. A different product might need a human handover instead.

## Expect to find failures you've never seen before

I don't think every hallucination needs to wake up the engineer on call. That's why the severity of a failure matters. But when a significant problem happens, the incident management habits that already exist in SRE are useful: contain the impact, investigate the failure, and work out how to prevent a recurrence.

Add that failure to the evaluation dataset. Next time you change the system, you don't have to rely on someone remembering to test it manually.

Before moving into ML, I used to think of reliability as an infrastructure and software engineering problem. Now I see it as equally fundamental to building AI products. We can't guarantee that a model will never give a bad answer. But we can build systems which measure their outputs, detect problems, recover safely, and get more reliable over time.

Getting an AI to generate something impressive is a demo. Building a system that you can trust to do it repeatedly is engineering.
