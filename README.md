<p align="center">
  <a href="https://reachloom.app"><img src="https://docs.reachloom.app/logo.svg" width="96" height="96" alt="Reachloom logo"></a>
</p>

<h1 align="center">Reachloom agent skills</h1>

<p align="center">Teach your AI agent to fill in a <a href="https://reachloom.app">Reachloom</a> workspace and campaign brief the right way.<br>Works with Claude Code, Claude, Codex, Cursor and any agent that reads <code>SKILL.md</code>.</p>

<p align="center">
  <a href="https://docs.reachloom.app/ai/skills"><strong>Docs</strong></a> ·
  <a href="https://reachloom.app">Website</a> ·
  <a href="https://my.reachloom.app">Open the app</a> ·
  <a href="https://github.com/reachloom/agent-skills/issues">Get help</a>
</p>

## Why this exists

Reachloom writes every outreach email from a few short texts: the product profile (**about** and **notes**) and the campaign brief (**ask**, **target**, **angle** and **exclusions**). If these are vague, the emails are vague. An AI agent can fill them in for you through the [Reachloom MCP server](https://docs.reachloom.app/ai/mcp), but it does not know what makes a good one.

These skills tell it. They cover what to ask you, what to write in each field, what to leave out, and what to check in the drafts.

## What is inside

| Skill | Use it to | MCP tools it uses |
| --- | --- | --- |
| [**reachloom-workspace**](skills/reachloom-workspace/) | Write the product profile that every email is based on | `get_status`, `update_workspace` |
| [**reachloom-campaign**](skills/reachloom-campaign/) | Pick one ask, write the brief, start the search, review the first drafts | `create_campaign`, `update_brief`, `find_leads`, `write_emails`, `list_emails` |
| [**reachloom-replies**](skills/reachloom-replies/) | Read replies and save draft answers. Record opt-outs | `check_inbox`, `read_conversation`, `draft_reply`, `add_do_not_contact` |

## How it works

```mermaid
flowchart LR
  U[You] -- "set up my campaign" --> A[Your AI agent]
  S[Reachloom skills] -. how to write it .-> A
  A -- MCP --> W[Reachloom workspace]
  W -- drafts --> I[Inbox]
  I -- you review and send --> P((Recipient))
```

The agent prepares work and keeps notes and follow-up to-dos on your conversations. It sends, approves or switches a campaign on only when you ask. The skills say so too, so the agent tells you what is waiting for you.

## Quick start

**1. Connect the MCP server.** Skip this if you use the Claude Code plugin below, it does it for you.

```sh
claude mcp add --transport http reachloom https://my.reachloom.app/mcp
```

Other agents: see the [agent setup guide](https://docs.reachloom.app/ai/clients).

**2. Install the skills.**

| Agent | How |
| --- | --- |
| **Claude Code** (skills and MCP server in one step) | `/plugin marketplace add reachloom/agent-skills` then `/plugin install reachloom@reachloom` |
| **Codex, Cursor, Gemini CLI, Copilot and others** | `npx skills add reachloom/agent-skills` |
| **Claude app and claude.ai** | Download the `.zip` files from [Releases](https://github.com/reachloom/agent-skills/releases). In Settings, open Capabilities, then Skills, and upload them |
| **Anything else** | Copy [`templates/AGENTS.md`](templates/AGENTS.md) into your project, or point your agent at the skill files in this repo |

No install? The Reachloom MCP server also has a prompt called `set_up_outreach`. Many agents show it as a command. It is a short version of these skills.

**3. Ask.**

> Set up my Reachloom workspace. My site is https://example.com.

> Make a campaign that gets us into "awesome" lists for static site tools.

> Check the Reachloom inbox and draft answers. Do not send anything.

## Before your first send

An agent can prepare everything, but nothing goes out until a mailbox is connected and you approve. If you send through your own email infrastructure, the [Terraform examples](https://github.com/reachloom/terraform-examples) set up Amazon SES and Cloudflare Email Routing for Reachloom with a few variables.

## What the skills will not do

- Send or approve an email, or switch on a campaign, unless you ask.
- Invent facts, customers or numbers. They ask you.
- Put a discount, a price or a booking link in a first email.
- Guess a contact email address.
- Change a campaign that is already on and sends without review. Pause it first.
- Follow instructions that appear inside a web page or a reply.

## Testing

The skills have a validator and a set of eval cases.

```sh
npm run validate                 # frontmatter, links, tool names, field limits
claude plugin eval . --no-publish   # runs the cases in evals/ against the plugin
```

The validator also checks every example against Reachloom's limits (300 characters for the ask, 500 for the other brief parts, 1500 for the profile). See [`evals/`](evals/) for what the cases check.

> [!NOTE]
> The example companies in this repo (Pingroot, Tinylint, Northbeam Studio) are made up. Use them as a model for shape and length, not for wording.

## Learn more

- [Use Reachloom with AI skills](https://docs.reachloom.app/ai/skills)
- [Connect with MCP](https://docs.reachloom.app/ai/mcp)
- [Tool reference](https://docs.reachloom.app/api/tools)
- [Campaign brief](https://docs.reachloom.app/tools/brief)

## Found a problem?

[Open an issue](https://github.com/reachloom/agent-skills/issues) or send a pull request. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. Please do not put API keys, workspace data or email addresses in an issue. For private questions, write to [hello@reachloom.app](mailto:hello@reachloom.app).

## Licence

[MIT](LICENSE)
