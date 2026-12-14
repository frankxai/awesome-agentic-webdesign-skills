#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = join(root, 'skills');
const registryPath = join(root, 'registry', 'registry.json');
const errors = [];

function parseFrontmatter(text) {
  const normalized = text.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) return null;
  const end = normalized.indexOf('\n---\n', 4);
  if (end === -1) return null;
  const raw = normalized.slice(4, end);
  const out = {};
  for (const line of raw.split('\n')) {
    if (!line.trim() || line.startsWith(' ')) continue;
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
    out[key] = val;
  }
  return out;
}

if (!existsSync(registryPath)) {
  errors.push('Missing registry/registry.json');
}
if (!existsSync(skillsDir)) {
  errors.push('Missing skills/ directory');
}

const registry = existsSync(registryPath)
  ? JSON.parse(readFileSync(registryPath, 'utf8'))
  : { entries: [] };

const diskSlugs = existsSync(skillsDir)
  ? readdirSync(skillsDir)
      .filter((name) => statSync(join(skillsDir, name)).isDirectory())
      .sort()
  : [];

const regEntries = new Map();
for (const entry of registry.entries ?? []) {
  regEntries.set(entry.name, entry);
  if (!diskSlugs.includes(entry.name)) {
    errors.push(`registry.json entry '${entry.name}' missing from skills/`);
  }
}

for (const slug of diskSlugs) {
  if (!regEntries.has(slug)) {
    errors.push(`skills/${slug} missing from registry/registry.json`);
  }

  const skillDir = join(skillsDir, slug);
  const skillMdPath = join(skillDir, 'SKILL.md');
  if (!existsSync(skillMdPath)) {
    errors.push(`skills/${slug}/SKILL.md missing`);
    continue;
  }

  const content = readFileSync(skillMdPath, 'utf8');
  if (/\$\d/.test(content)) {
    errors.push(`skills/${slug}/SKILL.md contains forbidden $<digit> token`);
  }

  const fm = parseFrontmatter(content);
  if (!fm) {
    errors.push(`skills/${slug}/SKILL.md missing valid YAML frontmatter`);
  } else {
    if (fm.name !== slug) {
      errors.push(`skills/${slug}/SKILL.md name '${fm.name}' does not match folder '${slug}'`);
    }
    if (!fm.description || fm.description.length > 1024) {
      errors.push(`skills/${slug}/SKILL.md missing or oversized description`);
    }
    if (!fm.license) {
      errors.push(`skills/${slug}/SKILL.md missing license`);
    }
    const regEntry = regEntries.get(slug);
    if (regEntry) {
      if (regEntry.path !== `skills/${slug}`) {
        errors.push(`registry.json ${slug}.path expected 'skills/${slug}', got '${regEntry.path}'`);
      }
      if (regEntry.description !== fm.description) {
        errors.push(`registry.json ${slug}.description drifted from SKILL.md frontmatter`);
      }
    }
  }

  const requiredFiles = [
    'references/checklist.md',
    'evals/cases.yaml',
    'evals/should-trigger/case.yaml',
    'evals/should-not-trigger/case.yaml',
  ];
  for (const rel of requiredFiles) {
    const target = join(skillDir, rel);
    if (!existsSync(target) || readFileSync(target, 'utf8').trim().length === 0) {
      errors.push(`skills/${slug}/${rel} missing or empty`);
    }
  }
}

if (errors.length > 0) {
  console.error(JSON.stringify({ verdict: 'FAIL', skillCount: diskSlugs.length, errors }, null, 2));
  process.exit(1);
}

console.log(JSON.stringify({ verdict: 'PASS', skillCount: diskSlugs.length, registryEntries: regEntries.size }, null, 2));
