# Lakshay Pareek — UI/UX Portfolio (Recruiter Edition)

This is a refinement of the original React/Vite portfolio, not a visual redesign. The ivory, ink, electric cobalt, lime and coral palette, DM Sans/Manrope typography, illustrations, case study treatments, project explorer and interactive UX playground have been retained.

## Run locally

Use Node.js 22.12+ (a current Node 22 LTS version is recommended) and npm. From this directory:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. For a production check:

```bash
npm run build
npm run preview
```

Vercel: import the project directory; select Vite, build command `npm run build`, output directory `dist`. Existing SPA rewrites are retained. Do not upload `node_modules`. This archive includes the source, assets, lockfile, resume and deployment configuration, but not generated dependencies or build output. Your existing live deployment has not been modified.

## Improvements

- Removed the fourth project, its route, case-study component, project data and exclusive assets/styles. The Work page and homepage now list only three projects; the final case study returns to All Work.

- Clearer hero introduction, primary case study CTA, resume access and role availability.
- Preserved Build/Feel/Think experiment with fewer duplicate controls and distinct destinations.
- All three project thumbnails, project types and direct case-study links visible without selecting each project. Preserved preview interaction.
- Three recruiter-oriented case-study summaries with role/scope, constraints and truthful project status; sticky section jump control, expandable research/evaluation notes, full-size screenshot links and consistent next-case navigation.
- Verified existing Figma file/page IDs for CrimeNet AI and Trak Twin; added wireframe/prototype links. They are labeled as retrospective documentation rather than primary research or pre-build artifacts. Confirm sharing permissions with a logged-out browser before applying; no permissions were changed. No unverified design file links inserted for VIDHINAAD.
- ProjectHub playground validates required details before forward navigation, tracks validated steps, preserves entries and provides an empty-form mode. Search describes its real function. Sidebar is identified as illustrative. Feedback no longer claims success before validation.
- Improved text sizes, contrast of selected grey text, touch target sizes, skip link, mobile menu dialog semantics/background inertness, route focus, reduced-motion behavior, accordion state, and screenshot scroll behavior. These are targeted fixes, not a WCAG certification.
- Corrected production contact illustration import, added copy-email and resume controls, 404 page, favicon, metadata and route titles.
- Retained optimised WebP assets for the three remaining case studies and shared illustrations. Compression may cause minor visual differences.
- Split project data, shared helpers and lazy-loaded case-study route code into modules. Added no new npm dependencies.
- Replaced bundled resume with the latest available `Lakshay_Pareek_UI_UX_Designer_Resume(5).pdf`, retaining its one-page format and links, editing only the two CrimeNet impact statements to avoid unsupported outcome claims. Review the resume and verify all remaining claims before sending.

## Before sharing with recruiters

1. Run `npm ci`, `npm run build`, and deploy to a Vercel preview. Verify all eight routes (home, work, three cases, about, contact, invalid route). Check external links and the PDF download.
2. Open both linked Figma design files from an incognito browser; if necessary enable view-only access for the relevant files or create a shareable prototype URL. Do not publish confidential client information. Replace links in `src/project-data.js` if needed.
3. Check 320, 375, 390, 768, 1024 and 1440 px widths. Ensure typography, menu, cards, forms, sticky jump menu and screenshot links are usable. Run Lighthouse/axe, keyboard-only navigation, and a screen-reader pass.
4. Check the playground: start empty, try Continue and Review without a name, enter a name, advance, try Review without an owner, enter an owner, complete the demo, toggle Flow/Feedback and reset. Confirm no data is sent or stored.
5. Add genuine primary research, client-approved feedback, team size, exact dates and original early iterations only where supported. The case-study evaluation tasks are proposed, not completed. Collect real usability observations and report the sample, results and limitations. Add device screenshots if captured from real deployments.

## Validation status

- JSX/JS transpilation syntax checks: passed. CSS parse and imported asset path checks: passed. Resume edited, re-rendered and inspected. Archive integrity checked.
- The package registry was not reachable from the editing environment (`EAI_AGAIN`), so a production Vite build could not be executed. The local browser navigation was blocked by the environment. An offline test harness could bundle the JS using the provided dependency sources, but interactive browser, viewport and Lighthouse tests remain pending. No claim is made that the site is fully tested, WCAG compliant or guaranteed to increase hiring success.
