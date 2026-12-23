---
layout: post
title: "When Code Becomes Cheap, What Becomes Valuable?"
date: 2026-11-15
categories: [tech]
author: "Yicheng Guo"
description: "As AI reduces the cost of building software, the hard part shifts towards finding the right problems, earning trust and delivering lasting value."
image: /images/when-code-becomes-cheap/cover.webp
---

Imagine you have an idea for an app on Friday evening. By Sunday night you have a working product, a landing page, authentication and a payment system. A few years ago, the same project might have taken weeks.

Now imagine ten other people have exactly the same idea and the same weekend.

What gives you an advantage?

As an engineer, I've spent a lot of my career learning how to build things. AI is making that considerably easier. I'm excited about what this means, but it also raises a question I've been thinking about: if everyone can build software, what is worth getting really good at?

{% include image.html src="/images/when-code-becomes-cheap/cover.webp" alt="Abundant translucent geometric pieces meet a single golden path through a maze, illustrating the value of direction when building blocks become plentiful." %}

## Building is cheaper. Knowing what to build isn't.

Last year I wrote about [why it was a particularly good time to start a company](/tech/2025/09/19/why-now-is-the-best-time-to-start-a-company.html). My argument was that AI's capabilities were developing faster than our understanding of how to apply them.

The gap still interests me. But the lower the cost of building something, the more important it becomes to understand why someone actually needs it.

Take a warehouse that wants to reduce late shipments. You could build an AI dashboard that predicts delays, generates reports and sends notifications. It's an impressive demo. But what if the real problem is that warehouse staff don't know an order is missing a component until it's about to leave? Or that the person who receives the notification doesn't have the authority to resolve the issue?

The solution might be much simpler than the demo. It might just be a well-designed screen at the right point in the workflow.

To work that out, you need to talk to people, observe how they work and understand their constraints. The people who manage the operation every day often know things you won't find in a software requirements document.

AI can help me write the code, but it can't tell me which of those issues is costing this particular warehouse the most money without the right information.

This is why I think domain knowledge becomes more valuable as software gets cheaper to build. Someone who has spent years understanding an industry now has a much shorter path from noticing a problem to solving it.

## Engineering still matters

In July 2025, I [built a small payment platform using AI](/tech/2025/07/17/coffee-blog-post.html). The interface and deployment took about an hour. I spent another five hours dealing with security issues.

The AI initially proposed authentication without adequate verification and handling payments locally. I ended up using passwordless magic links, delegating payment processing to Stripe, and configuring access controls on the database.

AI generated the implementation. The important part was knowing what needed to change.

That experience made me think about the distinction between code and engineering. Code is one output of engineering. Engineering is also making decisions about how a system should work, what can go wrong and what we are willing to trade off.

The same applies to an AI product. It's easy to build a chatbot that answers a question correctly in a demo. It's harder to make sure it doesn't reveal another customer's information, confidently give the wrong answer or quietly stop working after an update.

The ability to ship quickly is valuable. Equally valuable is knowing when not to ship. The standards for a personal recipe app don't need to be the same as those for a system that handles money or sensitive data.

If we spend all the time we save writing code on adding more features, we might just end up with more complex software that nobody fully understands.

## Finding customers is a different problem

Suppose you've built a useful product. How do the right people find it?

It's tempting for a technical person to treat marketing as something you do after the product is finished. I increasingly think it should happen much earlier.

Imagine an AI tool that helps e-commerce sellers improve product listings. You might be able to recreate its interface and core functionality quite quickly. Getting sellers to trust it with their catalogue, understand its output and use it throughout their working week is a very different challenge.

A product also needs to fit the way its customers buy software. Who has the budget? Who decides whether to use it? Who will be responsible when something goes wrong?

Those relationships take time to develop. They also give you better information about what to build next. A feature request from a paying customer who uses your product every day carries very different weight from a suggestion in an online forum.

A technically excellent product that never reaches the right customers has little impact. But good distribution isn't enough either. If the product doesn't deliver what it promises, people won't keep using it.

## How I'd test an idea today

The most interesting benefit of cheap software is that we can afford to be wrong more often. We don't need to commit six months of engineering time before finding out whether someone cares about an idea.

Here's how I'd approach a new product:

1. **Choose a specific customer.** Instead of building an AI assistant for small businesses, choose one type of business and one person whose working day you want to improve.
2. **Understand the problem before proposing a solution.** Ask people how they dealt with the problem the last time it happened. Look at the spreadsheet, the handover or the manual workaround they're already using. Understand how often it happens and what it costs.
3. **Run a small experiment.** It could be a manual service, a clickable prototype or a very narrow working product. Use AI to build only enough to test whether your proposed solution actually helps.
4. **Look for a real commitment.** A paid pilot is useful, but so is a customer willing to invest time and use the product for real work. Measure something that matters to them, such as fewer errors or less time spent on a repeated task. Compliments about the demo aren't sufficient.
5. **Decide what to do next.** If the experiment doesn't deliver value, change the idea or stop. If it does, invest in the reliability, integration and usability needed to make it part of the customer's normal routine.

There is no shortage of things we could build. The advantage is being able to test ideas and learn faster without mistaking activity for progress.

## What becomes valuable?

I still enjoy building software, and I don't see myself losing that interest. But I want to spend more of my time understanding the problems behind the software.

In a world where producing code is increasingly easy, I think good judgement will matter more. What problem deserves our attention? What promises can we make to customers? Which details are worth getting right? And how do we know we've actually made someone's life better?

There's a lot to be excited about if AI gives us more time to answer those questions.

I'd rather build one thing that someone genuinely needs than ten things simply because I can.
