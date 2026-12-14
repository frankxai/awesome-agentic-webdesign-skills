<div align="center">

<a href="https://www.frankx.ai/agent-ready">
  <img src="assets/banner.svg" alt="Awesome Agentic Webdesign Skills banner" width="100%" />
</a>

<br /><br />

[![License: MIT](https://img.shields.io/badge/License-MIT-09111a?style=for-the-badge&logo=open-source-initiative&logoColor=white)](LICENSE)
[![Built on SIP](https://img.shields.io/badge/Protocol-Built_on_SIP-0057ff?style=for-the-badge&logo=sparkles&logoColor=white)](https://github.com/frankxai/claude-skills-library)
[![Skills](https://img.shields.io/badge/Skills-5_Evaluated-10b981?style=for-the-badge&logo=checkmarx&logoColor=white)](#included-skills)
[![Next.js 16](https://img.shields.io/badge/Next.js-16_App_Router-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![shadcn/ui](https://img.shields.io/badge/shadcn-Registry_v2-18181b?style=for-the-badge&logo=shadcnui&logoColor=white)](https://ui.shadcn.com/docs/registry)

<p>
  <a href="https://www.frankx.ai/agent-ready"><img src="https://img.shields.io/badge/Live_Studio-frankx.ai%2Fagent--ready-0057ff?style=flat-square&logo=vercel&logoColor=white" alt="FrankX Agent-Ready Studio" /></a>
  <a href="https://starlightintelligence.ai/agent-ready"><img src="https://img.shields.io/badge/Live_Workbench-starlightintelligence.ai%2Fagent--ready-0f172a?style=flat-square&logo=cloudflare&logoColor=white" alt="Starlight Agent-Ready Workbench" /></a>
  <a href="https://docs.starlightintelligence.ai/agentic-web-standard"><img src="https://img.shields.io/badge/Docs-Agentic_Web_Standard-0ea5e9?style=flat-square&logo=readthedocs&logoColor=white" alt="Agentic Web Standard Docs" /></a>
  <a href="https://starlightintelligence.academy/academy/agentic-web"><img src="https://img.shields.io/badge/Field_Lab-Starlight_Academy-6366f1?style=flat-square&logo=academia&logoColor=white" alt="Starlight Academy Field Lab" /></a>
</p>

<p>
  <a href="#30-second-quickstart">Quickstart</a> ·
  <a href="#included-skills">Included Skills</a> ·
  <a href="#built-with--aligned-standards">Standards & Ecosystem</a> ·
  <a href="#6-pillar-architecture">Architecture</a> ·
  <a href="#companion-repositories">Companion Repos</a>
</p>

</div>

---

Most websites still greet coding agents and browser assistants with hydrated layout chrome, fragile CSS selectors, and unpartitioned caches. **Awesome Agentic Webdesign Skills** packages evaluated, machine-installable `SKILL.md` workflows and verification checklists to make web apps **reference-locked, machine-discoverable, and fail-closed agent-operable**—while keeping checkout, credentials, and publishing human-gated.

## 30-Second Quickstart

Install directly into **Claude Code, Codex, Gemini CLI, Antigravity, Cursor, or OpenCode**:

```bash
# Install all 5 webdesign & Agentic Web skills from this repository
npx skills add frankxai/awesome-agentic-webdesign-skills

# Or install individual skills from the upstream canonical catalog
npx skills add frankxai/claude-skills-library --skill agentic-web-readiness
```

Install the companion zero-dependency **Next.js 16 + shadcn Registry v2** templates into your project:

```bash
npx shadcn@latest add https://www.frankx.ai/r/agent-bridge.json
npx shadcn@latest add https://www.frankx.ai/r/agent-ready-flagship.json
```

---

## Built With & Aligned Standards

This catalog builds on open web protocols, modern React tooling, and reference implementations across the Starlight & FrankX production stack:

<div align="center">

| Protocol / Runtime | Role in the 6-Pillar Stack | Specification / Reference |
|---|---|---|
| ![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white) | Server-first RSC hierarchy, async params, route handlers | [nextjs.org](https://nextjs.org) |
| ![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-18181b?style=flat-square&logo=shadcnui&logoColor=white) | Build-time `/r/*.json` manifests with zero npm dependencies | [ui.shadcn.com/docs/registry](https://ui.shadcn.com/docs/registry) |
| ![Vercel](https://img.shields.io/badge/Vercel_UI_SDK-000000?style=flat-square&logo=vercel&logoColor=white) | Deterministic `createAgent` state, `snapshot()`, and `act()` bridge | [frankx.ai/agent-ready](https://www.frankx.ai/agent-ready) |
| ![MCP](https://img.shields.io/badge/MCP_SEP--2127-2563eb?style=flat-square&logo=anthropic&logoColor=white) | Streamable HTTP `/api/mcp` & `/.well-known/mcp.json` server cards | [modelcontextprotocol.io](https://modelcontextprotocol.io) |
| ![W3C WebMCP](https://img.shields.io/badge/W3C_WebMCP-0284c7?style=flat-square&logo=w3c&logoColor=white) | `document.modelContext ?? navigator.modelContext` + `AbortSignal` cleanup | [webmachinelearning.github.io/webmcp](https://webmachinelearning.github.io/webmcp/) |
| ![RFC 9727](https://img.shields.io/badge/IETF_RFC_9727-0f766e?style=flat-square&logo=ietf&logoColor=white) | `/.well-known/api-catalog` (`application/linkset+json`) + `Link` headers | [rfc-editor.org/rfc/rfc9727](https://www.rfc-editor.org/rfc/rfc9727) |
| ![Cloudflare](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white) | Edge `site-qa` 6-pillar readiness scoring & SSRF-safe probing | [workers.cloudflare.com](https://workers.cloudflare.com) |
| ![Starlight](https://img.shields.io/badge/Starlight_Intelligence-4f46e5?style=flat-square&logo=astro&logoColor=white) | Reference workbench, docs platform, and Academy field labs | [starlightintelligence.ai](https://starlightintelligence.ai/agent-ready) |

</div>

---

## Included Skills

Every skill ships with a `SKILL.md` workflow, a deterministic [`references/checklist.md`](rubrics/agent-readiness-2026-rubric.md), and three evaluation suites (`evals/cases.yaml`, `should-trigger`, `should-not-trigger`).

| Skill | Core Capability | Verification & Evals |
|---|---|---|
| **[`agentic-web-readiness`](skills/agentic-web-readiness/SKILL.md)** | Six-pillar HTTP discovery (`llms.txt`, `Vary: Accept` Markdown negotiation, RFC 9727 `api-catalog`, A2A `agent-card.json`, MCP `mcp.json`, JSON-LD `@graph`) | [Checklist](skills/agentic-web-readiness/references/checklist.md) · [Evals](skills/agentic-web-readiness/evals/cases.yaml) |
| **[`cinematic-refero-webdesign`](skills/cinematic-refero-webdesign/SKILL.md)** | Reference-locked UI architecture, WCAG AA token staircases, static-first RSC hierarchy, reduced-motion parity | [Checklist](skills/cinematic-refero-webdesign/references/checklist.md) · [Evals](skills/cinematic-refero-webdesign/evals/cases.yaml) |
| **[`nextjs-shadcn-registry-architect`](skills/nextjs-shadcn-registry-architect/SKILL.md)** | Build-time compiled shadcn `/r/*.json` registries, Next.js 16 async params, entitlement-safe caching & path-traversal guards | [Checklist](skills/nextjs-shadcn-registry-architect/references/checklist.md) · [Evals](skills/nextjs-shadcn-registry-architect/evals/cases.yaml) |
| **[`vercel-ui-sdk-agent-bridge`](skills/vercel-ui-sdk-agent-bridge/SKILL.md)** | Headless UI state reducers with `deepFreeze(structuredClone(...))` snapshots and `allow()` human approval gates | [Checklist](skills/vercel-ui-sdk-agent-bridge/references/checklist.md) · [Evals](skills/vercel-ui-sdk-agent-bridge/evals/cases.yaml) |
| **[`webmcp-browser-tools`](skills/webmcp-browser-tools/SKILL.md)** | W3C WebMCP (`document.modelContext ?? navigator.modelContext`) tools with Zod `.strict()`, `AbortSignal` cleanup, and human confirmation gates | [Checklist](skills/webmcp-browser-tools/references/checklist.md) · [Evals](skills/webmcp-browser-tools/evals/cases.yaml) |

<details>
<summary><strong>Inspect install commands per skill & local validation</strong></summary>

```bash
# Individual installs from this repo
npx skills add frankxai/awesome-agentic-webdesign-skills --skill agentic-web-readiness
npx skills add frankxai/awesome-agentic-webdesign-skills --skill cinematic-refero-webdesign
npx skills add frankxai/awesome-agentic-webdesign-skills --skill nextjs-shadcn-registry-architect
npx skills add frankxai/awesome-agentic-webdesign-skills --skill vercel-ui-sdk-agent-bridge
npx skills add frankxai/awesome-agentic-webdesign-skills --skill webmcp-browser-tools

# Validate all 5 skills, YAML frontmatter, evals, and registry parity locally
node scripts/validate.mjs
```

</details>

---

## 6-Pillar Architecture

```mermaid
flowchart LR
  subgraph Discovery["1-3 · HTTP & Transport Discovery"]
    A["/.well-known/api-catalog\n(RFC 9727 linkset+json)"]
    B["/.well-known/mcp.json\n(SEP-2127 Server Card)"]
    C["/llms.txt & Vary: Accept\n(HTML <-> text/markdown)"]
  end

  subgraph Browser["4-5 · UI State & Registries"]
    D["W3C WebMCP\n(document.modelContext + AbortSignal)"]
    E["createAgent Bridge\n(deepFreeze snapshots + allow())"]
    F["shadcn /r/*.json\n(Zero-dependency templates)"]
  end

  subgraph Safety["6 · Fail-Closed Boundary"]
    G["Human-Gated Checkout,\nCredentials & Publishing"]
  end

  Discovery --> Browser --> Safety
```

---

## Live Production Studios & Rubrics

- **Interactive Studio & 3 Templates:** [`www.frankx.ai/agent-ready`](https://www.frankx.ai/agent-ready)
- **Starlight Hub Workbench:** [`starlightintelligence.ai/agent-ready`](https://starlightintelligence.ai/agent-ready)
- **Developer Docs Standard:** [`docs.starlightintelligence.ai/agentic-web-standard`](https://docs.starlightintelligence.ai/agentic-web-standard)
- **Academy Field Lab:** [`starlightintelligence.academy/academy/agentic-web`](https://starlightintelligence.academy/academy/agentic-web)
- **Canonical Architecture Pattern:** [`ai-architect-academy` Pattern](https://github.com/frankxai/ai-architect-academy/blob/main/01-design-patterns/agentic-web-architecture-pattern.md)
- **Scoring Rubric (0–100 + Pillar 6 Safety Lock):** [`rubrics/agent-readiness-2026-rubric.md`](rubrics/agent-readiness-2026-rubric.md)
- **Rankings & Matrix:** [`rankings/agentic-web-readiness.md`](rankings/agentic-web-readiness.md) · [`registry/registry.json`](registry/registry.json)

---

## Companion Repositories

| Repository | Focus | Install |
|---|---|---|
| **[`frankxai/awesome-agentic-funnel-design-skills`](https://github.com/frankxai/awesome-agentic-funnel-design-skills)** | AEO/GEO entity graphs, SSRF-safe diagnostics, `DemandSignal` waitlists & Polar/Whop gates | `npx skills add frankxai/awesome-agentic-funnel-design-skills` |
| **[`frankxai/claude-skills-library`](https://github.com/frankxai/claude-skills-library)** | Canonical upstream library (`131` evaluated skills across engineering, AI, and design) | `npx skills add frankxai/claude-skills-library` |
| **[`frankxai/awesome-design-agent-skills`](https://github.com/frankxai/awesome-design-agent-skills)** | Curated design, accessibility, UI craft & Agentic Web rankings | `npx skills add frankxai/awesome-design-agent-skills` |

---

<div align="center">

**Built on SIP** · Maintained by [FrankX](https://www.frankx.ai) & [Starlight Intelligence](https://starlightintelligence.ai) · Licensed under [MIT](LICENSE)

</div>
