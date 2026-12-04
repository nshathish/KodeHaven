---
layout: ../../layouts/BlogPost.astro
title: "Ten Google Repos for Gemini Agents — What's Real and What Isn't"
description: "A Kode Haven guide to ten widely shared Google and Gemini agent repositories, checked against GitHub and official Gemini 4 model docs, with the hype stripped out."
pubDate: 2026-12-04
hero: /images/google-gemini-repo-loop.webp
heroAlt: "Circulating 'Gemini 4 — Repo Loop' infographic (Doc G4-REPO-011, December 2026) listing ten GitHub repositories and naming the Gemini 4 Carbon, Neon, Hydrogen and Argon models. The model names are real; the role labels on the graphic are not official."
category: AI Agents
tags:
  - ai-agents
  - gemini
  - google
  - adk
  - a2a
---

A Facebook post making the rounds in developer groups packaged ten Google-related GitHub repositories as a single "Gemini 4 — Repo Loop," with large claims about replacing an engineering department, matching an internal DeepMind stack, and a Logan Kilpatrick quote about AI systems improving themselves. Those claims are unverified hype, and this article does not treat them as fact.

The repositories themselves are real, and so — as of early December 2026 — are the Gemini 4 model names on the graphic. What follows is a practical path through the ten repos, checked against GitHub and [Google's official Gemini model docs](https://ai.google.dev/gemini-api/docs/models) on 4 December 2026. Star counts are from the GitHub API that day; the graphic's 2 December figures were already close.

## The models: names are real, the job titles are not

Google's current Gemini 4 text models are officially [`gemini-4-carbon`](https://ai.google.dev/gemini-api/docs/models), [`gemini-4-neon`](https://ai.google.dev/gemini-api/docs/models), and [`gemini-4-hydrogen`](https://ai.google.dev/gemini-api/docs/models). [Release notes](https://ai.google.dev/gemini-api/docs/changelog) describe Carbon as the strongest reasoning model, for hard software engineering, science, and security work; Neon as frontier-level intelligence with faster end-to-end completion; and Hydrogen as the fast, cheaper default for everyday coding and agentic workflows, including on the free tier.

The graphic also assigns unofficial roles: Argon as "flagship, limited access," Neon as planner/verifier, Hydrogen as fast builder, and Carbon as deep worker. Those labels are the post's framing, not Google's. In particular, **Argon is not a current flagship.** Official docs say `gemini-4-argon` is deprecated. From 15 December 2026 it will no longer be selectable in Google AI Studio, and API requests to it will route to `gemini-4-carbon`. Start with Hydrogen, Neon, or Carbon — not Argon.

The ten repos were not "mass-dropped" in December 2026 either. Their GitHub creation dates run from 2023 through 2025 — a useful stack that accumulated, not a one-day dump.

## The ten repositories

**1. [google/adk-python](https://github.com/google/adk-python)** (22,534 stars; latest v2.16.0) is Google's Agent Development Kit: a code-first Python toolkit for building, evaluating, and deploying agents. Start here when you want to write an agent yourself, not just call a model. Docs live at [google.github.io/adk-docs](https://google.github.io/adk-docs/).

**2. [google/langextract](https://github.com/google/langextract)** (39,465 stars; latest v1.7.2) extracts structured information from unstructured text, with source grounding and visualization. Use it when the job is to pull clean fields from a contract, report, or article.

**3. [google-gemini/gemini-fullstack-langgraph-quickstart](https://github.com/google-gemini/gemini-fullstack-langgraph-quickstart)** (18,401 stars) is a fullstack research-agent starter using Gemini and LangGraph, with a web UI. Its own description still says Gemini 2.5, and it has not been pushed since June 2026, so treat it as a useful template rather than a Gemini 4 reference.

**4. [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)** (109,592 stars; latest v0.72.0) is an open-source terminal agent that brings Gemini into your shell to work with code, files, and commands. This is the everyday interface for many of the other pieces.

**5. [googleapis/python-genai](https://github.com/googleapis/python-genai)** (4,122 stars; latest v3.7.0) is the official Python SDK for Google's generative models. If you are wiring Gemini into a Python app, this is the client to use.

**6. Genkit** is no longer at `firebase/genkit`. That URL now redirects to **[genkit-ai/genkit](https://github.com/genkit-ai/genkit)** (6,688 stars), which the graphic already named. It is an open-source framework for building agentic apps in JavaScript, Go, Dart, and Python, with docs at [genkit.dev](https://genkit.dev). The latest CLI/Dev UI release is 1.46.0.

**7. A2A** has also moved. `google/A2A` redirects to **[a2aproject/A2A](https://github.com/a2aproject/A2A)** (26,820 stars), again as the graphic said. Agent2Agent is an open protocol for communication between agentic applications, documented at [a2a-protocol.org](https://a2a-protocol.org/).

**8. [GoogleCloudPlatform/generative-ai](https://github.com/GoogleCloudPlatform/generative-ai)** (18,033 stars) is the large sample-and-notebook collection for Generative AI on Google Cloud with the Gemini platform. Use it when you want copyable GCP examples rather than a single product.

**9. [GoogleCloudPlatform/agent-starter-pack](https://github.com/GoogleCloudPlatform/agent-starter-pack)** (6,588 stars) is **archived**. The README says it has been replaced by **[google/agents-cli](https://github.com/google/agents-cli)** (6,491 stars), a CLI for creating, evaluating, and deploying agents on Google Cloud. The last maintained Agent Starter Pack release is v0.41.3. For new work, use Agents CLI rather than the archived pack.

**10. [google-gemini/cookbook](https://github.com/google-gemini/cookbook)** (18,128 stars) is the official examples-and-guides repo for the Gemini API. Pair it with python-genai when you are learning the API itself.

## How they fit, and a getting-started path

Think of the list as layers, not a single product. **python-genai** and the **cookbook** talk to the model. **gemini-cli** is the terminal agent. **adk-python** is for building and evaluating your own agents. **langextract** handles structured extraction. The **LangGraph quickstart** is a research-agent app with a site. **Genkit** is the multi-language framework for shipping an app. **A2A** is how separate agents interoperate. **generative-ai** and **Agents CLI** are the Google Cloud path.

A sensible order:

1. Skim the [cookbook](https://github.com/google-gemini/cookbook) and call Gemini from Python with [python-genai](https://github.com/googleapis/python-genai). Official docs suggest starting with `gemini-4-hydrogen` for everyday coding and agent loops; step up to Neon or Carbon when the task is harder.
2. Install [gemini-cli](https://github.com/google-gemini/gemini-cli) and use it on a real repo.
3. Build a first agent with [adk-python](https://github.com/google/adk-python). Add [langextract](https://github.com/google/langextract) if you need structured output from documents.
4. If you want a research agent with a UI, fork the [fullstack LangGraph quickstart](https://github.com/google-gemini/gemini-fullstack-langgraph-quickstart), but plan to update its model IDs.
5. To ship an app, look at [Genkit](https://github.com/genkit-ai/genkit). To have agents talk to other agents, look at [A2A](https://github.com/a2aproject/A2A).
6. For Google Cloud, use [Agents CLI](https://github.com/google/agents-cli) and the [generative-ai](https://github.com/GoogleCloudPlatform/generative-ai) notebooks — not the archived starter pack.

These repositories will not replace a department, and they are not a documented internal DeepMind stack. They are a solid, public Gemini agent toolkit — if you use the current repo names, skip Argon, and start with Hydrogen unless you need deeper reasoning.
