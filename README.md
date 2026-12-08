# NextBites

A responsive recipe home page built with Next.js, TypeScript, and the App Router.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to browse the recipe grid.

## Project structure

- `app/data/recipes.ts` contains the typed recipe data.
- `app/components/RecipeCard.tsx` renders an individual recipe.
- `app/components/NavBar.tsx` provides shared site navigation.
- `app/page.tsx` maps the recipes into the responsive home-page grid.
- `app/recipe/[id]/page.tsx` renders recipe details from `app/data/recipes.ts`.

## Production build and deployment

Run `npm run build` to generate the static site in `out/`. The GitHub Actions
workflow in `.github/workflows/deploy.yml` publishes it to GitHub Pages on pushes
to `main` and `polish-and-deploy`.

Live site: [NextBites](https://johannes-lionel.github.io/NextBites/).
