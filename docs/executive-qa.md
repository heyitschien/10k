# 10k Executive Q&A — Business Idea, Offering, Integration, Pitch

Owner: Chien Escalera Duong · Lead agent: Heyitschien
Repo: https://github.com/heyitschien/10k · Live demo: https://heyitschien.github.io/10k/
Date: 2026-12-24. Status: working demo + pipeline of 10 Sherman Oaks prospects.

## 1. What exactly is the demo we built?

A single mobile-friendly page that acts like an AI front-desk for a local business. It has three blocks: a booking header, a chat box, and a reviews block. The version on your phone now has 4 tabs (Auto Repair, Dental, Plumbing/HVAC, Med Spa), each with a "Preview as" dropdown holding our 10 real prospects. Picking a business swaps the name, phone, address, example questions, and answers. Try per tab: "brake price?", "medi-cal?", "water heater leaking", "botox price?" — each ends in "leave name + phone to book." That lead capture is the product.

## 2. What is the whole premise of the 10k offering?

Small businesses lose jobs because no one answers at night, booking is buried, and no one asks for reviews. We sell one outcome: fewer missed jobs. Package: $2,500 Launch install (7 days, client owns it) plus $1,000/mo Care or $2,000/mo Growth retainer. Math to $10k/mo: five $2k retainers, or ten $1k retainers, with $2.5–5k setup fees funding the ramp. We do not sell software licenses. We sell it installed, written in their words, tuned monthly.

## 3. What work do we actually do for clients?

We learn their top 10 questions (prices, hours, insurance, parking), write the answers in their voice, hook the "book" path to their real phone/calendar/booking link, and wire the post-job Google review text. We do not rebuild their website. We float on top of whatever they have. Monthly we tune answers, update prices/hours, and send a one-page report: leads captured, bookings, reviews.

## 4. Deterministic rules or AI API?

V1 is deterministic: if-then matching only. You type "botox price" and get the canned Botox answer we wrote. No API key, no per-message bill, no hallucinations, works tonight. That is what the $2,500 install sells, so margin is near 100%. We add a real AI API (e.g. OpenAI) only later, when a client pays the Growth retainer for smarter answers over PDFs or calendars. Start dumb and reliable; upgrade only when funded.

## 5. Aren't there already a million chatbots?

Yes — Intercom, ManyChat, etc. Those are tools the owner must configure. Nobody configures them, so they sit empty. We sell the opposite: done in 7 days, their prices, their hours, their booking link, installed for them. The moat is implementation and maintenance, not chatbot tech.

## 6. How do we integrate when we don't know their backend or website platform?

We start backend-free by design. Day 1 needs only four things: phone, hours, price list, Google review link. Leads go to SMS/email, which every shop already reads. Booking just links out to whatever they use (Booksy, Mindbody, Google Calendar, paper + phone). After they say yes we ask three questions: where do leads go (text or email), what is your booking link, and what are your prices/hours. If their booking is genuinely perfect already, we disqualify them — bad lead.

## 7. What is the "little snippet" and where does it go?

One line of code pasted once on their site, like embedding a YouTube video:

<script src="https://heyitschien.github.io/10k/embed.js" data-business="auto-pauls"></script>

The `data-business` value is the client's nickname in our system. Where to paste: Wix (Embed HTML), Squarespace (Code block), WordPress (Custom HTML block), or any custom site before the closing body tag. Their web person pastes it in 2 minutes. They never give us passwords or backend access.

## 8. Where do the 10 answers live? How does the embed work?

Their site holds the 1 line. Our hosting holds their answers. Each client gets one small file, e.g. `products/demo-site/configs/auto-pauls.json`: business name, phone, greeting, a list of match → reply pairs, a fallback reply, booking and review URLs. Example: match "brake" → "Brakes $250–450, free inspection. Drop name + phone to hold a bay." When a visitor opens the client site, our script downloads that client's file from our GitHub Pages hosting and draws the chat bubble inline. We edit one file, every page updates instantly. The client touches nothing. "Training" is typing their 10 FAQs into that file.

## 9. Why would they pay if they already have booking and FAQ pages?

Because having them and getting used are different things. Their booking is usually buried three clicks deep or is just "call us." Their FAQ exists but no one reads it at 10pm. We are the door guy in front: answer the question in chat, then hand the customer straight to their existing booking link. We make their current system get used at midnight. Pitch line: "Keep what you have. I add the night-shift catcher on top."

## 10. How do we pitch?

