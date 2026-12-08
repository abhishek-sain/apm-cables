# APM Cables Premium 3D Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the APM Cables static site (index/about/products/contact + 5 product detail pages) with a premium industrial design system, a Three.js 3D hero + exploded-cable visualization, GSAP scroll storytelling, SEO/structured-data, accessibility, and performance budgets — preserving the existing logo, brand red, and company name — then push once to `main`.

**Architecture:** Stays a dependency-free static site (no bundler) to match the existing GitHub Pages deploy (plain `main` branch, no Actions workflow). Three.js, GSAP and ScrollTrigger load from CDN as ES modules/scripts via an `<script type="importmap">`. Shared design tokens and components live in `assets/css/style.css`; shared nav/footer behavior in `assets/js/main.js`; all 3D code isolated in `assets/js/three-hero.js` so it can be lazy-loaded and skipped under `prefers-reduced-motion` or on low-end devices.

**Tech Stack:** HTML5, Tailwind (CDN, existing), vanilla CSS/JS, Three.js (CDN ESM), GSAP + ScrollTrigger (CDN), no build step.

**Spec:** User's pasted master prompt (this conversation) + repo audit findings (this conversation). No separate design doc file was written; the brainstorming conversation in this session is the spec of record.

## Global Constraints

- Do not alter the logo, company name, or brand red (`#dc2626`/`#b91c1c`).
- Do not invent product specs, certifications, testimonials, or factory photos; web search found no external verified source, so use only content already present in the existing HTML, with a visually distinct "Content needed" placeholder block for anything missing (certs, testimonials, factory photos).
- No bundler/build step; GitHub Pages must keep serving `main` directly.
- Keep base path root-relative, compatible with `/apm-cables/` project path.
- Respect `prefers-reduced-motion`; provide a static (non-WebGL) fallback for the hero.
- Target Lighthouse "good" thresholds: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- WCAG 2.2 AA: semantic HTML, keyboard nav, visible focus states, alt text.
- Contact form must not fake a successful submission if no backend/endpoint is configured — show a clear "not yet connected" state instead.
- Single push to `main` at the end of all tasks (per user instruction), not incrementally.

## Review Focus

- Mobile nav toggle must be keyboard-operable and close on Escape/outside click — easy to ship mouse-only.
- 3D hero must not block page interactivity/LCP — must lazy-init after first paint and degrade to a static image on `prefers-reduced-motion` or WebGL-unavailable.
- Internal links between the new pages (nav, footer, "related products") must all resolve — no leftover `comming-soon.html`/anchor-only references now that real pages exist.
- Product detail pages must render correctly with zero real spec data available — placeholders must be visually distinct, not silently blank or fabricated.
- 404.html and root-relative asset paths must work under the `/apm-cables/` GitHub Pages project path, not just when opened from `file://`.

---

## File Structure

- `index.html` — homepage (modified)
- `about.html` — real About Us (modified from current mislabeled product content)
- `products.html` — product category overview/filter (modified)
- `products/pvc-wires.html`, `products/project-wires.html`, `products/multicore-cables.html`, `products/special-cables.html`, `products/shielded-cables.html` — new detail pages
- `contact.html` — new, replaces `comming-soon.html`'s role (comming-soon.html removed, links updated)
- `404.html` — new
- `assets/css/style.css` — new: design tokens, shared component styles
- `assets/js/main.js` — new: nav, scroll reveal, back-to-top, WhatsApp float, accordions
- `assets/js/three-hero.js` — new: 3D hero + exploded cable + ScrollTrigger sequence
- `robots.txt`, `sitemap.xml` — new

## Task 1: Design tokens & shared shell

**Files:**
- Create: `assets/css/style.css`
- Modify: `index.html`, `about.html`, `products.html`, `contact.html` (head links, header/footer markup)

**Interfaces:**
- Produces: CSS custom properties `--apm-red`, `--apm-red-dark`, `--apm-ink`, `--apm-surface`, spacing scale `--space-1..8`; `.site-header`, `.site-footer`, `.mobile-nav` classes consumed by all pages.

- [ ] Step 1: Extract brand red (`#dc2626`/`#b91c1c`) and current font stack from `index.html`'s existing `<style>` block into CSS variables in `assets/css/style.css`.
- [ ] Step 2: Build shared header (logo, nav, mobile hamburger) and footer markup as a single HTML snippet, applied identically across all four existing pages.
- [ ] Step 3: Open each modified page in a browser (Playwright) at 375px and 1440px; confirm header/footer render identically and no horizontal overflow.
- [ ] Step 4: Commit locally (no push yet): `git add -A && git commit -m "Add shared design tokens and site shell"`.

