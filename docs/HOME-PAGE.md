# Scrolling portfolio

The portfolio is one continuous page. The hero keeps its white/purple palette, extended glows, unframed artwork and social links. Beneath it are location/degree facts and About, Skills, Projects, Experience, Certifications and Contact sections.

The hero and profile strip share the initial desktop viewport. The complete strip was verified visible at 1280 × 720 and 1440 × 900. On phones the composition stacks and scrolls naturally.

## Section structure and backgrounds

Existing section titles and personal copy are retained. The December reference guides the layout: prose beside the About title, labelled rows for Skills, metadata/detail rows and topic filters for Projects, dated glass cards with coral markers and bullet descriptions for Experience, glass Certification cards with expandable certificate images, and a prominent email link plus social text links in Contact. Certifications displays the supplied INSIDE LVMH credential.

All scrolling sections use the existing dark-purple base. About, Projects and Certifications add pink/peach/purple CSS glows in varied fixed positions; other sections remain plain purple. Static variations avoid distracting movement and keep the result consistent on refresh. The home artwork stays unframed.

Project topic filters use the available project data (All, Data Analytics, Machine Learning, Web, Hackathon), expose their selected state to assistive technology and announce the result count. Add or edit project topics in the portfolio data and filter labels in `PortfolioSections.tsx` when adding projects.

## Editing content

- `src/data/portfolio.ts`: biography from the supplied profile/CV and project-based skill groups; older project descriptions and experience entries still retain draft copy from `docs/archive/portfolio-content.md`.
- `src/components/ProfileFacts.tsx`: the home-screen location/degree strip.
- `src/components/PortfolioSections.tsx`: shared section layouts, project filters, Certifications cards and Contact copy.
- `src/data/navigation.ts`: the section labels, IDs and header order.
- `src/components/SocialLinks.tsx`: GitHub, LinkedIn and email links.
- `src/pages/HomePage.tsx`: the header, hero, sections and footer.
- `src/styles/home.css` and `src/styles/sections.css`: hero styling, plain/glowing dark-purple sections, sticky navigation and responsive layout.

The profile strip contains only the supplied facts: Based in **Dublin, Ireland** and Studying **BSc (Hons) Data Science & AI, TU Dublin**. No graduation date or latest role was copied from the reference portfolio.

## Skills content

Skills uses six labelled rows covering Python development, data analysis, databases/SQL, visualisation/dashboards, testing and tools. Each row lists technologies and explains their application. The dark-purple background, section title and responsive editorial layout are retained. Project links are omitted from this section.

Content is grounded in the supplied profile/CV, [Smart Inventory System](https://github.com/Askada21/Smart_Inventory_System), [Study Tracker](https://github.com/Askada21/Study_Tracker), [Web Development Project](https://github.com/Askada21/WebDev_Project_RDE), and this portfolio. TWorkspace supports a QA/testing claim; its team's framework/database choices are not presented as Daria's development work. No model-training or proficiency-level claims are added.

## Navigation

Skills retains the `#tech-stack` anchor so existing bookmarks continue to work. Header links use native anchors (`#about`, `#tech-stack`, `#projects`, `#experience`, `#certifications`, `#contact`). See Projects scrolls to the Projects section. The sticky header stays visible and highlights the current section. `src/hooks/useSectionNavigation.ts` measures header height so targets remain visible at every breakpoint, and preserves former `#/projects`-style bookmarks by translating them on initial load. Direct anchor refreshes work on GitHub Pages.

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

## Added project content

Four distinct projects were added from the supplied README files: Smart Inventory & Supply Chain Management System, Personal Study Tracker, Huawei TechArena 2026 click prediction, and Book Reservation System. README-8 and README-10 describe the same Study Tracker and produce one entry. Repository links use the current public repository names. Existing projects are retained. The Huawei entry describes team work and the Phase 1 outcome without presenting local validation scores as leaderboard results. Inventory recommendations use historical data and do not claim a separately trained forecasting model.

## Project previews

Projects with images have an expandable preview beneath their title. Screenshots are stored locally in `public/assets/projects/` and use the GitHub Pages base path. Smart Inventory, Study Tracker and Book Reservation use original screenshots from their public repositories. TWorkspace uses a capture of the user-supplied public site at https://workspace-ystq.onrender.com/. Huawei currently has no image preview.

`ProjectScreenshot.tsx` provides a native modal dialog: close button, Escape, backdrop dismissal, background scroll lock, focus containment and return to the opener. GitHub links remain separate. Preview images load lazily, preserve their full aspect ratio within the frame, and include descriptive alternative text.

Study Tracker uses five user-supplied screenshots (Dashboard, Study Records, SQL Queries, Analytics, Add Record). Circular glass previous/next buttons and left/right keyboard controls cycle through them, including in the enlarged viewer. A counter announces the current image. TWorkspace uses two screenshots: its landing page and the user-supplied workspace room with files and chat. Book Reservation uses five screenshots: Home, Login, Registration, Search and My Reservations, including the four images supplied in PHOTO1. All galleries share the same controls. Other projects with images retain their single-image previews. In the enlarged gallery, arrows sit in side gutters and the counter sits below the image so no controls cover screenshot content.

## Certificate content

The INSIDE LVMH Certificate is sourced from the supplied single-page LVMH.pdf and programme description. Its page is rendered as a local image in `public/assets/certificates/`, with a glass card, concise English description and enlarged native-dialog viewing. The issuer and December 2026 date are taken from the certificate. Text is editable in the `certifications` array in `src/data/portfolio.ts`.
