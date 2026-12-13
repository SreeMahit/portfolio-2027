# Portfolio 2027

Portfolio starter built with React, TypeScript, and Vite.

## Local development

Use Node.js 24. If you use nvm, run `nvm use` from the project folder.

```sh
npm ci
npm run dev
```

Edit `src/App.tsx` for page structure and `src/styles.css` for styling. Vite reloads the page as you edit.

## Production build

```sh
npm run build
npm run preview
```

`npm run build` runs the TypeScript check and writes the static site to `dist/`. Run `npm run check` for a standalone type check.

## GitHub Pages

The GitHub Pages workflow checks the production build on pushes to `main`. Publish from `main` by running the workflow manually.

1. [GitHub Pages on a private personal repository requires GitHub Pro](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). GitHub Free supports Pages on public repositories.
2. In repository **Settings → Pages**, select **GitHub Actions** as the source.
3. In **Actions → GitHub Pages**, choose **Run workflow** on `main`.
4. Open [the portfolio URL](https://sreemahit.github.io/portfolio-2027/) after the deployment succeeds.

To preview the Pages build locally, run:

```sh
npm run build -- --base /portfolio-2027/
npm run preview -- --base /portfolio-2027/
```

Open the preview URL printed by Vite.