## Task 2: Shared interactions (`main.js`)

**Files:**
- Create: `assets/js/main.js`
- Modify: `index.html`, `about.html`, `products.html`, `contact.html`, product detail pages (script include)

**Interfaces:**
- Consumes: `.mobile-nav-toggle`, `.mobile-nav` classes from Task 1.
- Produces: `window.APM.initNav()`, `window.APM.initReveal()`, `window.APM.initBackToTop()` — called by every page's inline bootstrap script.

- [ ] Step 1: Implement mobile nav open/close with Escape-key and outside-click handling, `aria-expanded` toggling.
- [ ] Step 2: Implement scroll-reveal (IntersectionObserver) and back-to-top button.
- [ ] Step 3: Implement floating WhatsApp contact action (fixed-position link to `https://wa.me/<number>`; use existing phone number from current footer content, or a placeholder marked "Number needed" if none exists in current HTML).
- [ ] Step 4: Manually verify in Playwright: tab to nav toggle, press Enter, confirm menu opens; press Escape, confirm it closes.
- [ ] Step 5: Commit: `git add -A && git commit -m "Add shared nav/reveal/back-to-top interactions"`.

## Task 3: Homepage rebuild (`index.html`)

**Files:**
- Modify: `index.html`
- Create: `assets/js/three-hero.js`

**Interfaces:**
- Consumes: `main.js` exports (Task 2), CSS tokens (Task 1).
- Produces: `#hero-canvas` mount point and `data-reduced-motion-fallback` image attribute consumed by `three-hero.js`.

- [ ] Step 1: Rebuild hero section markup: headline, "Explore Products" primary CTA, "Request a Quote" secondary CTA, `<canvas id="hero-canvas">` plus a static fallback `<img>` shown when `prefers-reduced-motion: reduce` or WebGL is unavailable.
- [ ] Step 2: Implement `assets/js/three-hero.js` as an ES module: Three.js scene with a layered cylinder "cable" (copper core + insulation + sheath materials), soft studio lighting, OrbitControls limited to small drag rotation, loaded via `<script type="module" src="assets/js/three-hero.js" defer>` and an importmap pinning Three.js to a specific CDN version.
- [ ] Step 3: Implement the exploded-view animation: on scroll into a `#cable-construction` section, GSAP ScrollTrigger animates the layers apart along the Y-axis and back together; pause the render loop when the canvas is off-screen (IntersectionObserver-gated `requestAnimationFrame`).
- [ ] Step 4: Rebuild remaining homepage sections using only content already present in the current `index.html`/`about.html`/`products.html` (stats, product categories, manufacturing/quality, Why Choose APM, certifications, applications, quotation CTA, contact, footer); mark any section with no existing source content as a placeholder block with a visible "Content needed" label.
- [ ] Step 5: Run Lighthouse (mobile + desktop) against the local file; confirm LCP/CLS are not regressed by the 3D canvas (canvas must not be the LCP element — the headline text should be).
- [ ] Step 6: Commit: `git add -A && git commit -m "Rebuild homepage with 3D hero and exploded cable view"`.

## Task 4: About page rewrite

**Files:**
- Modify: `about.html`

**Interfaces:**
- Consumes: Task 1/2 shell and scripts.

- [ ] Step 1: Replace the current mislabeled product-category content with real About content built only from company facts already present in the repo (CIN, email, any history/mission text found in `comming-soon.html`/footer); mark missing sections (history timeline, factory photos, values) as placeholders.
- [ ] Step 2: Verify no product-category content is lost — confirm it has been moved into `products.html` / the new product detail pages (Task 5), not deleted.
- [ ] Step 3: Commit: `git add -A && git commit -m "Rewrite About page with real company content"`.

## Task 5: Products overview + 5 detail pages

**Files:**
- Modify: `products.html`
- Create: `products/pvc-wires.html`, `products/project-wires.html`, `products/multicore-cables.html`, `products/special-cables.html`, `products/shielded-cables.html`

**Interfaces:**
- Consumes: product content currently in `products.html`/`about.html` (PVC, Project Wires, Multicore, Special, Shielded sections identified during audit).
- Produces: `related-products` link pattern consumed by all 5 detail pages (links to the other 4).

