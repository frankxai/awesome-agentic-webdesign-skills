# Awesome Agentic Webdesign Skills

Curated, evaluated skills, discovery rubrics, and implementation checklists for making web applications **reference-locked, machine-discoverable, and fail-closed agent-operable**.

> Canonical upstream source: [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library) (`MIT` licensed).

## Included Skills

| Skill | Focus | Verification |
|---|---|---|
| [`agentic-web-readiness`](skills/agentic-web-readiness/SKILL.md) | Six-pillar HTTP discovery (`llms.txt`, `Vary: Accept` Markdown negotiation, RFC 9727 `api-catalog`, A2A `agent-card.json`, MCP `mcp.json`, JSON-LD `@graph`) | [Checklist](skills/agentic-web-readiness/references/checklist.md) |
| [`cinematic-refero-webdesign`](skills/cinematic-refero-webdesign/SKILL.md) | Reference-locked UI architecture, WCAG AA token staircases, static-first RSC hierarchy, reduced-motion parity | [Checklist](skills/cinematic-refero-webdesign/references/checklist.md) |
| [`nextjs-shadcn-registry-architect`](skills/nextjs-shadcn-registry-architect/SKILL.md) | Build-time compiled shadcn `/r/*.json` registries, Next.js 16 async params, path-traversal guards | [Checklist](skills/nextjs-shadcn-registry-architect/references/checklist.md) |
| [`vercel-ui-sdk-agent-bridge`](skills/vercel-ui-sdk-agent-bridge/SKILL.md) | Headless UI state reducers with deep-frozen detached `state`/`snapshot()` and `allow()` human gates | [Checklist](skills/vercel-ui-sdk-agent-bridge/references/checklist.md) |
| [`webmcp-browser-tools`](skills/webmcp-browser-tools/SKILL.md) | W3C WebMCP (`document.modelContext ?? navigator.modelContext`) tools with Zod `.strict()`, taint tags, and `requestUserInteraction` gates | [Checklist](skills/webmcp-browser-tools/references/checklist.md) |

## Install

```bash
npx skills add frankxai/claude-skills-library --skill agentic-web-readiness
npx skills add frankxai/claude-skills-library --skill cinematic-refero-webdesign
npx skills add frankxai/claude-skills-library --skill nextjs-shadcn-registry-architect
npx skills add frankxai/claude-skills-library --skill vercel-ui-sdk-agent-bridge
npx skills add frankxai/claude-skills-library --skill webmcp-browser-tools
```

## Rubrics & Rankings

- [Agent readiness 2026 rubric (0-100 + Pillar 6 safety gate)](rubrics/agent-readiness-2026-rubric.md)
- [Ranked agentic webdesign & readiness suite](rankings/agentic-web-readiness.md)
- [Machine-readable skill registry](registry/registry.json)

## Validate Locally

```bash
node scripts/validate.mjs
```

## License

MIT — see [LICENSE](LICENSE).
