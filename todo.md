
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

- [x] Verify 5 recent Hong Kong labor scheme events and policy updates
- [x] Verify 3 recent outbound/cross-border market expansion and trade updates
- [x] Verify 2 recent AI technology enterprise application updates
- [x] Insert all 10 verified articles into the news database in Traditional Chinese, Simplified Chinese, and English
- [x] Verify article listing, detail page routing, breadcrumbs, copy-link, and social sharing flows
- [x] Save checkpoint for the 10 published news articles

- [x] Sort the public news feed by newest publication date first

- [x] Fix news detail date rendering so database timestamps display as localized dates instead of NaN
- [x] Add a regression test for news detail date normalization

## News Discovery and Case Studies

- [x] Add accessible category filters to the homepage News Center for labor services, outbound and cross-border, and AI technology
- [x] Add a same-category related articles section with three recommendations to NewsDetail
- [x] Create editable enterprise case-study data structures for CrossBorder and Consulting pages
- [x] Add case-study sections without fabricating customer names, testimonials, ratings, or unsupported results
- [x] Verify category filtering, related article routing, responsive layouts, and empty states
- [x] Save a checkpoint after the requested discovery and case-study UX changes

## Hero Video Replacement (15s Tech Software Promo)

- [x] Audit HeroSection component and asset storage for video integration
- [x] Draft 15-second multi-shot storyboard aligned with Neo-Singularity services
- [x] Generate or compile the 15-second tech promo video asset
- [x] Integrate video into HeroSection with autoplay, loop, muted props, fallback poster, and reduced-motion handling
- [x] Verify video performance, mobile layout, and save checkpoint

## Professional Industry Reports & PDF Downloads

- [x] Research and structure the 3 professional report topics (Labor Scheme, Outbound Trade, AI Tech)
- [x] Prepare Markdown sources and compile them into high-quality PDFs using Typst
- [x] Upload generated PDFs to persistent webdev storage
- [x] Add an Industry Reports section with downloadable PDF cards to the Insights / News area
- [x] Verify download links, mobile layout, and save final checkpoint

## Report Email Subscription System

- [x] Add newsletter subscribers table to Drizzle schema
- [x] Add subscription database helper and tRPC mutation
- [x] Add multilingual newsletter subscription form component to IndustryReportsSection
- [x] Verify subscription form validation, duplicate handling, responsive UI, and save checkpoint

- [x] Test newsletter subscription validation and duplicate handling via database execution and Vitest
- [x] Save checkpoint for the complete newsletter subscription feature

## FindGetFast (搵得迅勞務) Re-Branding

- [x] Rebrand HKLabor.tsx as 搵得迅勞務 (FindGetFast Labor Services) with dedicated sub-brand identity
- [x] Integrate labor-specific news feed into the brand page
- [x] Embed the Labor Whitepaper download card directly into the brand page
- [x] Add compliant anonymized practice case studies and client success frameworks
- [x] Update Header navigation and LanguageContext across all languages
- [x] Verify responsive layout, test coverage, and save checkpoint
- [x] Sync Header navigation and mobile menu labels with LanguageContext for FindGetFast (搵得迅勞務)

## FindGetFast Hero Image

- [x] Generate a professional Hong Kong labor-services hero image aligned with Neo-Singularity VI
- [x] Integrate the generated image into the FindGetFast labor-services hero section
- [x] Verify desktop and mobile hero rendering

## 10 Recent News & 5 Industry Whitepapers

- [x] Verify 10 recent news items from the past 3 months with authority sources and notes
- [x] Insert verified news articles into database in Traditional Chinese, Simplified Chinese, and English
- [x] Research and structure 5 professional industry whitepapers with cited sources
- [x] Compile 5 whitepapers into PDFs and upload to storage
- [x] Add all 5 whitepapers to IndustryReportsSection download area
- [x] Verify frontend rendering, download links, and save checkpoint

## Whitepaper Email Gate for Download

- [x] Hide raw report storage URLs from frontend code and resolve them via server-side manifest
- [x] Run and document browser verification for email gate unlock and proxied PDF downloads

- [x] Run browser-based verification of email gate and secure download proxy

## Whitepaper Unlock Success Animation

- [x] Design success animation keyframes and thank-you message card for report unlocking
- [x] Implement refined unlock success animation in IndustryReportsSection
- [x] Capture browser verification screenshot for the whitepaper success unlock card
- [x] Save checkpoint after confirming success animation and download proxy integration

- [x] Trigger unlock state and capture verification screenshot of the success message card
- [x] Save final checkpoint after complete unlock success animation verification

## Git GitHub Push

- [ ] Check git status and existing remotes
- [ ] Commit all latest changes with clear description
- [ ] Push to GitHub repository
