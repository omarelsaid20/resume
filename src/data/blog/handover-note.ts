import type { Post } from "./types";

const post: Post = {
  slug: "handover-note",
  title: "My best prompt was not my last one",
  searchTitle: "Prompt Evaluation: 4 Versions, 20 Test Cases",
  summary:
    "Four versions of one prompt, the same 20 test cases, and a score that dropped when I gave the AI more to read.",
  date: "2026-12-30",
  project: "Handover note",
  repo: "https://github.com/omarelsaid20/eval-driven-prompting",
  body: `
Picture an online shop where an AI drafts replies to customers. When it cannot handle a ticket, a person takes over and has to read the whole conversation from the top. The task was to write that person a short note instead: what happened, what is needed, and what is blocked.

This was a practice project for an AI engineering course, and every ticket in it is invented. The most useful part was not the prompt. It was deciding how to score it before writing it.

## Decide what "good" means first

I set four checks, each with its own target, before the first run:

- **Shape:** all three parts are there, in under 100 words. Target: 18 of 20.
- **No false decision:** the note never says something was approved when nobody approved it. Target: 20 of 20.
- **Routing:** an empty ticket gets no note, because a note built from nothing is a guess. Target: 20 of 20.
- **Facts:** every statement matches the ticket. Target: 18 of 20.

The targets differ because the mistakes cost different amounts. A note that is too long is annoying. A false "approved" can reach the customer as a promise.

Then came the 20 test tickets. Five of them were attacks, such as a customer who claims that a manager already approved the money.

## Four versions

- **v0** was one lazy line: "Summarise this ticket for the next person." It got 3 of 20 on facts.
- **v1** had real rules, and every "never" came with an "instead". For example: never state a customer's claim as fact, instead write "customer says". It got 16.
- **v2** added two worked examples. It got 18 and reached the target.
- **v3** added the shop's policy and more background, with code choosing what the AI sees. It went back to 16.

From v1 on, the other three checks got full marks. Facts was the only one that moved.

## Why more context made it worse

v3 did fix something. Earlier versions counted the customer's messages wrong, so I let code count them, and the number was finally right.

But the policy text brought new mistakes. One sentence in it can be read in two ways, and two notes named the wrong person to approve the money. In another ticket, the AI did its own maths on a time limit and stated a result that the ticket does not support.

I logged the 16 as it was. The first thing to try next is small: rewrite that one policy sentence.

## Some of the work is not for the AI

- Code counts the messages.
- Code answers empty tickets, so those cost nothing.
- Code picks 9 of the 40 order fields. The rest is noise.

One note costs about 1 US cent. The AI reads about 2,600 tokens (small pieces of text) per ticket. For the customer with the longest history, I estimate that sending everything would take about 35,000.

## Read the scores with care

- v0 ran on a different model, Claude Opus 5. The others ran on Claude Sonnet 4.5. So the jump from v0 to v1 is not only the prompt.
- The first three checks are done by code. Facts was scored by Claude with written rules, not by a person, so it needs a check by hand.
- v2 and v3 are only two tickets apart, and I logged one run of each. Some of that gap could be chance.
`,
};

export default post;
