# Home page rebuild

Only the Home page is implemented. React, TypeScript, Vite, locally hosted fonts and the existing GitHub Pages deployment are retained. No dependencies were added.

## Implementation

- `src/pages/HomePage.tsx`: a horizontal name/navigation header, followed by a large two-line name and introduction beside a full-height, unframed dark-purple artwork panel. The supplied December layout reference guides the structure; the existing white, purple, pink and peach palette, fonts and sculpture are retained.
- `src/styles/global.css`: reset, keyboard focus, skip link and reduced-motion support.
- `src/styles/home.css`: layout, CSS gradient glows that fade across the full introduction background, buttons, navigation, responsive rules and the shared future-page notice.
- `src/components/DataSculpture.tsx`: the original `PHOTO.png` asset, SQL/Python/Pandas labels and connecting lines in one SVG coordinate system. A runtime SVG filter removes the PNG's white paper; the source asset is unchanged. The full reference screenshot is never rendered.
- `src/components/Navigation.tsx` and `ActionLink.tsx`: reusable header navigation and the See Projects action.
- `src/components/SocialLinks.tsx`: accessible circular GitHub, LinkedIn and email links using saved profile details. External profiles open in a new tab; email uses `mailto:`. No CV download is included.
- `src/data/navigation.ts`, `src/hooks/usePageRoute.ts` and `src/App.tsx`: lightweight hash routing, compatible with GitHub Pages refreshes without a server fallback.
- `src/components/PageNotice.tsx`: one accessible native dialog for the reserved routes. Escape and Back to home dismiss it; focus returns to the invoking control or main content.

## Future pages

Reserved routes are `#/about`, `#/tech-stack`, `#/projects`, `#/experience` and `#/contact`. These links currently open the shared coming-soon notice over Home. They do not render page content or link to old sections. Both Projects links use the same route.

To add a page, create its component under `src/pages/`, map its route in `src/App.tsx`, and render it in place of Home for that route. Remove the corresponding reserved-route notice. Keep the existing hash URLs so bookmarks remain valid.

The previous section components, decorative illustrations, animation hook and styles were removed from active source. All supplied assets and reference images remain. The original biography, skills, projects and experience data are retained in [archive/portfolio-content.md](archive/portfolio-content.md). Git checkpoint `5134242` preserves the previous UI; the user's existing README edit was left untouched.

## Responsive behavior

- Desktop: horizontal header with the existing navigation links; introduction and artwork share a two-column hero; the plain purple panel extends to the right viewport edge with no rounded frame or offset shadow.
- Up to 1000px: header navigation wraps below the name.
- Up to 760px: introduction above the artwork; navigation and social buttons wrap without horizontal scrolling.
- Keyboard focus, reduced-motion support and existing future-page notices remain available.

## Validation and deployment

```sh
npm run dev
npm run build
npm run lint
npm run format:check
npm run preview
```

The production base stays `/MyPortfolio/`, including font, image and favicon URLs. `.github/workflows/deploy.yml` continues to build and deploy `main`. No additional hosting service or client-side routing dependency is required.

Browser verification covers desktop, tablet, narrow phone and landscape layouts, horizontal overflow, reserved links, dialog dismissal and keyboard focus, GitHub navigation, direct route refreshes and loading the production build under `/MyPortfolio/`.
