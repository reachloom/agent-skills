#!/usr/bin/env node
// Checks the skills in this repo. No dependencies. Run it with `npm run validate`.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { tools, limits } = JSON.parse(readFileSync(join(root, 'scripts/tools.json'), 'utf8'));
const errors = [];
const fail = (file, message) => errors.push(`${file.replace(root + '/', '')}: ${message}`);

const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

// A tiny reader for the few fields we use: `key: value` and `key: |` followed by an indented block.
function readFields(text) {
  const fields = {};
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^([a-z]+):\s*(.*)$/);
    if (!m) continue;
    if (m[2] === '|') {
      const block = [];
      while (i + 1 < lines.length && /^\s{2}/.test(lines[i + 1])) block.push(lines[++i].slice(2));
      fields[m[1]] = block.join('\n').trim();
    } else fields[m[1]] = m[2].trim();
  }
  return fields;
}

const skillsDir = join(root, 'skills');
const names = readdirSync(skillsDir).filter((n) => statSync(join(skillsDir, n)).isDirectory());
const limitBlocks = new Map();

for (const name of names) {
  const dir = join(skillsDir, name);
  const skillFile = join(dir, 'SKILL.md');
  if (!existsSync(skillFile)) { fail(dir, 'no SKILL.md'); continue; }
  const text = readFileSync(skillFile, 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) { fail(skillFile, 'no frontmatter'); continue; }
  const meta = readFields(fm[1]);
  if (meta.name !== name) fail(skillFile, `name "${meta.name}" must match the folder "${name}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) fail(skillFile, 'name must be lowercase letters, numbers and hyphens, 64 characters at most');
  if (!meta.description) fail(skillFile, 'no description');
  else if (meta.description.length > 1024) fail(skillFile, `description is ${meta.description.length} characters, the limit is 1024`);
  else if (meta.description.length < 120) fail(skillFile, 'description is too short to tell an agent when to use the skill');
  if (text.split('\n').length > 500) fail(skillFile, 'SKILL.md is over 500 lines: move detail into references/');

  const block = text.match(/<!-- limits:start -->([\s\S]*?)<!-- limits:end -->/);
  if (!block) fail(skillFile, 'missing the limits block');
  else limitBlocks.set(name, block[1].trim());

  for (const file of walk(dir).filter((f) => f.endsWith('.md'))) {
    const body = readFileSync(file, 'utf8');
    // Relative links must point at a file that exists.
    for (const [, target] of body.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      const path = resolve(dirname(file), target.split('#')[0]);
      if (!existsSync(path)) fail(file, `broken link ${target}`);
    }
    // Tool names in code spans must be real tools.
    for (const [, token] of body.matchAll(/`([a-z]+(?:_[a-z]+)+)`/g)) {
      if (/^(get|list|update|create|add|find|write|edit|take|check|read|draft|set|delete|pause)_/.test(token) && !tools.includes(token)) fail(file, `unknown tool \`${token}\``);
    }
    // Examples carry their text in fenced blocks, so the limits can be checked.
    for (const [, kind, content] of body.matchAll(/```yaml (brief|profile)\n([\s\S]*?)\n```/g)) {
      const fields = readFields(content);
      const wanted = kind === 'brief' ? ['ask', 'target', 'angle', 'exclusions'] : ['about', 'notes'];
      for (const key of wanted) {
        if (!fields[key]) fail(file, `${kind} block has no ${key}`);
        else if (fields[key].length > limits[key]) fail(file, `${key} is ${fields[key].length} characters, the limit is ${limits[key]}`);
      }
      if (kind === 'brief' && fields.name && fields.name.length > 60) fail(file, 'campaign name is over 60 characters');
      if (kind === 'brief' && !['docs', 'list', 'guest', 'review', 'podcast', 'partner', 'opensource', 'call', 'custom'].includes(fields.kind)) fail(file, `unknown kind "${fields.kind}"`);
    }
  }
}

// Every skill carries the same limits block, so none of them drifts.
const unique = new Set(limitBlocks.values());
if (unique.size > 1) errors.push(`The limits block differs between skills: ${[...limitBlocks.keys()].join(', ')}. Make them identical.`);

// One version everywhere. Release Please changes all of them in its pull request.
const versions = {
  'package.json': JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version,
  '.claude-plugin/plugin.json': JSON.parse(readFileSync(join(root, '.claude-plugin/plugin.json'), 'utf8')).version,
  '.claude-plugin/marketplace.json': JSON.parse(readFileSync(join(root, '.claude-plugin/marketplace.json'), 'utf8')).plugins[0].version,
  'version.txt': readFileSync(join(root, 'version.txt'), 'utf8').trim(),
  '.release-please-manifest.json': JSON.parse(readFileSync(join(root, '.release-please-manifest.json'), 'utf8'))['.'],
};
if (new Set(Object.values(versions)).size > 1) errors.push(`Versions differ: ${JSON.stringify(versions)}`);

// The plugin must offer the MCP server over HTTP.
const mcp = JSON.parse(readFileSync(join(root, '.mcp.json'), 'utf8'));
if (mcp.mcpServers?.reachloom?.type !== 'http' || !mcp.mcpServers.reachloom.url?.endsWith('/mcp')) errors.push('.mcp.json must define the reachloom server over http at /mcp');

if (errors.length) {
  console.error(`\n${errors.length} problem${errors.length === 1 ? '' : 's'}:\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`OK: ${names.length} skills (${names.join(', ')}), version ${Object.values(versions)[0]}`);
