# UX Verification Notes

## Scope

The UX pass follows the existing Neo-Singularity VI system and the taste-skill constraints: restrained Swiss Modernism 2.0, low visual noise, asymmetric enterprise layouts, limited teal accent usage, and motion kept purposeful.

## Verified

Desktop screenshots at 1280px confirmed the homepage hero, Cross-Border Services page, and Management Consulting page retain clear hierarchy, visible primary actions, and the approved asymmetric layout. Mobile screenshots at 390px confirmed the Header collapses to a hamburger trigger, hero content precedes the visual, service-page CTAs remain readable, and the visual blocks fit within the viewport.

The browser preview confirmed the homepage exposes semantic navigation links, service-card routes, labeled contact fields, and the empty-news state. The `/news/1` route also renders a clear article-not-found state with a return action rather than a blank screen.

TypeScript validation passed. Vitest passed 3 tests across 2 test files, including localized date formatting used by news cards and article pages.

## UX implementation notes

Header navigation is route-aware and uses `/#section` anchors when entered from subpages. The mobile menu closes on Escape and after navigation. Contact fields now have explicit labels, ids, names, and autocomplete hints. Global focus-visible outlines, input focus treatment, and reduced-motion rules are enabled. News detail now includes breadcrumb navigation, loading/error/not-found states, accessible share controls, copy-link feedback, and mobile-sized touch targets. Footer section links normalize homepage anchors when viewed from a subpage. Hero headlines have a two-line height safeguard on standard layouts.

## Remaining manual checks

A signed-in or populated database session is needed to visually verify a real news article body and share links. The current preview database returned no article for `/news/1`, so the not-found state was verified without inserting test data.

## Browser interaction check

The browser preview exposed the semantic homepage links and the service section anchor. Activating the service navigation moved the viewport to the Services section, confirming the section anchor path is reachable. The preview currently has no published news records, so article sharing can only be verified at the UI and route-state level without seeding content.

The Cross-Border Services preview confirmed the Footer now emits `/#services`, `/#insights`, and `/#contact` links from a subpage, while the service route remains `/services/hk-labor` for the labor page. This removes the previous subpage anchor dead-end.

The browser interaction check activated the Cross-Border primary CTA and resolved to the homepage `/#contact` anchor. The browser viewport landed on the Contact section, confirming that the service-page CTA no longer dead-ends on a missing local section.

The news detail route was opened in the browser with no seeded record. Its empty state displayed a clear `文章不存在` message and a `首頁` button; activating that button returned to the homepage successfully. This validates the fallback route and recovery path without inserting test data.

The mobile breakpoint was activated in the browser session, the hamburger control was visible with a 24px icon and padded button target, and activating it opened the full navigation panel with route links, language controls, and the primary CTA. The control changed its accessible label to `Close navigation menu`, confirming expanded-state semantics.

The browser then confirmed the mobile menu closes with Escape: after opening, the control returned to the `Open navigation menu` label and the expanded navigation links were removed from the viewport. This completes the mobile-menu interaction check.
