# AVC website skills registry

The project skill directory is `.agents/skills/`. No third-party skill has been installed. The best matches for the verified stack are React performance guidance and Netlify Functions. The candidates below remain unapproved for installation until their exact source and bundled files can be inspected and fetched from the workspace.

| Priority | Candidate | Category and trigger | Framework or platform fit | Status |
| --- | --- | --- | --- | --- |
| Highly recommended | [vercel-react-best-practices](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) | Component, rendering, data-fetching and bundle reviews | React and Next.js. Apply only React rules to Vite | Candidate |
| Highly recommended | [netlify-functions](https://github.com/netlify/context-and-tools/tree/main/skills/netlify-functions) | Function routing, handlers and runtime configuration | Netlify Functions 6 is declared. Apply guidance to the checked-in `.mts` functions | Candidate, MIT |
| Useful | [netlify-deploy](https://github.com/netlify/context-and-tools/tree/main/skills/netlify-deploy) | Netlify builds, previews and release troubleshooting | Netlify configuration is checked in. Verify the target before release actions | Candidate, MIT |
| Useful | [seo-audit](https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit), [schema](https://github.com/coreyhaines31/marketingskills/tree/main/skills/schema), [ai-seo](https://github.com/coreyhaines31/marketingskills/tree/main/skills/ai-seo) | Technical SEO, JSON-LD, and answer or AI search visibility | Framework-independent | Candidates |
| Useful | [supabase-postgres-best-practices](https://github.com/supabase/agent-skills) | Postgres query, index, concurrency and connection-pooling review | PostgreSQL is confirmed. Apply generic guidance to Drizzle and Netlify Database | Candidate |
| Useful | [web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | UX, responsive interface and accessibility review | Framework-independent. Fetches a separate guideline document | Candidate |
| Optional | [webapp-testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) | Browser functional checks and UI debugging | Python Playwright and its browser runtime | Deferred. Existing browser audit and Node suites cover the starting workflow |
| Optional | [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | New interface design and visual direction | Framework-independent | Candidate for future design work |
| Optional | [verification-before-completion](https://github.com/obra/superpowers/tree/main/skills/verification-before-completion) | Evidence for build, test and completion claims | Framework-independent | Deferred, MIT. Project instructions already require the same evidence |

See the [usage guide](WEBSITE_SKILLS_USAGE_GUIDE.md) for category routing and the [installation report](WEBSITE_SKILLS_INSTALLATION_REPORT.md) for verification and exclusions.
