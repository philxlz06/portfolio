# Portfolio

Source for [philx.dev](https://philx.dev), the personal site of Philip Shaji Baby. It's a retro
terminal-style single page with projects, current focus, research, and stack, in dark and light mode.

Built with React 19, Vite 7, and plain CSS (custom properties for theming).

## Editing content

All text on the page lives in [`src/data.js`](src/data.js), including project cards, links, section
commands, and the footer. Change it there; the components only handle layout.

The resume link points to `/resume.pdf`, served from `public/resume.pdf`.

## Getting started

Requirements:

- Node.js 22.12 or newer (`.nvmrc` pins the major version, so `nvm use` picks it up)
- pnpm. The exact version is pinned in the `packageManager` field of `package.json`. Any recent
  pnpm switches to that version automatically. To install pnpm, run `npm install -g pnpm`.

```sh
nvm use
pnpm install
pnpm dev        # start the dev server at http://localhost:5173
```

### Scripts

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `pnpm dev`          | Start the Vite dev server with hot reload    |
| `pnpm build`        | Build the production bundle into `dist/`     |
| `pnpm preview`      | Serve the built `dist/` locally              |
| `pnpm lint`         | Run ESLint                                   |
| `pnpm format`       | Format everything with Prettier              |
| `pnpm format:check` | Check formatting without writing any changes |

## Project structure

```
index.html          HTML shell: meta tags, fonts, and the inline script that applies the saved theme
public/             Static files served as-is (favicons, resume.pdf)
src/
  data.js           All site copy
  main.jsx          Entry point
  App.jsx           Page layout: the header, then one section per "command"
  index.css         Theme variables (dark and light) and all styles
  components/       Header, ThemeToggle, Robot, Section, ProjectCard, ExternalLink
```

## Deployment

The site is hosted on [Vercel](https://vercel.com) through its GitHub integration, and there's no
deploy config in this repo:

- Every push to `main` is built (`pnpm build`) and deployed to production at philx.dev.
- Other branches and pull requests get Vercel preview deployments.

## CI

`.github/workflows/ci.yml` runs `pnpm install --frozen-lockfile`, `pnpm lint`, and `pnpm build` on
every pull request and every push to `main`.
