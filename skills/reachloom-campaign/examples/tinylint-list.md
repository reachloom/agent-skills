# Example: a list entry campaign (`list`)

Fictional. Tinylint is described in the [workspace example](../../reachloom-workspace/examples/tinylint.md).

## What the person said

> I want Tinylint in the awesome lists for static sites and web performance.

## The brief

```yaml brief
kind: list
name: Awesome list entries
ask: Add Tinylint to your list of static site tools.
target: Maintained "awesome" lists and resource pages for static site generators (Hugo, Astro, Eleventy, Jekyll) and for web performance, where the owner accepts additions. Write to the maintainer.
angle: Tinylint is free and open source (MIT). It scans a built static site and lists images that are bigger than they need to be. It runs in one command and in CI, and it changes no files.
exclusions: Lists that have not been updated in two years. Lists that do not accept outside additions. Paid directories. Tools that compress or edit images (these are not the same kind of tool).
```

## The call

`create_campaign` with `kind: "list"` and the four parts. Then follow the search with `get_task`.

## Why this works

- A list maintainer wants to know if the tool fits the list. The angle says what it does, what it costs and what it does not touch.
- `exclusions` skips dead lists. A dead list never answers.
- The ask names the kind of list ("static site tools"), so the writer can fit it to each one.
