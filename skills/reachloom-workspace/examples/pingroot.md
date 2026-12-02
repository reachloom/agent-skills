# Example: Pingroot (a small SaaS)

Fictional. Use it as a model for shape and length, not for wording.

## What the person gave

> We make uptime monitoring. Site is pingroot.example. Mostly for people with a few sites. We have a free plan.

The site says: checks every 60 seconds, alerts by Slack, email or webhook, a free plan for 5 sites, paid plans from a flat price, no agent to install, a public status page on paid plans.

## Questions asked

1. Who is it for? Freelancers and small agencies with 3 to 10 client sites.
2. What do they say before they find you? "My client's site was down all night and I found out from them."
3. One proof fact? About 200 teams use it. Do not claim more.
4. Who do people compare it with? Two big uptime tools. Names given for the campaign, not for the profile.
5. Never say? No discounts. No phone support.

## The profile

```yaml profile
about: |
  Pingroot is uptime monitoring for small websites. It checks a site every minute and sends an alert to Slack, email or a webhook when the site goes down. Setup takes about two minutes: paste a URL, choose where alerts go. There is nothing to install.
  People usually look for it after a client or a visitor told them a site was down. The free plan covers 5 sites. Paid plans have a flat price and add a public status page.
  It is made for freelancers, small agencies and people who run a few sites. It is not for large teams that need on-call schedules.
notes: |
  About 200 teams use Pingroot. Most monitor WordPress, Shopify or static sites.
  There are no discounts and no phone support. Do not call it a platform.
```

## The call

`update_workspace` with `about` and `notes` exactly as above. Then `get_status` to check.

## Why this works

- The first sentence says what it is and who for. A writer can reuse it as is.
- Every number came from the person or the site: 60 seconds, 5 sites, about 200 teams.
- "Not for large teams" helps the search skip pages about enterprise tooling.
- Notes hold limits ("no discounts"), not style.
