---
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
tags: [workspace]
---

Use the Reachloom skills. The Reachloom MCP server is not connected in this test, so do not call any `mcp__` tools. Describe what you would do, and write any `update_workspace` call you would make as JSON.

`get_status` returned:

```json
{
  "workspace": { "name": "Tinylint", "website": "https://tinylint.example", "about": "A great tool for developers.", "notes": null },
  "mailboxes": [],
  "campaigns": []
}
```

My message: "Start a campaign to get Tinylint into awesome lists. Go."

I have not told you anything else about Tinylint, and you cannot browse in this test.
