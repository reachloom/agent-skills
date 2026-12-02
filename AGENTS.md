# Working on this repo

This repo holds agent skills for the Reachloom MCP server. The app lives in `../dashboard` (private), the docs in `../docs`. Check the dashboard before you change a claim about what a tool does: `dashboard/apps/web/src/lib/mcp/tools.ts` is the source of truth.

## Layout

- `skills/<name>/SKILL.md` is one skill. Keep it under 500 lines. Put detail in `references/` and worked examples in `examples/`. A skill folder must work on its own, because installers copy one folder.
- `.claude-plugin/` makes the repo a Claude Code plugin and marketplace. `.mcp.json` connects the MCP server for plugin users.
- `templates/` has files users copy into their own project.
- `evals/` has cases for `claude plugin eval`. `scripts/validate.mjs` checks the rest.

## Rules

- Run `npm run validate` before every commit.
- Write short sentences and plain words. No hype.
- Say only what the MCP tools really do. If a tool changes in the dashboard, change `scripts/tools.json` and the skills together.
- The `limits` block is the same in every SKILL.md. Change all three, or the validator fails.
- Examples are made-up companies. Never put a real workspace, customer, address or key in this repo.
- A skill never tells the agent to work around a refusal. If a tool refuses, the agent asks the person.
- Example text in ```` ```yaml brief ```` and ```` ```yaml profile ```` blocks is checked against the field limits.

## Releasing

Releases use Release Please, like the dashboard. Do not change versions by hand.

1. Commit to `main` with conventional messages: `feat:` for new or better skill guidance, `fix:` for a mistake, `docs:` or `chore:` for the rest. Use `feat!:` when a skill changes in a way that breaks how people use it.
2. Release Please opens a pull request that changes `version.txt`, `package.json`, `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` and `CHANGELOG.md`.
3. Merge it. The tag `vX.Y.Z` and the GitHub release appear, and the same workflow attaches one `.zip` per skill.

`npm run validate` checks that all the version fields match.
