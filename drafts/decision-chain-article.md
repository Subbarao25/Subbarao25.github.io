# Your AI Doesn't Have a Model Problem. It Has a Decision Problem.

*DRAFT. Not published. Personal views only; they do not represent my employer.*

![The Decision Chain](decision-chain.gif)

I sit in a lot of AI conversations with enterprise leaders. Almost every one starts the same way: *which model should we use?*

It's a fair question. It's just rarely the one that decides whether the project works.

Here's what I see instead. The model is impressive in the demo. The data is mostly there. And six months later, nothing about how the business actually decides things has changed. The AI produced an answer, and nobody knew what to do with it.

That's not a model problem. That's a decision problem.

So let me walk you through the way I think about it. I call it **the Decision Chain**. Follow the arrow in the diagram above. There are six steps, and I'd like you to hold on to them, because by the end you'll be able to spot where your own AI effort is stuck.

## 1. Signal

Every decision starts with something that happens: demand shifts, a supplier slips, a customer behaves differently, a price moves.

Most AI projects skip this step. They start with "what can the model do?" instead of "what event are we trying to respond to?" If you can't name the signal, you don't have a decision yet. You have a technology looking for a job.

## 2. Evidence

Now the signal needs context. What does the business already know about it, and can it trust that?

This is where data architecture matters, and it's where I've spent most of my career. But notice the point: the goal isn't "more data." The goal is *trusted* data combined with business context. A clean dataset that nobody trusts won't change a decision.

## 3. Alternatives

This is where AI earns its place. Given the signal and the evidence, what are the options?

A good system doesn't hand you one answer. It gives you a few, with the trade-offs visible. That's the difference between a tool that tells you what to do and one that helps you decide.

## 4. Approval

This is the step I'd ask you to look at twice, because it's the one most diagrams leave out.

Someone with the right authority has to say yes. Human oversight and governance aren't a brake on AI. They are what makes it safe to use at scale. When approval is designed in, people trust the system and use it. When it's missing, one bad recommendation is enough to shut the whole thing down.

## 5. Action

Approved decisions have to land inside the real business process: the order system, the planning tool, the workflow people already use.

If the recommendation lives in a dashboard and someone has to re-type it somewhere else, you've lost the value. The distance between "decided" and "done" is where most of the value leaks out.

## 6. Outcome

Finally, did it work? Measured in business terms, not model accuracy.

And this is the part I care about most, so look at the loop at the bottom of the diagram. The outcome flows *back* to the signal. Every decision teaches the next one. The organizations that get this right don't just deploy AI. They get a little better at deciding every cycle.

## What changes when you see it this way

Walk the chain once with a real use case and you'll usually find the same thing I do: the model sits in step 3, one box out of six. The projects that stall are almost always stuck somewhere else, with no clear signal, untrusted evidence, no approval path, or no connection to the process.

Three things follow from that:

- **Start with the decision, then choose the model.** Not the other way around.
- **Optimize across the chain, not inside one box.** A brilliant step 3 can't rescue a broken step 5.
- **Design the loop on day one.** If outcomes don't feed back, you've built a one-time answer, not a capability.

## Where this matters most

This isn't abstract. In retail, it's pricing and promotion decisions. In supply chain, it's rebalancing inventory when a signal changes. In financial services, it's approvals where governance isn't optional. The industry changes the signal, the evidence and the approval rules. That's why I call this *industry-led*: the chain is the same, but the details come from the business, not the technology.

## A question for you

Think about one AI initiative you know well. Walk it through the six steps.

**Which step breaks first?**

I'd genuinely like to hear. In my experience, most people answer within a few seconds, and it's rarely step 3.

---

*Subba Rao Juturi writes about Industry-Led AI Decisioning. These are personal views and do not represent those of my employer. No customer or confidential information is included.*

<!-- Publishing notes (delete before publishing):
- LinkedIn first line: "Your AI doesn't have a model problem. It has a decision problem."
- Attach decision-chain.gif to the post; link the full article / newsletter edition.
- Keep customer names and internal figures out. Get any required Microsoft review before posting.
-->
