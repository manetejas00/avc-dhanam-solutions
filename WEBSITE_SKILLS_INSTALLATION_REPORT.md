# AVC website skills installation report

## GitHub discovery

The review covered 13 GitHub repositories and identified 11 individual candidates. Zero skills were approved for installation, zero were installed, and zero were tested for discovery or invocation. React performance and Netlify Functions were the strongest matches for the checkout. The [registry](WEBSITE_SKILLS_REGISTRY.md) records the candidate decisions.

| Source | Decision from initial review |
| --- | --- |
| [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills) | React guidance fits React projects. Vercel operations guidance depends on actual hosting. UI guidelines reference a separately maintained rules file. Repository license is MIT. |
| [Netlify Context and Tools](https://github.com/netlify/context-and-tools) | Prefer the narrow Functions or Deploy skill for the corresponding Netlify task. Upstream publishes individually versioned files with a manifest. |
| [Marketing Skills](https://github.com/coreyhaines31/marketingskills) | Review the three SEO candidates individually. The suite includes unrelated marketing workflows and cross-references. |
| [Supabase Agent Skills](https://github.com/supabase/agent-skills) | Consider general PostgreSQL guidance if the dialect matches. Product-specific tooling depends on the actual provider. |
| [Anthropic Skills](https://github.com/anthropics/skills) | Browser testing overlaps existing runners when present and needs a Python Playwright runtime. Keep frontend design guidance for explicitly scoped design work. |
| [Superpowers](https://github.com/obra/superpowers) | The verification skill is MIT-licensed. The full bundle would impose broader development workflows. |
| [OpenAI Skills](https://github.com/openai/skills) and [OpenAI Plugins](https://github.com/openai/plugins) | The old repository is deprecated. Use the current distribution documentation for agent formats. |
| [Laravel Boost](https://github.com/laravel/boost) | Excluded. This checkout uses Express and Netlify Functions. |
| [WordPress Develop](https://github.com/WordPress/wordpress-develop) and [WordPress Agent Skills](https://github.com/WordPress/agent-skills) | Excluded. This checkout is a Vite application with React routes and Node backends. WordPress Develop is an upstream core mirror. |
| [Playwright](https://github.com/microsoft/playwright) and [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | Standalone test and measurement tools. Prefer any existing project runners before introducing new tooling. |

## Verification evidence

| Check | Result |
| --- | --- |
| Project discovery directory | `.agents/skills/` was created and listed successfully. It contains no installed skills. |
| Source acquisition | Git clones of Vercel, Netlify, Marketing Skills, Supabase and Superpowers failed because the workspace could not resolve `github.com`. The raw GitHub endpoint, Netlify's published skill manifest, and the npm registry also failed DNS resolution. |
| Upstream verification | The public pages established publisher, stated purpose and some license and packaging details. Immutable revisions, complete bundled files and candidate issue reviews remain incomplete. No upstream installer was run. |
| Build | `npm run build` exited 1 because `tsc` was unavailable. |
| Default tests | `npm test` exited 1. Both scroll-lock cases passed and the financial API test file could not load `better-sqlite3`. |
| Audit adapter rerun | The checked-in SQLite adapter got past `better-sqlite3`. The finance suite then stopped on missing `dotenv`. Both scroll-lock cases passed again. |
| Full JavaScript suite | `npm run test:all` exited 1 with 2 passes and 10 failures. The failures were dependency loading or test-server startup errors caused by unavailable packages including `express`, `typescript`, `better-sqlite3` and `fast-xml-parser`. |
| API suite | `npm run test:apis` exited 1 because `tsx` was unavailable. |
| Runtime | The shell used Node 22.23.4. The project and Netlify configuration specify Node 20. |
| Working tree | `git status --short` showed five new Markdown files. `git diff --check` reported no tracked differences. |

Installation and agent invocation can be verified once the workspace can acquire the original skill packages. The project build and remaining tests require the locked npm dependencies and the project's Node 20 runtime.
