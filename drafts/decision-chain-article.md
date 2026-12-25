# Six Steps Between a Signal and an Outcome: Where Does Your AI Stall?

*DRAFT v2. Not published. Personal views only; they do not represent my employer.*

![The Decision Chain](decision-chain.gif)

A growing number of people are saying that enterprise AI isn't a model problem, it's a decision problem. I agree with them, and I'm glad the conversation is happening.

But agreeing isn't enough. If the problem is the decision, the useful question is: **where, exactly, does it break?**

I've spent my career on the data side of this: architecture, models, the platforms that feed finance, supply chain and marketing decisions across retail, wireless and publishing. What I've noticed is that AI efforts rarely fail everywhere. They stall at one specific point. And the point is different from one industry to the next.

So here's the way I walk through it. I call it **the Decision Chain**. Follow the arrow in the diagram above. Six steps, and one loop.

## 1. Signal

Every decision starts with something that happens: demand moves, a supplier slips, a customer behaves differently.

Many AI efforts begin with "what can the model do?" instead of "what event are we responding to?" If you can't name the signal, you don't yet have a decision. You have a technology looking for a job.

## 2. Evidence

The signal needs context the business can trust.

This is the step I know best. And my experience is that it's where more projects stall than anywhere else. [YOU: add one short, anonymized example from your data-architecture work, such as a decision that couldn't move because two teams trusted different numbers. No customer names or internal figures.]

The goal isn't more data. It's data that people believe enough to act on.

## 3. Alternatives

This is where AI earns its place: given the signal and the evidence, what are the options?

A good system doesn't hand over one answer. It shows a few, with the trade-offs visible. That's the difference between a tool that tells you what to do and one that helps you decide.

## 4. Approval

This is the step I'd ask you to look at twice, because many diagrams leave it out.

Someone with the right authority has to say yes. Human oversight isn't a brake on AI. It's what makes it safe to use at scale. When approval is designed in, people trust the system and use it. When it's missing, a single bad recommendation can shut everything down.

## 5. Action

An approved decision has to land inside the real business process: the planning tool, the order system, the workflow people already use.

If the recommendation lives in a dashboard and somebody has to re-type it elsewhere, the value leaks out right there.

## 6. Outcome

Did it work, measured in business terms rather than model accuracy?

Now look at the loop at the bottom of the diagram. The outcome flows back to the signal. Every decision teaches the next one. That loop is what turns a one-time project into a capability.

## Same chain, different weak link

Here's the part I rarely see discussed. The chain is the same everywhere, but the industry decides which step is hardest.

- **Retail:** Signals are fast and plentiful (demand, price, promotions). The hard part is usually **Action**: getting a pricing or promotion decision into stores and systems in time to matter.
- **Supply chain:** The challenge is typically **Evidence**. Data comes from many partners, and trust and timing decide everything.
- **Financial services:** **Approval** dominates. Governance isn't optional, so the system has to be designed around it.

That's why I call this *Industry-Led* AI Decisioning. The framework is generic. The weak link comes from the business, not the technology. These are patterns I've seen, not rules, so test them against your own experience.

## What this means in practice

- **Find your weak link first.** Walk one real use case through the six steps before choosing a model.
- **Don't polish step 3 while step 5 is broken.** A brilliant recommendation can't rescue a broken handoff.
- **Design the loop on day one.** If outcomes don't feed back, you've built a one-time answer.

I'm not the first to connect AI and decision-making, and others have written good frameworks for decision intelligence. My contribution here is a plain way to walk it, and the industry lens that shows where it stalls.

## A question for you

Think about one AI initiative you know well. Walk it through the six steps.

**Where does it stall?**

I'd genuinely like to hear. In my experience, people answer within seconds, and it's rarely step 3.

---

*Subba Rao Juturi writes about Industry-Led AI Decisioning. These are personal views and do not represent those of my employer. No customer or confidential information is included.*

<!-- Publishing notes (delete before publishing):
- Fill in the [YOU: ...] anecdote with something real and anonymized, or remove that sentence.
- LinkedIn first line: "Your AI doesn't have a model problem. It has a decision problem. But where, exactly?"
- Attach decision-chain.gif; put the article link in the first comment.
- Confirm Microsoft approval/review before posting (see earlier checklist).
- Before publishing, re-read the competing pieces (Farooqui, Brown, Decision Intelligence Architecture v1, SCOPE) so the wording stays distinct.
-->
