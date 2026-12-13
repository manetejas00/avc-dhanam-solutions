# AVC website skills usage guide

Read the project and directory instructions first. Use the [registry](WEBSITE_SKILLS_REGISTRY.md) to match the task to an installed skill. Open that skill's complete definition and the references relevant to the change. When a candidate is unavailable, use the project's existing tooling and the corresponding first-party documentation.

| Task | Start with | Validate |
| --- | --- | --- |
| Components, responsive UI, animation or admin tables | Existing components and styles, followed by React and interface review guidance where applicable | Keyboard and narrow-screen flows, reduced motion where applicable, and the supported build |
| API, authentication, roles, upload or admin CRUD | Existing server and function entry points, validation and permission rules | Local success and rejection cases, data integrity and regression tests |
| Database migrations, indexing or query performance | Current schema and migration history, then the matching database guidance | Reversible local changes and relevant query plans without production data |
| Performance and media | Current image and video delivery conventions, browser tooling and framework guidance | Asset sizes, loading behavior and representative route measurements |
| SEO, AEO, GEO and local visibility | Current metadata, sitemap, robots rules, canonical policy and structured data | Rendered source, internal links and public business information used by the site |
| Accessibility | Existing UI patterns and WCAG guidance | Keyboard traversal, focus, accessible names, contrast and form errors |
| Browser and regression testing | Existing test scripts before adding any new runner | Relevant user flows using local or authorized preview data |
| Deployment and maintenance | Checked-in hosting config and deployment documentation, followed by host-specific guidance | Build logs, preview behavior, health signals and rollback procedure |
| Architecture and documentation | Existing boundaries, routes, types and deployment docs | Changed paths, public interfaces and instructions exercised by a clean checkout |

Inspect third-party skill scripts before running them. Use local test data for defensive checks. Follow the repo's release procedure and authorization for any production changes. Record actual command outcomes before reporting completion.