- [ ] Step 1: Turn `products.html` into a category overview with filter/cards linking to each of the 5 new detail pages.
- [ ] Step 2: For each of the 5 products, build a detail page from the existing category content already written in the repo (name, description, variants, applications, features found in current `about.html`/`products.html`); mark "Verified technical specifications" and "Certifications" as placeholders where the existing copy doesn't give exact figures — do not invent numbers.
- [ ] Step 3: Add an inquiry CTA linking to `contact.html` with the product name pre-filled via a query param, consumed by Task 6's contact form.
- [ ] Step 4: Check every internal link between `products.html` and the 5 detail pages resolves (Playwright: click through all).
- [ ] Step 5: Commit: `git add -A && git commit -m "Add product overview and 5 product detail pages"`.

## Task 6: Contact page + remove comming-soon.html

**Files:**
- Create: `contact.html`
- Modify: `index.html`, `about.html`, `products.html`, product detail pages (nav/footer links)
- Delete: `comming-soon.html`

**Interfaces:**
- Consumes: `?product=` query param from Task 5.
- Produces: none (leaf page).

- [ ] Step 1: Build `contact.html`: form (name/email/phone/message/product-select, pre-filled from `?product=`), phone/email/WhatsApp links, business address/hours from existing footer content.
- [ ] Step 2: Since no form backend exists in the repo, render the form as functional client-side validation only, with a clearly visible notice ("This form is not yet connected to an email service — please call/WhatsApp/email directly") instead of faking a success message.
- [ ] Step 3: Replace every `comming-soon.html` link across all pages with `contact.html`; delete `comming-soon.html`.
- [ ] Step 4: Commit: `git add -A && git commit -m "Add contact page, remove comming-soon placeholder"`.

## Task 7: SEO, structured data, 404

**Files:**
- Modify: all `.html` pages (head metadata)
- Create: `robots.txt`, `sitemap.xml`, `404.html`

**Interfaces:**
- Consumes: final URL list from Tasks 3–6.

- [ ] Step 1: Add unique title/meta description/canonical/Open Graph tags per page.
- [ ] Step 2: Add JSON-LD: `Organization` + `WebSite` on `index.html`; `BreadcrumbList` on all inner pages; `Product` only on the 5 detail pages, using only the already-sourced copy (no fabricated ratings/offers).
- [ ] Step 3: Create `robots.txt` and `sitemap.xml` listing all final pages at the `/apm-cables/` base path.
- [ ] Step 4: Create `404.html` matching the site shell.
- [ ] Step 5: Validate JSON-LD with a structured-data checker (manual JSON parse / schema shape check).
- [ ] Step 6: Commit: `git add -A && git commit -m "Add SEO metadata, structured data, sitemap, 404 page"`.

## Task 8: Accessibility, responsive, and cross-page QA pass

**Files:**
- Modify: any file with issues found below

**Interfaces:**
- Consumes: the complete site from Tasks 1–7.

- [ ] Step 1: Playwright pass at 320/375/390/430/768/1024/1440/1920px on every page: confirm no horizontal overflow, no clipped text, mobile nav works.
- [ ] Step 2: Keyboard-only pass: tab through nav, forms, accordions on every page; confirm visible focus states and no keyboard traps.
- [ ] Step 3: Check color contrast of text on brand-red backgrounds meets WCAG AA; adjust shades if not.
- [ ] Step 4: Capture Playwright screenshots: homepage desktop/mobile, about, products, one product detail page, contact.
- [ ] Step 5: Run Lighthouse on `index.html` and one product detail page (mobile + desktop); record scores.
- [ ] Step 6: Check browser console for errors across all pages; fix any found.
- [ ] Step 7: Commit any fixes: `git add -A && git commit -m "Accessibility and responsive QA fixes"`.

## Task 9: Final push to GitHub Pages

**Files:** none (git operation only)

- [ ] Step 1: Review full diff: `git diff main --stat` against the original clone point.
- [ ] Step 2: Confirm all internal links are root-relative-compatible with the `/apm-cables/` GitHub Pages path (not `file://`-only paths).
- [ ] Step 3: `git push origin main`.
- [ ] Step 4: Fetch `https://abhishek-sain.github.io/apm-cables/` after Pages rebuilds and confirm the new homepage renders with no console errors.
- [ ] Step 5: Report final delivery summary per the master prompt's Section 18 (audit findings, pages created, 3D features, SEO, performance, accessibility, remaining placeholders needing real company data).
