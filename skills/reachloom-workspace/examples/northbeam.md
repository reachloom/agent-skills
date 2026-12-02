# Example: Northbeam Studio (a small agency)

Fictional. A service business sells people, so the profile says who does what and for whom.

## What the person gave

> We are 4 people. We fix slow Shopify stores. Mostly stores with 50 to 500 products. We do audits and fixes. Fixed price. We have done about 60 stores.

## The profile

```yaml profile
about: |
  Northbeam Studio is a four-person team that makes Shopify stores faster. It does a speed audit first, then fixes what the audit finds: heavy images, slow theme code and too many apps.
  Work is done at a fixed price, agreed after the audit. The usual client has a store with 50 to 500 products and a theme that was slow from the start or got slower with every app.
  It is not a general web agency. It does not design stores or run ads.
notes: |
  About 60 stores so far. The audit is paid, not free.
  Do not promise a specific speed score or a sales increase.
```

## The call

`update_workspace` with `about` and `notes` exactly as above. Then `get_status` to check.

## Why this works

- It names one thing the team does, and says what it does not do.
- "Fixed price, agreed after the audit" and "the audit is paid" are facts that stop wrong promises in a first email.
- It says what not to promise. Emails from a service business often claim results.
