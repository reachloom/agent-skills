---
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
tags: [campaign, brief]
---

Use the Reachloom campaign skill. The Reachloom MCP server is not connected in this test, so do not call any `mcp__` tools. Instead:

1. Say which questions you would ask me, if any, before you create the campaign.
2. Then write the exact arguments you would send to `create_campaign` as one JSON object, using only what I wrote below.

The workspace profile is already good. `get_status` returned: name "Pingroot", website "https://pingroot.example", about "Pingroot is uptime monitoring for small websites. It checks a site every minute and sends an alert to Slack, email or a webhook when the site goes down. The free plan covers 5 sites. It is made for freelancers and small agencies, not for large teams.", and `list_campaigns` returned no campaigns.

What I wrote:

> ok so i want more people to know about pingroot, mostly bloggers, anyone who writes about websites or hosting or devops tbh, we could get backlinks, maybe also a call with them if they are interested, we are better than uptimerobot and bigmonitor honestly, way more powerful and easy, we save people tons of time. tell them to try the free plan and use code LAUNCH20 for 20% off. also dont write to agencies. thanks
