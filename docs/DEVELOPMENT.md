# Development and deployment

## Environment and dependencies

Use Node.js 24, as recorded in .node-version and consumed by the GitHub workflow. The package requires at least Node 22.12. Use npm ci on a fresh checkout. Use npm install when intentionally changing dependencies and commit package.json and package-lock.json together.

Runtime libraries are React, React DOM, Motion, and Lucide icons. Vite, Tailwind and its plugin, the React plugin, TypeScript/types, Prettier, tsx, and gh-pages are development tools. Prettier formats code; tsx runs TypeScript tests; neither is shipped as a new browser feature. No Gemini, Express, dotenv, or AI Studio environment configuration is needed.

Do not hand-edit node_modules/ or package-lock.json. Private credentials do not belong in frontend code, public assets, or Vite-exposed environment variables.

## Daily workflow

1. Run npm run dev and open Vite's printed URL.
2. Edit content, sections, or feature files using EDITING.md.
3. Check the relevant page at desktop and phone widths.
4. Run npm run format, then npm run check.
5. Review git diff and commit the intended changes.

The dev server binds to 0.0.0.0 for network preview. Use npm run dev -- --host 127.0.0.1 if you only want localhost access. Stop it with Ctrl+C.

.editorconfig standardizes UTF-8, two spaces, and line endings. .prettierrc.json defines formatting; .prettierignore excludes generated output and installed dependencies. An editor Prettier extension is optional because npm run format works from the terminal. npm run lint is an alias for the TypeScript check, not ESLint.

## Checks and tests

npm run check runs strict TypeScript checking, tests, the production build, and a formatting check. It does not publish anything.

- navigation.test.ts covers all canonical pages, empty/unknown hashes, and Home/About section aliases.
- pages.test.ts renders every page and compares headings, section counts, image URLs, and button labels with fixtures/page-content.json reviewed after the content consolidation.
- inquiries.test.ts verifies reset defaults and consistent name handling in copied summaries.

The page baseline intentionally flags content changes. When changing headings, images, buttons, or section counts on purpose, update the corresponding fixture entries after reviewing the expected new output. Do not replace the baseline merely to hide an unexpected failure. Add a route entry in the page test when adding a page.

These tests do not run a browser or verify visual layout, keyboard focus, clipboard permissions, or delivery. Manual checks after related edits:

1. Open every page from desktop and mobile menus.
2. Reload direct hash links, use back/forward, and click a link to the current page.
3. Check #why-seawise and #core-services land on their correct sections.
4. Check entrance animations and scroll-to-top behavior.
5. Search the trading catalog with both matching and nonmatching text.
6. Open the inquiry modal, test required fields, demo receipt, copy, reset, and close; also check the flat contact form.
7. Check images and overflow at narrow screen widths.

## Build and preview

```sh
npm run check
npm run preview
```

Vite writes the deployable site into dist/. preview serves that build locally; it is not a production hosting service. clean removes only the generated dist directory relative to the project root. Never edit dist/index.html: changes disappear on the next build.

Vite base is './', preserving the existing relative asset configuration. The alias @ points to src in both vite.config.ts and tsconfig.json. Change both if you ever change the alias.

## GitHub Pages and custom domain

The existing .github/workflows/deploy.yml publishes pushes to main/master and can be started manually. It installs the lockfile with npm ci, checks types and tests, builds, and uploads dist as the Pages artifact. Node is selected through .node-version. Pushing this branch to a configured publishing branch may therefore trigger a real deployment.

npm run deploy is a separate existing gh-pages CLI route. Its predeploy script builds first, then gh-pages publishes dist to its deployment branch. Avoid mixing deployment methods without understanding the repository's Pages settings. Neither command was used during the refactor.

public/CNAME is the single maintained custom-domain file and is copied to dist/CNAME. The redundant root copy contained the same domain and was removed. DNS and GitHub Pages settings are managed outside this repository. public/.nojekyll is also preserved.

public/404.html contains the existing fallback that redirects a missing pathname's final segment to a hash route. Canonical navigation uses hash URLs directly. The fallback is not a full path router and arbitrary nested paths are not guaranteed; test direct links on the actual host. The workflow only copies index.html as a fallback when the build has no 404.html, so the checked-in public version takes precedence.

## Troubleshooting

| Symptom                                | Check                                                          |
| -------------------------------------- | -------------------------------------------------------------- |
| Edits disappear after a build          | Edit src/ or root index.html, not dist/                        |
| @/ import cannot resolve               | Both TS and Vite aliases must point to src                     |
| New page does not render               | Add PAGE_IDS entry and PageContent record entry                |
| Service absent from dropdown/footer    | Add SERVICE_NAVIGATION entry and header icon                   |
| New primary header item missing        | Edit Header.tsx; primary controls are explicitly laid out      |
| Logo missing after deployment          | Check public/img path, case, relative URL, and build output    |
| Headline/footer/browser title disagree | These are separate text sources; see the tagline instructions  |
| Form says success but no email arrives | submission.ts is still a demo adapter                          |
| Service select looks blank             | Check getServiceOptions includes the contextual initialService |
| Clipboard copy fails                   | Check HTTPS/localhost and browser permissions                  |
| Updated content fails tests            | Review and update the intentional baseline changes             |
| CSS class has no effect                | Check complete class spelling and theme token name             |
| Node engine error                      | Select Node 24 and reinstall with npm ci                       |

## Old-to-new file map

| Previous location                        | Current location                                                              |
| ---------------------------------------- | ----------------------------------------------------------------------------- |
| src/App.tsx                              | src/app/App.tsx, PageContent.tsx, useHashNavigation.ts, navigation.ts         |
| src/views/HomeView.tsx                   | src/pages/HomePage.tsx                                                        |
| src/views/AboutView.tsx                  | src/pages/AboutPage.tsx                                                       |
| Other active src/views/*View.tsx         | src/pages/*Page.tsx                                                           |
| src/views/WhySeawiseView.tsx             | Its content is part of src/pages/AboutPage.tsx                                |
| src/data/maritimeData.ts                 | src/content/ modules grouped by topic                                         |
| src/components/Header.tsx and Footer.tsx | src/components/layout/                                                        |
| InquiryForm and ConsultationModal        | src/features/inquiries/ with extracted helpers and receipt                    |
| src/types.ts                             | config/navigation.ts, types/content.ts, features/inquiries/types.ts           |
| src/index.css                            | src/styles/global.css and theme.css                                           |
| Repeated sectionAnimation objects        | src/config/animation.ts                                                       |
| Root img/ duplicate                      | public/img/                                                                   |
| Root CNAME duplicate                     | public/CNAME                                                                  |

The unused CORE_SERVICES summary array was removed; homepage summaries are maintained in HomePage.tsx. Home and About sections now live in their page files, with related content grouped in company.ts, services.ts, and site-info.ts. The consolidation retained the homepage introduction and footer. Small behavior fixes include deterministic fallback to Home for empty/unknown URLs, cancellation of stale anchor-scroll timers, and correct first/last names in receipts and copied summaries. See FEATURES.md for the remaining demo and accessibility limitations.
