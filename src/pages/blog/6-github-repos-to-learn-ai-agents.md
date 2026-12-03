---
layout: ../../layouts/BlogPost.astro
title: "6 GitHub Repos to Learn AI Agents (and the LLM basics behind them)"
description: "A Kode Haven guide to six GitHub repositories for learning AI agents, from LLM fundamentals and prompt engineering through beginner lessons, advanced techniques, project code, and production ML habits."
pubDate: 2026-12-03
hero: /images/github-repos-ai-agents.webp
heroAlt: "Dashboard-style graphic with a GitHub integration and the caption 'These 10 GitHub repos taught me everything about AI agents'."
category: AI Agents
tags:
  - ai-agents
  - github
  - llm
  - learning
  - prompt-engineering
---

A post making the rounds promised ten GitHub repositories that "taught me everything about AI agents." Six of those repos are in front of us so far, and they already form a useful path: LLM basics, prompt and context engineering, a beginner course, deeper GenAI techniques, project code you can copy, and production ML habits. This guide covers those six, structured so the remaining four can be added later. Star counts were fetched from the GitHub API on 3 December 2026.

## 1. Hands-On Large Language Models

This is the official code repository for the O'Reilly book *Hands-On Large Language Models*, by Jay Alammar and Maarten Grootendorst (30,557 stars as of Dec 2026). The Jupyter notebooks run from language models, tokens, embeddings, and transformers through classification, prompt engineering, retrieval-augmented generation, multimodal models, and fine-tuning. The maintainers recommend Google Colab.

It suits anyone who wants the LLM foundation before jumping into agents. Work through the notebooks in chapter order, or start at prompt engineering and RAG if you already know the basics.

- [Repository: HandsOnLLM/Hands-On-Large-Language-Models](https://github.com/HandsOnLLM/Hands-On-Large-Language-Models)

## 2. AI Agents for Beginners

Microsoft's free course is the most structured starting point here. The repository now describes itself as *18 Lessons to Get Started Building AI Agents* (81,660 stars as of Dec 2026). An earlier share called it a 12-lesson series; the materials have since grown. Early lessons cover use cases, frameworks, design patterns, tool use, agentic RAG, planning, and multi-agent systems. Later ones include MCP, A2A and NLWeb, context engineering, memory, deployment, and security.

It suits beginners who want a guided path to a first working agent. Start with Course Setup, then go lesson by lesson.

- [Repository: microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners)

## 3. GenAI Agents

[Nir Diamant](https://github.com/NirDiamant)'s *GenAI_Agents* repository collects tutorials and implementations — more than 50 of them, according to the project, from basic conversational bots to complex multi-agent systems (25,198 stars as of Dec 2026). The code is in Jupyter notebooks, and the range is the point: a catalogue of techniques rather than a single linear course.

It suits people who have finished a beginner path and want more patterns to study. Run one basic tutorial, then pick a more advanced multi-agent example close to a problem you actually have.

- [Repository: NirDiamant/GenAI_Agents](https://github.com/NirDiamant/GenAI_Agents)

## 4. Made With ML

[Goku Mohandas](https://github.com/GokuMohandas)'s *Made With ML* course covers designing, developing, deploying, and iterating on production-grade ML applications (50,337 stars as of Dec 2026). Lessons live on [madewithml.com](https://madewithml.com/), with the code in this repository. It is broader than agents, which is useful: shipping an agent still means treating it as a system you can test, deploy, and improve. It suits builders who can already train or prompt a model and now need to ship something reliable. Follow the course site with the repo open, and use the deploy and iterate sections as a production checklist.

- [Repository: GokuMohandas/Made-With-ML](https://github.com/GokuMohandas/Made-With-ML)

## 5. Prompt Engineering Guide

DAIR.AI's *Prompt Engineering Guide* collects guides, papers, lessons, and notebooks on prompt engineering, context engineering, RAG, and AI agents (80,540 stars as of Dec 2026). There is a web version at [promptingguide.ai](https://www.promptingguide.ai/). It suits practitioners who want a living reference, not only a one-pass course. Read the core prompt engineering guides first, then come back for context engineering, RAG, and agents as those topics come up elsewhere.

- [Repository: dair-ai/Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide)

## 6. Hands-On AI Engineering

This repository is a curated collection of practical AI projects — including OCR systems, RAG pipelines, and AI agents — that you can copy and adapt (4,144 stars as of Dec 2026). The code is in Python. Projects use OpenAI, Anthropic, Google, and open-source models. The agents category includes examples such as a multi-agent research assistant with memory.

It suits developers who learn fastest from working code they can fork. Clone one project close to something you want to build, get it running, then change the tools, prompts, or data to fit your case.

- [Repository: Sumanth077/Hands-On-AI-Engineering](https://github.com/Sumanth077/Hands-On-AI-Engineering)

## A suggested order

1. *Hands-On Large Language Models* for the foundations.
2. *Prompt Engineering Guide* alongside it, as a companion reference.
3. *AI Agents for Beginners* for a structured first agent.
4. *GenAI Agents* to widen the set of techniques.
5. *Hands-On AI Engineering* to adapt a real project.
6. *Made With ML* when you care about deployment, iteration, and reliability.

Swap 4 and 5 if you would rather start from a concrete project than from more tutorials.

## More to come

The original list had ten repositories. These are the first six. When the remaining four are available, they can be added below as entries 7–10 without changing the path above.

Six repos will not teach you everything, but they cover a lot of ground. Start with the foundations, build one agent end to end, then steal structure from the project code.
