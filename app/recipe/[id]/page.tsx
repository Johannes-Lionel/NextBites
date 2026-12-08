import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";

export const dynamicParams = false;

export function generateStaticParams() {
  return recipes.map(({ id }) => ({ id }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="recipe-detail">
      <Link className="back-link" href="/#recipes">
        ← All recipes
      </Link>
      <article className="recipe-detail-card">
        <div
          className="recipe-detail-art"
          style={{ "--art-bg": recipe.color } as CSSProperties}
          aria-hidden="true"
        >
          {recipe.emoji}
        </div>
        <div className="recipe-detail-content">
          <p className="card-cuisine">{recipe.cuisine}</p>
          <h1>{recipe.title}</h1>
          <p className="recipe-description">{recipe.description}</p>
          <div className="card-meta">
            <span>⏱ {recipe.minutes} min</span>
            <span className="difficulty">{recipe.difficulty}</span>
          </div>
          <h2>Ingredients</h2>
          <ul className="recipe-ingredients">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
          <h2>Method</h2>
          <ol className="recipe-steps">
            {recipe.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </article>
    </main>
  );
}
