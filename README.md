# Daria Osypova — Portfolio

Personal portfolio of Daria Osypova, a Data Science & AI student at Technological University Dublin, based in Dublin, Ireland. It showcases my data analytics, software development and machine learning projects, practical experience and certifications.

## Live demo

**[Visit my portfolio →](https://askada21.github.io/MyPortfolio/)**

[![Homepage of Daria Osypova’s portfolio, showing the introduction and data-themed illustration](docs/images/homepage.png)](https://askada21.github.io/MyPortfolio/)

## What’s inside

- **About:** my interests, practical experience and internship goals.
- **Skills:** technologies grouped by area, from Python and SQL to testing and visualisation.
- **Projects:** project summaries, key results, topic filters, screenshot galleries and separate GitHub links.
- **Experience:** education at TU Dublin and a QA internship at Visma Tech.
- **Certifications:** certificate previews that open at a larger size.
- **Contact:** email, LinkedIn, GitHub and a downloadable CV.

The interface includes responsive layouts, glass-style controls, soft gradient backgrounds, keyboard-accessible screenshot dialogs and reduced-motion support.

## Featured projects

| Project                                                                                                | Focus                                                                                |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| [Smart Inventory & Supply Chain Management System](https://github.com/Askada21/Smart_Inventory_System) | Python and PostgreSQL retail analytics, dashboards and replenishment recommendations |
| [Personal Study Tracker](https://github.com/Askada21/Study_Tracker)                                    | Python desktop application for recording and analysing study habits                  |
| [Huawei TechArena](https://github.com/Askada21/Huawei_Hackathon)                                       | Team-based machine learning for recommendation click prediction                      |
| [TWorkspace](https://github.com/Askada21/mongo)                                                        | QA and usability testing for a collaborative MongoDB-powered hackathon application   |
| [Book Reservation System](https://github.com/Askada21/Book_Reservation_System-)                        | PHP and MySQL application for searching books and managing reservations              |

## Tech stack

- **React 19** and **TypeScript** for the interface.
- **Vite** for local development and production builds.
- **CSS** for responsive layouts, gradients and glass effects.
- **Inter** for headings and **Atkinson Hyperlegible** for body text, bundled locally through Fontsource.
- **ESLint** and **Prettier** for code quality and formatting.
- **GitHub Actions** and **GitHub Pages** for deployment.

This repository contains the portfolio website. The Python, SQL, machine learning and other technologies shown in the Projects section belong to the separate linked project repositories.

## Run locally

Use **Node.js 22.12 or newer** and npm. The repository’s `.nvmrc` selects Node.js 22.

```bash
git clone https://github.com/Askada21/MyPortfolio.git
cd MyPortfolio
npm ci
npm run dev
```

Open the local address printed by Vite, normally `http://127.0.0.1:5173/MyPortfolio/`.

| Command                | Purpose                                               |
| ---------------------- | ----------------------------------------------------- |
| `npm run dev`          | Start the development server                          |
| `npm run build`        | Type-check and create the production build in `dist/` |
| `npm run preview`      | Preview the production build locally                  |
| `npm run lint`         | Run ESLint                                            |
| `npm run format:check` | Check formatting                                      |
| `npm run format`       | Apply Prettier formatting                             |

## Project structure

```text
src/
  components/       # Navigation, sections, galleries and shared controls
  data/             # Portfolio content and navigation links
  hooks/            # Active-section navigation behaviour
  pages/            # Homepage composition
  styles/           # Global, homepage and section styles
public/assets/
  projects/         # Project screenshots
  certificates/     # Certificate images
  documents/        # Downloadable CV
.github/workflows/  # Build checks and GitHub Pages deployment
```

Portfolio text, skills, projects, experience and certifications are maintained in `src/data/portfolio.ts`. Navigation links are in `src/data/navigation.ts`.

## Deployment

Pushes to `main` trigger the GitHub Actions workflow in `.github/workflows/deploy.yml`. It installs locked dependencies, checks formatting, runs ESLint and builds the site before deploying to GitHub Pages.

Vite’s base path is `/MyPortfolio/`. If deploying under a different repository name or domain, update `vite.config.ts` accordingly. Public asset URLs use `import.meta.env.BASE_URL`.

## Contact

- [Email](mailto:gcdariaosypova@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/daria-osypova-31906a2aa/)
- [GitHub](https://github.com/Askada21)
