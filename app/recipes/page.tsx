import { RecipeCard } from "@/components/recipes/RecipeCard";
import { recipes } from "@/lib/data/recipes";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recipes | Triton Bites",
  description:
    "Cheap, student-friendly recipes for UCSD — budget meals you can make in a dorm or apartment.",
};

export default function RecipesPage() {
  return (
    <div className="bg-surface min-h-full">
      <div className="border-b border-triton-blue/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-triton-blue/45">
            Budget cooking
          </p>
          <h1 className="mt-2 text-2xl font-bold text-triton-blue sm:text-3xl">
            Recipes
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-triton-blue/65 sm:text-base">
            Six cheap meals you can make as a UCSD student — most under $3 per
            serving, with minimal equipment and pantry staples.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  );
}
