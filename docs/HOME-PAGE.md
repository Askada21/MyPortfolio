# Scrolling portfolio

The portfolio is one continuous page. The hero keeps its white/purple palette, extended glows, unframed artwork and social links. Beneath it are location/degree facts and About, Tech Stack, Projects, Experience, Certifications and Contact sections.

The hero and profile strip share the initial desktop viewport. The complete strip was verified visible at 1280 × 720 and 1440 × 900. On phones the composition stacks and scrolls naturally.

## Section structure and backgrounds

Existing section titles and personal copy are retained. The December reference guides the layout: prose beside the About title, labelled rows for Tech Stack, metadata/detail rows and topic filters for Projects, a dated timeline with bullet descriptions for Experience, two-column Certification entries, and a prominent email link plus social text links in Contact. The certification entry remains clearly labelled example copy.

All scrolling sections use the existing dark-purple base. About, Projects and Certifications add pink/peach/purple CSS glows in varied fixed positions; other sections remain plain purple. Static variations avoid distracting movement and keep the result consistent on refresh. The home artwork stays unframed.

Project topic filters use the available project data (All, Web, Hackathon), expose their selected state to assistive technology and announce the result count. Add or edit project topics in the portfolio data and filter labels in `PortfolioSections.tsx` when adding projects.

## Editing content

- `src/data/portfolio.ts`: editable example biography, skill groups, project descriptions/links and experience entries, based on the content preserved in `docs/archive/portfolio-content.md`.
- `src/components/ProfileFacts.tsx`: the home-screen location/degree strip.
- `src/components/PortfolioSections.tsx`: shared section layouts, project filters, Certifications example and Contact copy. Certifications is explicitly an example to replace with a completed course; no credential is claimed.
- `src/data/navigation.ts`: the section labels, IDs and header order.
- `src/components/SocialLinks.tsx`: GitHub, LinkedIn and email links.
- `src/pages/HomePage.tsx`: the header, hero, sections and footer.
- `src/styles/home.css` and `src/styles/sections.css`: hero styling, plain/glowing dark-purple sections, sticky navigation and responsive layout.

The profile strip contains only the supplied facts: Based in **Dublin, Ireland** and Studying **BSc (Hons) Data Science & AI, TU Dublin**. No graduation date or latest role was copied from the reference portfolio.

## Navigation

Header links use native anchors (`#about`, `#tech-stack`, `#projects`, `#experience`, `#certifications`, `#contact`). See Projects scrolls to the Projects section. The sticky header stays visible and highlights the current section. `src/hooks/useSectionNavigation.ts` measures header height so targets remain visible at every breakpoint, and preserves former `#/projects`-style bookmarks by translating them on initial load. Direct anchor refreshes work on GitHub Pages.

The former coming-soon dialog and unused page-routing hook were removed. All sections are available through normal scrolling, even without clicking a navigation link. Keyboard focus, reduced-motion support, the skip link and a Back to top link are retained.

## Development and validation

```sh
npm run dev
npm run build
npm run lint
npm run format:check
npm run preview
```

React, TypeScript, Vite, existing assets, locally hosted fonts and the `/MyPortfolio/` GitHub Pages base are retained. No dependencies were added. The existing deployment workflow builds `main`. The user's existing README edit is left untouched.

Browser checks cover navigation targets, sticky-header clearance, active section highlighting, direct anchor refreshes, old hash bookmarks, project/contact destinations project topic filtering, the complete first-screen profile strip and horizontal overflow on desktop and narrow phones.
