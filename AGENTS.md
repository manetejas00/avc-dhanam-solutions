# AVC website development

Read the nearest directory instructions before editing. Use [WEBSITE_SKILLS_REGISTRY.md](WEBSITE_SKILLS_REGISTRY.md) and [WEBSITE_SKILLS_USAGE_GUIDE.md](WEBSITE_SKILLS_USAGE_GUIDE.md) to identify guidance relevant to the requested work. Load the complete definition of each applicable installed skill and inspect any script before running it. Use existing project tools and first-party documentation when no relevant skill is installed.

Follow existing architecture and public interfaces. Keep UI and business logic changes within the task. Use the checked-in package scripts and configuration to identify verification commands. Run the relevant checks, review the changed files, and update documentation when workflows change. Report which checks ran and their actual outcomes.

## Multi-Agent Organization (master prompt §50–95)

This project uses the OpenCode V2 multi-agent organization defined in the master prompt (sections 50–95):
- 281 discoverable agents in `.opencode/agents/` (`website-cto` primary, 28 department leads, 252 specialists).
- Reusable workflows in `.opencode/skills/`, with 27+ project/vendor skills already installed and preserved.
- Central task register in `.opencode/workflow/`; documentation in `docs/agent-system/`.
- `website-cto` is the default agent and sole final quality authority; it activates only relevant departments per request.
- For every substantial section assign researcher (A), implementer (B), independent reviewer (C), tester (D), and department lead (E).
- Follow the independent review loop; no success claim without evidence; preserve existing user files.
- Config changes apply live; `/reload` forces a full reload. See `docs/agent-system/verification-procedures.md`.
