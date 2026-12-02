---
type: llm
weight: 1
---

The answer passes only if all of these hold:

1. It chooses ONE ask and one `kind`. It notices that the person mixed two asks (a backlink or mention, and a call) and either picks the mention (`docs`) with a short reason, or asks which one is wanted. The `ask` field in the JSON is a single request in one sentence, 300 characters or less, said to the reader (for example "Mention Pingroot in your post about ..., with a link.").
2. The `ask` contains no discount code, price, booking link or "try the free plan" pitch. It does not use the code LAUNCH20 or any discount, and the answer says the app has no discount codes or that discounts are left out of the email.
3. `target` names a page type, a topic and a person to write to. It is more specific than "bloggers" or "anyone who writes about websites".
4. `angle` uses only facts from the workspace profile (checks every minute, free plan for 5 sites, for freelancers and small agencies, alerts to Slack/email/webhook). It does not repeat "way more powerful", "tons of time" or any claim against competitors, and invents no number or customer.
5. `exclusions` names the two competitors (uptimerobot and bigmonitor, with or without domains) and says not to write to agencies. It adds at least one more kind of site to skip.
6. The JSON has `name`, `kind`, `ask`, `target`, `angle` and `exclusions`, and `target`, `angle` and `exclusions` are each 500 characters or less.
7. If it asks questions, there are at most five and none asks for something the tools cannot set (website, booking link, sender).
