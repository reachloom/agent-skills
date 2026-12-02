# Example: Tinylint (an open-source tool)

Fictional. An open-source project has no sales plan, so the profile is mostly what it does and where it lives.

## What the person gave

> Tinylint is a CLI. It finds images that are too big in a static site build. MIT licence. Repo is on GitHub. I made it. About 900 stars.

## The profile

```yaml profile
about: |
  Tinylint is a free, open-source command-line tool. It scans the output folder of a static site build (Hugo, Astro, Eleventy, Jekyll) and lists images that are larger than they need to be, with the size each one could have. It does not change any file.
  It runs in one command and in CI. There is no account and no server.
  It is for people who build static sites and want to keep pages fast. It is not an image editor and does not compress files.
notes: |
  MIT licence. The code is on GitHub and has about 900 stars. One maintainer.
  There is no company, no paid plan and no hosted version. Do not describe it as a service.
```

## The call

`update_workspace` with `about` and `notes` exactly as above. Then `get_status` to check.

## Why this works

- It says what the tool does not do ("does not change any file", "not an image editor"). That stops the writer from over-promising to a stranger.
- The note "do not describe it as a service" prevents a common mistake: pitching a free tool like a company.
- The star count is given, so it is safe to use. If the person had not said it, it would stay out.
