<div align="center">

<a href="https://www.frankx.ai/agent-ready">
  <img src="assets/readme/hero.webp" width="100%" alt="Mini Frank, two designers and the robot crew compare a page layout with printed references">
</a>

<h1>Awesome Agentic Webdesign Skills</h1>

<p><strong>Reference-locked Next.js 16, shadcn <code>/r/*.json</code> registries, W3C WebMCP tools, and fail-closed UI bridges.</strong></p>

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-111827?style=flat-square" alt="MIT License" /></a>
  <a href="https://github.com/frankxai/claude-skills-library"><img src="https://img.shields.io/badge/Built_on-SIP-0057ff?style=flat-square" alt="Built on SIP" /></a>
  <a href="https://www.frankx.ai/agent-ready"><img src="https://img.shields.io/badge/Live_Studio-frankx.ai%2Fagent--ready-0ea5e9?style=flat-square" alt="Live Studio" /></a>
  <a href="https://docs.starlightintelligence.ai/agentic-web-standard"><img src="https://img.shields.io/badge/Docs-6--Pillar_Standard-10b981?style=flat-square" alt="Docs Standard" /></a>
</p>

</div>

---

Most websites greet coding and browser agents with hydrated layout chrome and fragile selectors. These five skills give your agent exact workflows and verification checklists to make web apps **discoverable, deterministic, and human-gated**—without adding bloat.

## Quickstart

```bash
npx skills add frankxai/awesome-agentic-webdesign-skills
```

Install the zero-dependency Next.js 16 bridge & flagship block directly via shadcn:

```bash
npx shadcn@latest add https://www.frankx.ai/r/agent-bridge.json
npx shadcn@latest add https://www.frankx.ai/r/agent-ready-flagship.json
```

## Skills

| Skill | What it builds | Verify |
|---|---|---|
| **[`agentic-web-readiness`](skills/agentic-web-readiness/SKILL.md)** | `/.well-known/api-catalog` (RFC 9727), `/.well-known/mcp.json` (SEP-2127), `/llms.txt` & `Vary: Accept` Markdown twins | [Checklist](skills/agentic-web-readiness/references/checklist.md) |
| **[`cinematic-refero-webdesign`](skills/cinematic-refero-webdesign/SKILL.md)** | Reference-locked UI taste, WCAG AA contrast, static-first RSC hierarchy & reduced-motion parity | [Checklist](skills/cinematic-refero-webdesign/references/checklist.md) |
| **[`nextjs-shadcn-registry-architect`](skills/nextjs-shadcn-registry-architect/SKILL.md)** | Build-time `/r/*.json` registries, Next.js 16 async params & entitlement-safe caching | [Checklist](skills/nextjs-shadcn-registry-architect/references/checklist.md) |
| **[`vercel-ui-sdk-agent-bridge`](skills/vercel-ui-sdk-agent-bridge/SKILL.md)** | Headless `createAgent` state with `deepFreeze(structuredClone(...))` & `allow()` gates | [Checklist](skills/vercel-ui-sdk-agent-bridge/references/checklist.md) |
| **[`webmcp-browser-tools`](skills/webmcp-browser-tools/SKILL.md)** | W3C WebMCP (`document.modelContext ?? navigator.modelContext`) + `AbortSignal` cleanup & human confirmation | [Checklist](skills/webmcp-browser-tools/references/checklist.md) |

## Specialist Roster

<div align="center">
<table>
  <tr>
    <td align="center" width="25%">
      <img src="assets/characters/lattice-interoperability-architect.webp" width="76" alt="Lattice" /><br />
      <strong>Lattice</strong><br />
      <sub>Discovery &amp; Protocols</sub>
    </td>
    <td align="center" width="25%">
      <img src="assets/characters/pixel-web-experience-architect.webp" width="76" alt="Pixel" /><br />
      <strong>Pixel</strong><br />
      <sub>Visual Craft &amp; Motion</sub>
    </td>
    <td align="center" width="25%">
      <img src="assets/characters/tess-system-designer.webp" width="76" alt="Tess" /><br />
      <strong>Tess</strong><br />
      <sub>Registries &amp; UI State</sub>
    </td>
    <td align="center" width="25%">
      <img src="assets/characters/aegis-trust-conductor.webp" width="76" alt="Aegis" /><br />
      <strong>Aegis</strong><br />
      <sub>Fail-Closed Boundaries</sub>
    </td>
  </tr>
</table>
</div>

## External skills worth installing

Maintained by others, checked 2026-12-29. We read the licence and skill files but did not benchmark the results.

| Project | Licence | Reach for it when | Know before installing |
| --- | --- | --- | --- |
| [modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | Apache-2.0 | The agent uses an outdated pattern where the browser now has a native feature | Installs and searches through `npx` |
| [web-quality-skills](https://github.com/addyosmani/web-quality-skills) | MIT | You need one pass over accessibility, Core Web Vitals and SEO | Lab checks do not replace field data |
| [Front-End Checklist](https://github.com/thedaviddias/Front-End-Checklist) | MIT | You want a single named rule checked, fixed and explained | About 390 rules; load a few at a time |
| [A2UI](https://github.com/a2ui-project/a2ui) | Apache-2.0 | An agent should send interface layouts that your own components render | A protocol with renderers, not a style guide |
| [OpenUI](https://github.com/thesysdev/openui) | MIT | You need generated UI to render correctly while it streams | Has a written spec and test fixtures |

## Ecosystem & References

Built for **Next.js 16**, **shadcn/ui Registry v2**, **Vercel UI SDK**, **MCP (SEP-2127)**, **W3C WebMCP**, **IETF RFC 9727**, and **Cloudflare Workers**:

- **Live Studios:** [`frankx.ai/agent-ready`](https://www.frankx.ai/agent-ready) · [`starlightintelligence.ai/agent-ready`](https://starlightintelligence.ai/agent-ready) · [`starlightintelligence.academy/academy/agentic-web`](https://starlightintelligence.academy/academy/agentic-web)
- **Rubric & Rankings:** [`rubrics/agent-readiness-2026-rubric.md`](rubrics/agent-readiness-2026-rubric.md) · [`rankings/agentic-web-readiness.md`](rankings/agentic-web-readiness.md)
- **Companion Catalog:** [`frankxai/awesome-agentic-funnel-design-skills`](https://github.com/frankxai/awesome-agentic-funnel-design-skills) · [`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)

<details>
<summary>Local validation</summary>

```bash
node scripts/validate.mjs
```

</details>

The character artwork in this README is not covered by the repository license. See the [artwork notice](assets/readme/NOTICE.md).
