---
layout: ../../layouts/BlogPost.astro
title: "Google's 5-Day Intensive AI Agents Course"
description: "A Kode Haven guide to Google and Kaggle's 5-day intensive AI Agents course, with the five whitepapers and ten hands-on notebooks collected in one place."
pubDate: 2026-12-03
hero: /images/kaggle-ai-agents-course.webp
heroAlt: "Promotional graphic for Google and Kaggle's 5-Days Intensive AI Agent Course, showing the covers of all five course whitepapers."
category: AI Agents
tags:
  - ai-agents
  - mcp
  - kaggle
  - google
  - a2a
---

Google recently wrapped its latest 5-day intensive AI Agents course on Kaggle, and the materials are now out in the open: five whitepapers, more than ten code samples, and hands-on projects for building agents that can do more than answer a prompt. Each day pairs a paper with notebooks you can run, and the path runs from first principles through to a production-ready setup on Vertex AI.

If you have been following the shift from chatbots to systems that plan, use tools, and keep context, this is a compact, official place to start.

## Day 1: Introduction to Agents

The opening day is about getting the mental model right. Agents are not just large language models with a longer prompt. They have a core architecture, a taxonomy of capabilities, and a loop in which they perceive, plan, and act on their own. The aim is to understand that difference, then start building agents that can work autonomously.

The whitepaper, *Introduction to Agents*, is by Alan Blount, Antonio Gulli, Shubham Saboo, Michael Zimmermann and Vladimir Vuskovic. Two notebooks walk through the same ideas in code.

Why it matters: without a clear picture of how an agent differs from an LLM, the later work on tools, memory, and quality is harder to place.

- [Whitepaper: Introduction to Agents](https://www.kaggle.com/whitepaper-introduction-to-agents)
- [Notebook: Day 1a — From Prompt to Action](https://www.kaggle.com/code/kaggle5daysofai/day-1a-from-prompt-to-action)
- [Notebook: Day 1b — Agent Architectures](https://www.kaggle.com/code/kaggle5daysofai/day-1b-agent-architectures)

## Day 2: Agent Tools & Interoperability with MCP

Day 2 is about how agents reach the outside world. That means tools and APIs, the architecture of the Model Context Protocol (MCP), practical tool design, and human-in-the-loop approval when an action should not run unattended.

The whitepaper, *Agent Tools & Interoperability with MCP*, is by Mike Styer, Kanchana Patlolla, Madhuranjan Mohan and Sal Diaz. The companion notebooks focus on tools themselves, then on best practices for designing them.

Why it matters: an agent that cannot use tools is stuck in a chat window. MCP is one way to make those tools interoperable, and approval workflows are what keep autonomous actions in check.

- [Whitepaper: Agent Tools & Interoperability with MCP](https://www.kaggle.com/whitepaper-agent-tools-and-interoperability-with-mcp)
- [Notebook: Day 2a — Agent Tools](https://www.kaggle.com/code/kaggle5daysofai/day-2a-agent-tools)
- [Notebook: Day 2b — Agent Tools Best Practices](https://www.kaggle.com/code/kaggle5daysofai/day-2b-agent-tools-best-practices)

## Day 3: Context Engineering: Sessions & Memory

This day looks at how an agent keeps its bearings across a conversation and over time. Sessions hold immediate state. Memory is for what should persist, and be learned, across interactions.

The whitepaper, *Context Engineering: Sessions & Memory*, is by Kimberly Milam and Antonio Gulli. The notebooks split the two ideas, one on sessions and one on memory.

Why it matters: without session state, every turn starts from scratch. Without memory, the agent cannot carry useful context from one conversation to the next.

- [Whitepaper: Context Engineering: Sessions & Memory](https://www.kaggle.com/whitepaper-context-engineering-sessions-and-memory)
- [Notebook: Day 3a — Agent Sessions](https://www.kaggle.com/code/kaggle5daysofai/day-3a-agent-sessions)
- [Notebook: Day 3b — Agent Memory](https://www.kaggle.com/code/kaggle5daysofai/day-3b-agent-memory)

## Day 4: Agent Quality

Quality work in this course is grounded in observability: logs, traces, and metrics. From there it moves into evaluation, including LLM-as-a-Judge and human-in-the-loop review, so you can judge whether an agent is reliable enough for production.

The whitepaper, *Agent Quality*, is by Meltem Subasioglu, Turan Bulmus and Wafae Bakkali. The notebooks follow the same split: one on observability, and one on evaluation.

Why it matters: a demo that works once is not the same as an agent you can trust. You need to see what it did, and a way to score it.

- [Whitepaper: Agent Quality](https://www.kaggle.com/whitepaper-agent-quality)
- [Notebook: Day 4a — Agent Observability](https://www.kaggle.com/code/kaggle5daysofai/day-4a-agent-observability)
- [Notebook: Day 4b — Agent Evaluation](https://www.kaggle.com/code/kaggle5daysofai/day-4b-agent-evaluation)

## Day 5: Prototype to Production

The last day covers the deployment lifecycle and how to scale, plus the Agent2Agent (A2A) protocol for coordinating several agents, and what production readiness looks like on Vertex AI.

The whitepaper, *Prototype to Production*, is by Sokratis Kartakis, Gabriela Hernandez Larios, Ran Li, Elia Secchi and Huang Xia. The notebooks take those two threads in turn: communication between agents, then deployment.

Why it matters: this is the step that turns a notebook prototype into something that can run, scale, and work with other agents in a real system.

- [Whitepaper: Prototype to Production](https://www.kaggle.com/whitepaper-prototype-to-production)
- [Notebook: Day 5a — Agent2Agent Communication](https://www.kaggle.com/code/kaggle5daysofai/day-5a-agent2agent-communication)
- [Notebook: Day 5b — Agent Deployment](https://www.kaggle.com/code/kaggle5daysofai/day-5b-agent-deployment)

## Before you run the code

Learn the prerequisites before running these solutions. The notebooks need a few unique configs and API keys, and the setup notes live with each notebook — usually in the comments and the setup cells at the top. Read those first so you are not stuck halfway through a lab.

## A compact map of the agent stack

Taken together, the five days sketch the agent stack in order: what an agent is, how it uses tools, how it remembers, how you measure quality, and how you ship it. All of the resources above come from Google and Kaggle's 5-Days Intensive AI Agent Course. If you only have time for one pass, read the whitepapers in order and run the notebook that matches the day you are on.

The whitepapers and their authors, for reference:

- *Introduction to Agents* — Alan Blount, Antonio Gulli, Shubham Saboo, Michael Zimmermann and Vladimir Vuskovic
- *Agent Tools & Interoperability with MCP* — Mike Styer, Kanchana Patlolla, Madhuranjan Mohan and Sal Diaz
- *Context Engineering: Sessions & Memory* — Kimberly Milam and Antonio Gulli
- *Agent Quality* — Meltem Subasioglu, Turan Bulmus and Wafae Bakkali
- *Prototype to Production* — Sokratis Kartakis, Gabriela Hernandez Larios, Ran Li, Elia Secchi and Huang Xia
