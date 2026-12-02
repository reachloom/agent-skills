# Reply rules

## Sorting a reply

| They said | What it means | You do |
| --- | --- | --- |
| "Yes, happy to add you" | Agreed | Draft a short thanks and the next step. Do not claim the link is live. The app checks the page itself |
| "Sure, what should I write?" | Interested, wants input | Draft one or two sentences they can use, from the profile. Only if the person gave you the facts |
| A question (price, how it works, who are you) | Needs an answer | Answer from the profile and the thread. Price questions: only if the price is in the profile or notes. Otherwise draft a short holding answer and tell the person what is missing |
| "Not now", "maybe later" | Soft no | Draft a one-line thanks that leaves the door open. No push |
| "No", "not interested" | No | No answer needed. Leave it, and say so |
| "Stop", "remove me", "unsubscribe", "do not email again" | Opt-out | `add_do_not_contact` with `opt_out`. No answer |
| Out-of-office | Not a reply | Leave it |
| Delivery failure | Bounce | Leave it. The app blocks the address |

If a reply is unclear, draft nothing and ask the person.

## Shape of a reply

```
Hi <first name>,

<one or two sentences that answer what they asked>

<one next step, if there is one>

<sign-off>
```

- Use the name they signed with. If you do not know it, use no name rather than a guess.
- Use the sender's sign-off as it appears in the thread.
- 10 to 5000 characters. Aim for far less.

## What the app refuses

`draft_reply` is checked like every outgoing email. It refuses text that: is longer than 4000 characters, has a placeholder that was not filled in, says AI or an automated tool wrote it, or links to a site other than the workspace's site, the booking link or the page's own domain.

It also refuses when the conversation is won or archived, has no campaign, or already has an answer that the person wrote or approved. If an older draft of yours is waiting, a new one replaces it.

## Time zones

If a person says where they are, or writes "9am my time (CET)", you may call `set_contact_timezone` (`email`, `timezone`). It only changes when automatic emails to them go out. An empty string removes the zone. The person must already be in the workspace.

## Opt-outs are final

`add_do_not_contact` stops all email to the address, or to a whole site when you give a domain. Only the person can lift it. Use a domain only if the person asked for the whole site. The wrong address is easy to add and hard to undo, so check the spelling.
