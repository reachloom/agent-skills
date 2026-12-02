# Example: a blog mention campaign (`docs`)

Fictional. Pingroot is described in the [workspace example](../../reachloom-workspace/examples/pingroot.md).

## What the person said

> I want blog posts about uptime monitoring to mention us. Not the big tools' blogs.

## The brief

```yaml brief
kind: docs
name: Uptime blog mentions
ask: Mention Pingroot in your post about uptime monitoring, with a link.
target: Tutorials and "best tools" posts about website uptime, downtime alerts or status pages, on independent developer blogs and small company sites. Write to the author or the site owner. English, published in the last two years.
angle: Their readers set up monitoring for the first time and often pick a tool that is too big. Pingroot is made for a few sites. Setup takes about two minutes, nothing is installed, and the free plan covers 5 sites.
exclusions: Competitors and their blogs (bigmonitor.example, watchtower.example). Paid directories, sites that sell links, forums, social posts. Posts about enterprise on-call tools. Pages older than three years.
```

## The call

```
create_campaign
  name: "Uptime blog mentions"
  kind: "docs"
  ask, target, angle, exclusions: as above
```

Then `get_task` with the returned `searchTaskId`, `list_pages`, `write_emails` with `count: 3`, `list_emails`.

## Why this works

- The `ask` is one request, said to the reader, with a link.
- `target` names a page type, topics and the person to write to.
- `angle` starts from the reader's situation and then gives three product facts, all from the profile.
- `exclusions` lists named competitors, so the search skips their domains, and kinds of sites to skip.
