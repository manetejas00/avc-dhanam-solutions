# AVC website skills audit

Audit date: 13 December 2026. The local Git checkout is `C:\Tejas\Projects\avc`, with `origin` at [manetejas00/avc](https://github.com/manetejas00/avc). Its private npm package is named `beminee`.

## Verified stack

| Area | Project evidence |
| --- | --- |
| Frontend | `src/main.tsx` and `src/App.tsx` enter the React 18.3 application with React Router 7, Vite 5.3, Tailwind CSS 3.4 and GSAP 3.15. `src/pages/` contains IPO, screener and company routes. `src/components/Admin/` contains admin login and dashboard components. The repository also has a `v2/` area. |
| Backend | `server.js` uses the Express 5.2 workspace dependency alongside routes, providers, cache and validation modules in `services/`. `netlify/functions/` includes administration, finance, IPO, news and fallback API handlers. The manifest includes Netlify Functions 6 and Netlify Identity 2. |
| Languages and runtime | JavaScript ESM and TypeScript 5.2. `.nvmrc` and `netlify.toml` select Node 20. The Windows shell resolved Node 22.23.4 during the audit. Dependency versions in this table describe manifest ranges. |
| Persistence | `drizzle.config.ts` selects PostgreSQL, `db/schema.ts` and `netlify/database/migrations/`. The tracked migration creates consultation records. The manifest declares Drizzle ORM beta 22, Netlify Database 2 and better-sqlite3 9.6. The finance test also directly imports SQLite. |
| Build and assets | npm with `package-lock.json`. `npm run build` runs TypeScript, Vite and the repository's deployment asset retention script. The checkout includes `public/` and `assets/`. |
| Hosting | Netlify configuration and functions are present. A Hostinger domain migration document is present. Confirm active production hosting from deployment records before performing release work. |
| Quality | `npm test` runs the finance and scroll-lock suites. `npm run test:all` runs the JavaScript test files serially. `npm run test:apis` adds the named API suites. `npm run lint` runs ESLint over TypeScript files. |
| Agent configuration | Codex Work Mode is the active agent. The baseline inventory had no tracked `.agents/`, `.claude/`, `.cursor/`, `.github/`, `SKILL.md`, or on-disk `AGENTS.md`. AVC project instructions were supplied in the session. |

## Evidence to retain

| Area | Inspect |
| --- | --- |
| Checkout identity and baseline | Git root, branch, status, tracked file inventory and remote identity |
| Frontend, backend and admin | Package manifests, lockfiles, runtime pins, entry points, route maps, and application directories |
| Persistence | ORM and migration directories, data configuration keys and deployment documentation |
| Build and deployment | Documented checks, package scripts, CI workflows, container configuration and hosting manifests |
| Coding-agent setup | Project instructions, existing skill names and definitions, and available integrations |
| Tests | Existing unit, integration, browser, and accessibility test configuration |

The verified stack supports candidates for React, Netlify Functions, Netlify troubleshooting and general PostgreSQL guidance. Existing Node tests and a browser audit script make a second runner lower priority. Neither Laravel nor WordPress appears in the tracked application layout. `dist/` contains tracked deployment output, so future successful builds should be followed by a Git check for generated changes.
