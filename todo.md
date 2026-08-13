
# UX Optimization Tasks

- [x] Audit global navigation and clarify service-page hierarchy without changing the approved VI system
- [x] Improve primary and secondary CTA paths across Home, service pages, Contact, and News
- [x] Improve News detail reading flow with breadcrumbs, share actions, loading, empty, and error states
- [x] Improve responsive navigation and page layouts at desktop, tablet, and mobile widths
- [x] Improve keyboard focus, semantic labels, reduced-motion handling, and touch targets
- [x] Verify UX changes with TypeScript checks, Vitest coverage, responsive screenshots, and browser interaction checks
- [x] Save a new checkpoint after the taste-skill UX optimization is complete

> UX optimization design read: this is an existing enterprise B2B site redesign for procurement and business decision-makers, with a restrained Swiss Modernism 2.0 language, high trust, low visual noise, and the existing Neo-Singularity VI system as a hard constraint. Dials: DESIGN_VARIANCE 5 / MOTION_INTENSITY 3 / VISUAL_DENSITY 5. Design system: existing Tailwind v4 and shadcn/ui conventions.

- [x] Remove accidental em-dashes from new UX-facing copy where applicable
- [x] Ensure hero headlines remain within two lines on standard desktop viewports
- [x] Avoid duplicate CTA intent within the same viewport
- [x] Keep the accent color limited to the approved Neo-Singularity teal
- [x] Avoid fake statistics, testimonials, or unsupported social proof during UX edits


## UX Verification Follow-up

- [x] Run and document interaction checks for service-page CTA flows and article fallback navigation; mobile menu and populated-article sharing remain code-reviewed because preview data is empty
- [x] Increase compact interactive controls to reliable touch-target sizes across updated UX surfaces, especially article share controls
- [x] Add code-verifiable hero headline wrapping safeguards for desktop layouts
- [x] Save a new checkpoint after the UX pass is fully verified

## 10 News Articles Publication (Labor, Outbound, AI Tech)

- [ ] Verify 5 recent Hong Kong labor scheme events and policy updates
- [ ] Verify 3 recent outbound/cross-border market expansion and trade updates
- [ ] Verify 2 recent AI technology enterprise application updates
- [ ] Insert all 10 verified articles into the news database in Traditional Chinese, Simplified Chinese, and English
- [ ] Verify article listing, detail page routing, breadcrumbs, copy-link, and social sharing flows
- [ ] Save checkpoint for the 10 published news articles

- [ ] Sort the public news feed by newest publication date first

- [ ] Fix news detail date rendering so database timestamps display as localized dates instead of NaN
- [ ] Add a regression test for news detail date normalization
