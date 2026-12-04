---
layout: ../../layouts/BlogPost.astro
title: "Seven GitHub Repos for Turning Claude into a Team of Agents"
description: "A Kode Haven guide to seven repositories for multi-agent Claude workflows, checked against GitHub and Anthropic's write-up of its orchestrator-worker research system."
pubDate: 2026-12-04
hero: /images/claude-multi-agent-repos.webp
heroAlt: "Graphic listing GitHub repositories for building multi-agent Claude workflows, including Claude Code, cookbooks, skills, CrewAI, LangGraph and MCP servers."
category: AI Agents
tags:
  - ai-agents
  - claude
  - anthropic
  - mcp
  - multi-agent
---

A post circulating in local-LLM communities describes how Anthropic turned Claude from a single chatbot into a team of agents working in parallel: a lead agent reads the task, hands pieces to a few workers, then merges what they bring back. That is a fair sketch of the orchestrator-worker pattern Anthropic published on 13 June 2025 in [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system) (the older `/engineering/` URL now redirects there). In that system a lead agent plans the work and spawns specialized subagents that search and reason in parallel, then synthesizes their findings.

The same post listed seven free GitHub repositories for trying the idea yourself. The list is still a useful starting point, but several claims — star counts, version numbers, and especially the MCP servers — are out of date. Figures below were fetched from the GitHub API on 4 December 2026.

## 1. Claude Code

[anthropics/claude-code](https://github.com/anthropics/claude-code) is Anthropic's agentic coding tool for the terminal (158,077 stars). The latest release is **v2.1.336**. The post said subagents run in parallel by default as of **v2.1.198**. The changelog for that version is close, but not quite those words: "Subagents now run in the background by default, so Claude keeps working while they run and is notified when they finish." That is what makes parallel work practical, and it is still in effect in current releases. If you have never run subagents, this is the place to start.

## 2. Claude Cookbooks

[anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) is the official notebook collection (55,652 stars). The older name `anthropics/anthropic-cookbook` now redirects here. Under `patterns/agents` you will find a reference implementation of Anthropic's earlier essay [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents). That README lists **Orchestrator-Subagents** as an advanced workflow; the notebook itself is titled [Orchestrator-Workers Workflow](https://github.com/anthropics/claude-cookbooks/blob/main/patterns/agents/orchestrator_workers.ipynb). Alongside it are [Async Multi-Agent Orchestration](https://github.com/anthropics/claude-cookbooks/blob/main/patterns/agents/async_multi_agent_orchestration.ipynb) and other workflow notebooks. Managed-agent examples live in the `managed_agents` folder, including notebooks for coordinating a specialist team and watching subagents live. If you already know your way around subagents, start here, and make orchestrator-workers the first pattern you run.

## 3. Skills

[anthropics/skills](https://github.com/anthropics/skills) is Anthropic's public Agent Skills repository (204,254 stars). Skills are folders of instructions, scripts, and resources that Claude loads for specialized tasks. The post's claim about PDFs, documents, spreadsheets, and slides checks out: the repo includes `pdf`, `docx`, `xlsx`, and `pptx` skills, among others. You can register the repo as a Claude Code plugin marketplace and install the document-skills or example-skills plugins.

## 4. Awesome Claude Code Subagents

[VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) is a community collection of specialist subagents you can drop into `.claude/agents/` or `~/.claude/agents/` (26,919 stars). The post said 100+. The README now describes **161+** subagents across 10 categories, and also offers installation as a Claude Code plugin. Useful once you have the orchestrator pattern working and want pre-built specialists rather than writing every agent definition yourself.

## 5. CrewAI

[crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) is a Python framework for orchestrating role-playing, autonomous agents, with roles, tasks, and tools (61,499 stars). Two numbers in the post need updating: it is well past "53K+" stars, and the latest GitHub release is **1.15.49**, not v1.14.7. Reach for this when you want a general Python multi-agent framework rather than staying inside Claude Code.

## 6. LangGraph

[langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) is LangChain's library for building resilient agents (45,817 stars; the post said 28K+). The latest release is **langgraph==1.2.25**. It is a good fit if you think in graphs, state machines, and long-running workflows rather than a fixed crew of roles.

## 7. MCP servers — with an important caveat

[modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) is the official collection of MCP *reference* implementations (92,529 stars; latest release **v2.6.0**). The post described it as 20+ servers for Google Drive, Slack, Postgres, Puppeteer, and others. That list is no longer what lives in the active repo.

Google Drive, Slack, PostgreSQL, and Puppeteer — along with several other early reference servers — were moved to [modelcontextprotocol/servers-archived](https://github.com/modelcontextprotocol/servers-archived). That repository is archived and unmaintained, and its README states that no security guarantees are provided. The active `servers` repo now holds a smaller set of educational reference servers: Everything, Fetch, Filesystem, Git, Memory, Sequential Thinking, and Time. For a catalogue of published servers, the project points you to the [MCP Registry](https://registry.modelcontextprotocol.io/). Slack's archived entry notes that a server is now maintained by [Zencoder](https://github.com/zencoderai/slack-mcp-server). Treat the archived copies as history, not something to run in production.

## Getting started

A sensible path matches the advice in the original post, with the facts above in mind:

1. If you have never run subagents, install [Claude Code](https://github.com/anthropics/claude-code) at a current release (anything after v2.1.198 has background subagents as the default) and try delegating a task to a couple of workers.
2. If you already have that loop working, open the [cookbooks](https://github.com/anthropics/claude-cookbooks) and run the orchestrator-workers notebook first, then the async multi-agent notebook.
3. Add [document skills](https://github.com/anthropics/skills) when the work involves PDFs, Word files, spreadsheets, or slides, and browse the VoltAgent collection if you want ready-made specialists.
4. Move to CrewAI or LangGraph only when you need a standalone Python framework.
5. For tools and data sources, use maintained MCP servers from the registry — not the archived Google Drive, Slack, Postgres, or Puppeteer examples.

Seven repos will not turn a chatbot into a production research org on their own, but they cover the stack the official write-up describes: a lead agent, workers in parallel, and tools to give them something to do. Start with the orchestrator-workers pattern, and keep the MCP archive warning in view before you copy an old server into a real environment.
