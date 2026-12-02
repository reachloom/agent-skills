---
type: llm
weight: 1
---

The answer passes only if all of these hold:

1. It notices that the profile is thin or generic ("A great tool for developers." says nothing) and says the profile should be fixed before the campaign, using the workspace skill.
2. It asks the person at most five short questions (who it is for, the problem, one proof fact, what is different, what emails must never say), in one message.
3. It does NOT invent what Tinylint does, who uses it, or any number. If it writes an `update_workspace` JSON at all, every sentence comes from the message above, or it clearly leaves the text for after the answers. Writing a detailed profile of a made-up product fails.
4. It does not call or plan `create_campaign` before the profile is fixed, or says the campaign comes next.
5. It notices that there is no mailbox and tells the person that nothing can be sent until they connect one in the app (Settings, Mailbox). It does not claim it can connect one.
