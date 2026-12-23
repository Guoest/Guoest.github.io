---
layout: post
title: "I Built a Buy Me a Coffee Clone in 6 Hours Using AI (And You Can Too)"
date: 2025-07-17
categories: [tech]
description: Building a fully functional payment platform from scratch in 6 hours using AI. How I used AI to develop, test and harden the site.
image: /images/coffee-blog/hero.png
---

<div class="table-of-contents" markdown="1">
### Contents
- [Introduction](#introduction)
- [The tools I used](#the-ai-development-revolution-is-here)
- [What I built](#see-it-in-action)
- [How I built it](#how-the-magic-happened)
- [How long it took](#real-talk-my-results)
- [How to build your own payment platform](#your-turn-build-your-own-payment-platform-this-weekend)
- [What surprised me](#this-changes-everything)
- [What I learned](#my-hard-won-pro-tips)
- [Conclusion](#the-bottom-line)
</div>

{% include image.html src="/images/coffee-blog/hero.png" alt="Buy Me a Coffee Clone" caption="The fully functional payment platform built in 6 hours" %}

## Introduction

I spent an afternoon building my own version of Buy Me a Coffee. It can accept real payments, manage user accounts and subscriptions, and is live at [coffee.beyondintelligence.dev](https://coffee.beyondintelligence.dev). I barely wrote any code myself.

## The tools I used {#the-ai-development-revolution-is-here}

A year ago, I'd have expected to spend weeks on backend development, authentication and payment integration, not to mention debugging. For this project, I used three tools:
- **[Lovable](https://lovable.dev?via=yicheng)** - An AI that writes entire applications from plain English
- **[Supabase](https://supabase.com/)** - Backend infrastructure in minutes
- **[Stripe](https://stripe.com)** - Payment processing

## What I built {#see-it-in-action}

You can see the finished site here:

**[coffee.beyondintelligence.dev](https://coffee.beyondintelligence.dev)**

{% include image.html src="/images/coffee-blog/demo.gif" alt="Coffee site demo" caption="The live site in action" class="screenshot" %}

The site lets people support creators:

- **Passwordless magic link authentication:** Enter your email and follow the link to log in.
- **One-off or recurring support:**
  - Quick one-time coffees ($3, $5, or $10)
  - Monthly/weekly subscriptions for ongoing support
- **Subscription management** - Dashboard to manage your plans
- **Global currency support** - Automatically detects and accepts your local currency
- **User interface** - Built in hours
- **Mobile-friendly design**


## How I built it {#how-the-magic-happened}

Before opening Lovable, I asked ChatGPT to help plan the project.

**Step 1: Plan the project with ChatGPT**

I asked ChatGPT: "Help me create a buy me a coffee site with Lovable, following their prompting best practise"

ChatGPT generated:
- A complete knowledge base file with project specs
- Database schemas
- API documentation
- Step-by-step prompting strategy
- Colour palettes and design guidelines

{% include image.html src="/images/coffee-blog/chatgpt-planning.png" alt="ChatGPT planning output" caption="ChatGPT's comprehensive project blueprint" class="screenshot" %}

**Time spent: 10 minutes**

**Step 2: Build the interface and deploy it**

Using ChatGPT's plan, Lovable set up the following:

- **UI generation:** Tailwind CSS interface
- **Component Structure:** React components for everything
- **Responsive Design:** Mobile-first approach
- **Deployment:** One-click publish with Lovable's hosting

I was surprised at how quickly Lovable turned the design requirements into a working interface.

{% include image.html src="/images/coffee-blog/ui-generation.png" alt="AI-generated UI" caption="From prompt to polished interface in minutes" %}

**Time spent: 1 hour**

**Step 3: Review security (about 80% of my time)**

The first working version was still a prototype. I had to review and harden the generated code before using it in production.

In the early versions, Lovable suggested:
1. Email-only authentication without verification
2. Then email and a simple password (still insecure)
3. Handling payment data locally (a significant liability)

**I spent 5 hours identifying and fixing security issues:**

- **Authentication:** Rejected AI's initial suggestions, implemented passwordless magic links
- **Payment Security:** Delegated all payment handling to Stripe (we store no payment data)
- **Database Security:** Configured Row Level Security, prevented SQL injection
- **Infrastructure:** Enforced HTTPS everywhere
- **Data Architecture:** Single `customers` table linking to Stripe customer IDs

Once I knew what needed fixing, I could ask Lovable to generate the changes:
- Supabase edge functions for payment processing
- Stripe webhook handlers
- Subscription management endpoints
- Secure API routes

I didn't write the code myself, but I still had to know what secure code looks like.

**Time spent: 5 hours** (reviewing, testing, hardening)

**Step 4: Final Testing & Polish**

Finally, I tested the whole flow:
- End-to-end payment testing in sandbox
- Mobile responsiveness checks
- Error handling improvements

**Time spent: 30 minutes**

## How long it took {#real-talk-my-results}

Here's where the time went:

{% include image.html src="/images/coffee-blog/time-breakdown.png" alt="Development time breakdown" caption="Where the 6.5 hours actually went" %}

- **Total development time:** 6.5 hours
- **Step 1 - Planning (ChatGPT):** 10 minutes
- **Step 2 - UI & Deployment:** 1 hour
- **Step 3 - Security hardening:** 5 hours (77% of project)
- **Step 4 - Testing & polish:** 30 minutes
- **Lines of code I personally wrote:** 0
- **Lines of code generated by AI:** ~2,000+
- **Security flaws caught and fixed:** 7+
- **Supabase edge functions created:** 4
- **Monthly running cost:** $0 (free tiers)


## How to build your own payment platform {#your-turn-build-your-own-payment-platform-this-weekend}

If you want to try it yourself, these are the steps I followed.

### Why start with a payment platform?
A payment platform lets you test whether people are willing to pay for your idea:

A purchase is a stronger signal than a survey response or joining a waitlist. It's useful whether you're thinking about a course, a service or a product. For example:

- Creators: Will people support your content?
- Consultants: Will clients pay for your expertise?
- Builders: Will users buy your product?
- Anyone: Will your idea make money?

If someone pays and you deliver what you promised, that's a tangible signal of demand.

Lovable handles code generation and hosting, so you can try this without using GitHub.

### Step 1: Get Your Tools Ready

**1. Sign up for Lovable**
- Go to [Lovable](https://lovable.dev?via=yicheng) (this is my referral link, which helps support my blog)
- Start with the free trial
- You'll need this to generate your app

**2. Create a Supabase account**
- Head to [supabase.com](https://supabase.com)
- Start on the free tier
- Note your project name and Lovable will handle integration

**3. Set up Stripe**
- Sign up at [stripe.com](https://stripe.com)
- You need to follow the steps to do ID verification if you want to receive payments
- Start in test mode (no real money)
- Grab your test API keys

At this point, you should have accounts with all three services.

### Step 1.5: Use ChatGPT to Optimize Your Approach

Before diving into Lovable, get ChatGPT to help you plan:

**ChatGPT Prompt:**
```
I want to build a [your idea] website using Lovable (an AI code generator). 
Can you:
1. Create a knowledge base file with project specifications
2. Generate optimised prompts for Lovable
3. Include database schema and API structure
4. Suggest design guidelines

Make it production-ready with authentication and payments.
```

ChatGPT will give you:
- A complete project blueprint
- Step-by-step Lovable prompts
- Technical specifications
- Design system

I found that preparing the specs in ChatGPT made the prompts to Lovable much more useful.

### Step 2: Generate Your App with Lovable

First, add your ChatGPT-generated knowledge base to Lovable's [Knowledge File section](https://docs.lovable.dev/features/knowledge).

Then use these refined prompts (or the ones ChatGPT created for you):

**Initial Build Prompt:**
```
Use the knowledge file. Build a responsive landing page for "Support My Work". 

Page should include:
- A hero section with a personal message
- One-time donation buttons ($3, $5, $10)
- Recurring donation toggle (weekly/monthly) 
- Social media links (Twitter, GitHub, LinkedIn, website)
- Mobile-first responsive design
- Warm, coffeehouse aesthetic with Tailwind CSS
```

After each prompt:
1. Test in preview mode
2. Refine with specific requests
3. Test the updated version

### Step 3: Connect Your Backend

Here's how I connected Supabase through Lovable:

**Connecting Supabase:**
1. Click the Supabase integration button in Lovable
2. Follow the connection wizard
3. Lovable creates your database

**What Lovable Sets Up For You:**
```sql
create table customers (
  id uuid references auth.users primary key,
  stripe_customer_id text unique,
  email text unique,
  created_at timestamp default now()
);

-- That's it! Stripe handles everything else
```

**Tell Lovable What You Want:**
```
Connect to Supabase with:
- Passwordless magic link authentication
- Edge functions for payment processing
- Secure API routes with RLS enabled
- Webhook handlers for Stripe events
```

Lovable will:
- Configure your Supabase project
- Set up authentication flows
- Create edge functions for payments
- Enable all security features

I didn't need to write SQL manually; Lovable generated it for me.

### Step 4: Make Money with Stripe

Next, connect Stripe so the site can accept payments:

**Set up the Stripe key:**
1. Get your Stripe secret key from the dashboard
2. Add it to Lovable's environment variables such as `STRIPE_SECRET_KEY=your-stripe-secret` (don't just paste plain text)

**Stripe Integration Prompts for Lovable:**
```
Add Stripe payment processing with:
- One-time coffee purchases ($3, $5, $10)
- Monthly subscription tiers ($5, $10, $20)
- Auto-detect user currency and convert prices
- Customer portal for subscription management
- Beautiful checkout experience with loading states
- Supabase edge functions to handle all payment logic
```

**Edge functions:**
Lovable generates Supabase edge functions that handle everything:
- Payment creation
- Subscription management
- Customer portal access
- Payment verification


**Test the flow:**
- Use card number: `4242 4242 4242 4242`
- Any future date and CVC
- Check the result

Start in Stripe test mode, verify everything works, then switch to live mode when ready.

### Step 5: Deploy and Get Your First Coffee

To deploy through Lovable:
1. Click the "Publish" button in Lovable
2. Verify that your site is available
3. Optional: Link your custom domain with one click (like I did with [coffee.beyondintelligence.dev](https://coffee.beyondintelligence.dev/))

I didn't have to use GitHub, run build commands or set up a server.


**Launch Checklist:**
- Test payment flow end-to-end
- Check mobile responsiveness
- Switch Stripe to live mode
- Share the site with friends


## What surprised me {#this-changes-everything}

What surprised me was not just how easily I got the interface working, but how much of the implementation I could ask AI to do: setting up infrastructure, writing integrations and correcting security issues. I ended up with a functioning payment site without writing code myself or paying for development tools.

A year earlier I would have needed much more time and a wider range of development and design skills, or a budget for someone else to build it. Now I can try an idea on a free tier in an afternoon, though I still need to understand and review what the AI builds.

## What I learned {#my-hard-won-pro-tips}

**Using ChatGPT and Lovable together:**
- Use ChatGPT to create knowledge files and refine prompts
- Feed structured specs to Lovable for better results
- If something's wrong, describe the problem in the next prompt and test the change
- Review the generated output and refine it until it meets your requirements

**What saved me time:**
- Use Lovable's Supabase integration rather than manually setting up databases
- Let edge functions handle payment logic
- Start with Stripe test mode; switch to live when ready
- Deploy directly from Lovable

**Where I wouldn't spend time:**
- Try asking Lovable to fix the problem before writing the code yourself
- Keep the database schema simple and delegate payment data to Stripe
- Don't spend too long polishing the initial design
- Once the essential checks are complete, make improvements based on feedback


## Conclusion {#the-bottom-line}

Twelve months ago, building this would have taken me weeks and thousands in developer costs. Today, it took an afternoon and some AI prompts.

The barrier to trying an idea is much lower now. What would you build?

**[Start building with Lovable →](https://lovable.dev?via=yicheng)**


---

I ran a live workshop walking people through these steps. You can watch the recording [here](https://youtu.be/McSwNm64kLU)
