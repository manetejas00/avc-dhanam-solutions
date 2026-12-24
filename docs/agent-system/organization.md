# Multi-Agent Organization

Generated 2026-12-24T17:46:55Z from the master prompt (sections 50–95) and OpenCode V2 documentation.

## Three-layer hierarchy
1. **Level 1 — `website-cto`** (`mode: primary`, `default_agent`): central parent, final quality authority.
2. **Level 2 — 28 `*-director` leads** (`mode: all`): planning, delegation, review, consolidation.
3. **Level 3 — 252 specialists** (`mode: subagent`): narrow, evidence-based assignments.

## Verified OpenCode V2 capabilities
- Agent definitions: `.opencode/agents/<name>.md` with YAML frontmatter (`description`, `mode`, `permissions`, `color`, optional `name`); Markdown body is the system prompt.
- Config: `opencode.jsonc` with `$schema`, `default_agent`, `instructions`, `skills`, `permissions`, `experimental`.
- Discovery: OpenCode walks from cwd to filesystem root, merging `.opencode` directories; nested configs override ancestors.
- Nested delegation: `experimental.subagent_depth: 3` permits parent → department lead → specialist. Built-in `general` can delegate up to this limit; `explore` cannot.
- Background execution: subagents always run in background and report when idle.
- Live reload: config changes apply without restart; `/reload` forces full reload.
- Task management: `experimental.todo: true` adds `todowrite`; central register in `.opencode/workflow/tasks.json`.
- Browser access: native in-app browser tools and browse MCP; MCP servers configured under `mcp.servers`.
- Model selection: subagents inherit the parent model unless `model` is set in their frontmatter.

## Supported vs. unsupported
- **Supported:** persistent Markdown agent definitions, skill discovery, ordered permissions, nested/parallel delegation, config hot reload, worktrees, MCP.
- **Not simulated:** every agent in this directory is a real, discoverable OpenCode agent file; no fake subagent claims.
- **External dependencies:** third-party skill installation and live deployment require explicit review and authorization.

## File ownership and conflict prevention
Assign one editor per shared file before parallel implementation. Design system owns tokens/theme/base CSS; frontend owns
assigned components/pages; SEO owns metadata/sitemap/schema utilities; QA owns tests and regression snapshots;
department leads and reviewers own reports. Use isolated worktrees or branches only when needed; never discard user changes.