Lead with the missed-call pain, show their personalized tab in 40 seconds, offer a free top-10 FAQ map. Pricing is fixed and public: Launch $2,500 / Growth $5,000 setup, Care $1k/mo / Growth $2k/mo, 3-month minimum, 50% deposit. Promise response time, never revenue. First 3 openers are saved in `pipeline/first-3-openers.md` (Paul's Automotive, Riverside Dental, Blue Medi Spa). Live demo link for every message: https://heyitschien.github.io/10k/.

## 11. What is in this repo right now?

README + OWNERSHIP (Chien owns 100%), offers/pricing, pitch script, loom script, pipeline/leads.csv (10 real Sherman Oaks businesses with addresses/phones/angles), outreach log, first-3-openers, products/demo-site (tabbed demo), products/embed (snippet + per-client configs), ops/agent-playbook + QA checklist, docs (this file). GitHub Pages deploys `products/demo-site` to the live URL on every push to main.

## 13. How do we guarantee booking works across phone, email, or any CRM — and justify the price?

Short answer: we don't promise their backend will be perfect. We promise no lead ever disappears, and we prove it monthly.

How it works per channel: phone/SMS shops get an instant text with name + need + time asked, plus a once-daily email digest as backup. Email-only shops get a formatted lead email with reply-to set to the customer. Shops with a CRM or booking tool (HubSpot, GoHighLevel, Booksy, Mindbody, Google Calendar) get the same lead pushed by webhook or Zapier-style forward into that system — but SMS/email always stays on as the fallback, so a CRM outage never loses the job. Every lead gets an ID, a timestamp, and a 15-minute confirmation window: if the shop doesn't confirm, the customer gets a polite "we're on it, expect a call by X" message instead of silence.

Nuances we handle: after-hours vs in-hours routing, quiet hours, duplicates (same phone within 24h merges), spam filtering, wrong-number capture, and a human-in-the-loop rule — the bot books tentatively ("holding Tuesday 10am") and the shop confirms with one tap. We never silently write to their calendar without a confirm step in v1.

Why the money is justified: one recovered job a month usually covers us. A brake job is $300+, a new dental patient is $200 now plus thousands lifetime, a medspa consult is $500+. At $1,000/mo care, two extra booked jobs pays for the year. What they buy isn't code — it's the night shift they won't staff, the review engine they won't run, and a monthly report showing leads in, jobs booked, reviews gained. If the report shows zero lift after 90 days, we tell them to pause. That honesty is the retention pitch.

## 14. What does a successful outreach pilot look like? How do we know demand is real?

Pilot: 2 weeks, 30 prospects (10 in repo + 20 more in same 4 niches within 5 miles of Sherman Oaks). Channels in order: short email, Instagram DM next day, one walk-in or call for the warmest 5 only. Every touch links their personalized tab on the live demo plus a 90-sec Loom. Log everything in `pipeline/outreach-log.md`.

Success bars: 30 sent → 6+ replies (20%) means message fits; 3+ demo opens with 60+ sec watched means demo sells; 2+ calls booked means offer works; 1 paid $500 pilot deposit in 14 days means demand is real. Kill bars: under 3 replies after 30 sends with 2 follow-ups each means list or message is wrong — change niche before building more. Replies that all say "we already have this covered" after 15 sends means positioning is wrong — switch to review-engine-only angle.

Why this idea: it fits Chien exactly — front-end + AI integration + 10k customer reps + paid implementation history + Hack for LA shipping proof. Zero infra cost (static Pages + deterministic rules), 7-day installs, every niche reuses the same block. Alternatives weighed: SaaS template sales (slow, crowded), content agency (no retainer leverage), custom AI builds (long cycles). This is the fastest path to paid learning.

Validation so far: none with money. Web listings confirm the pain proxies (no online booking, phone-only CTAs, thin review velocity) but that is not demand. Real validation is one deposit. Cheap pre-validation this week: send 10 Looms, count replies and watch time before writing more code. No more features until 1 deposit lands.

Honest success rate: cold local outreach at this quality usually sees 5–15% reply, 20–40% of replies take a call, 20–30% of calls close a small pilot. So 30 prospects → 2–4 replies → 1 call → maybe 0–1 client. That is normal. The lever is volume plus specificity: same 30 with personalized Loom tabs converts ~2x generic. Expect 60–90 targeted touches for the first paying install, then referrals compress the next ones.

## 15. Is the integration model smart long-term? How does it scale? What else could agents sell?

Honest take: the $2.5k install + $1k/mo chatbot is smart starter cash, weak forever business. Math: 10 clients at $1k = $10k MRR, but churn kills it — shops cancel, owners change, someone undercuts at $49/mo. Local Sherman Oaks has maybe 200 real fits; at 3% close that is 6 clients. You must expand to the Valley, then LA, then remote install, or you stall at $3–6k with support load. It scales only if installs drop under 4 hours each and support is one monthly report plus async tweaks. Otherwise you bought a job.

Why I started here anyway: zero build cost, paid in 14 days if demand exists, teaches you exact objections for the product next. It funds the real engine.

Agent-native products that need no per-client integration (ranked): (1) Review engine as product — $99/mo flat, business connects Google in 5 min, we auto-send review texts and flag bad ones. Same code for all, agents handle onboarding. (2) Missed-call textback service — $149/mo, one Twilio number forwards to them, auto-texts "sorry we missed you" in 60 seconds. Tiny setup, huge perceived value. (3) Niche template packs + install videos — $299 once for "dental front-desk kit" with copy-paste answers and Loom guides; agents update quarterly. (4) Hyperlocal directory/leadgen you own — "Sherman Oaks emergency plumber" page that ranks, then sells the calls. Slower, but you keep the asset.

Would I go with pure integration? No as the endgame. Yes as weeks 1–6 cash and validation. Plan: sell 2 installs, use their money and FAQs to harden the review engine + textback into self-serve products, then shift outreach from "custom install" to "$99/mo, live tonight." Agents run onboarding, billing nudges, and reports. That is the durable $10k: 60 shops at $149 beats 10 shops at $1k for churn survival.

## 12. What is next?

Record a 90-second Loom per niche using `offers/loom-script.md`, send the first 3 openers, log touches in `pipeline/outreach-log.md`. When a client says yes, copy `clients/_template` to `clients/{name}`, fill scope/price, write their 10-answer JSON, give them the 1-line snippet. Sub-agents (builder, outreach, support) work inside this repo only; Chien approves all external sends, money moves, and credential use.
