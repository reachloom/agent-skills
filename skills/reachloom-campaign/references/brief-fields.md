# Brief fields

## How the brief is used

Reachloom gives the email writer this block, and the page search follows the same words:

```
Ask for exactly this: <ask>
Angle: <angle>
Who to contact: <target>
Avoid: <exclusions>
```

The first-email writer is told to: say once why this page made it think of the business, name the business, give the website once, make the one ask from the brief and no other, only ask whether they are open to it, and write three to six short sentences. It may set a page aside if it cannot give an honest reason the page fits. So the brief must give it enough to be honest and specific.

## `ask` (300 characters)

**What every email asks for.** One request, in one sentence, in the sender's own voice, as if said to the reader.

| Do | Do not |
| --- | --- |
| "Mention Pingroot in your post about uptime monitoring, with a link." | "Encourage prospects to try Pingroot and tailor the call to action to each one." |
| "Add Tinylint to your list of static site tools." | "Get backlinks and also book a call." |
| "Have a short 20-minute call with us." | "Increase brand awareness." |

Rules:

- One request. Two asks make two campaigns.
- Say it to the reader ("your post", "your list"), not about them.
- A goal or a plan is not an ask. "Build links" is a goal. "Add us to your list" is an ask.
- No booking link, no price, no discount, no "buy". A first email does not carry a booking link.
- Do not ask for a review, a paid placement or a specific text. The writer only asks whether they are open to it.

## `target` (500 characters)

**The kind of page and the kind of person.** Write what the search should look for and who the email goes to.

Include, when you know them:

- **Page type:** tutorial, "best tools" post, resource page, maintained list, newsletter issue, case study.
- **Topic:** the subject in the words the page would use.
- **Site type and size:** independent blog, small company site, open-source docs.
- **Person:** author, site owner, maintainer, editor.
- **Language, region or recency** if it matters: "English, published in the last two years".

Weak: "Anyone who needs uptime monitoring."

Better: "Tutorials and 'best tools' posts about website uptime, downtime alerts or status pages, on independent developer blogs and small company sites. Write to the author or the site owner. English, published in the last two years."

## `angle` (500 characters)

**Why the reader or their audience would care.** Facts about the product that fit this kind of page. The writer turns this into the one reason in the email.

- Start from the reader: what do their readers do, want or struggle with?
- Then give the product facts that answer it: a number, a feature, a limit, a price fact.
- Only facts from the profile or from the person.
- No adjectives that cannot be checked ("powerful", "seamless", "all-in-one").
- No attack on a competitor.

Weak: "Pingroot is the best, most powerful monitoring tool and saves time and money."

Better: "Their readers set up monitoring for the first time and often pick a tool that is too big. Pingroot is made for a few sites: setup takes about two minutes, nothing to install, and the free plan covers 5 sites."

## `exclusions` (500 characters)

**Who and what to leave alone.** The search and the writer both read it.

Include:

- **Competitors**, by name and domain, so pages from their sites are skipped.
- **Kinds of sites:** paid directories, sites that sell links, forums, social posts, pages older than a date, content farms.
- **Kinds of people or companies** that do not fit: large enterprises, agencies, competitors' users.
- **Topics** that look close but are not (for example "Android-only" for an iOS product).

Kinds of sites are about the email search. The campaign's Social search ignores them and keeps the rest.

This is guidance, not a hard block. For an address or a domain that must never be written to, use `add_do_not_contact`. Only the person can lift that.

## Checklist before you save

- [ ] `ask` is one request in one sentence, 300 characters or less.
- [ ] `ask` is said to the reader, not about them, and has no price, discount or booking link.
- [ ] `target` names a page type, a topic and a person.
- [ ] `angle` has at least one fact the writer can use, and every fact is from the profile or the person.
- [ ] `exclusions` has the competitors you know of, and at least one kind of site to skip.
- [ ] Each part is within its limit (300, 500, 500, 500).
- [ ] Nothing contradicts the workspace profile.
- [ ] No part tells the writer how to write ("be friendly", "keep it short"). Style instructions belong in the campaign's Automation settings, which you change with `update_campaign_settings` only when the person asks.
