import { Badge } from "@/components/ui/Badge";
import type { Recipe } from "@/lib/types/recipe";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="rounded-xl border border-triton-blue/10 bg-white p-3.5 sm:p-4">
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-sm font-semibold leading-snug text-triton-blue sm:text-base">
          {recipe.name}
        </h2>
        <span className="shrink-0 rounded-md bg-triton-gold/15 px-2 py-0.5 text-[11px] font-semibold text-triton-blue">
          ~${recipe.costPerServing.toFixed(2)}
        </span>
      </div>

      <div className="mt-2 flex flex-wrap gap-1">
        {recipe.tags.map((tag) => (
          <Badge
            key={tag}
            variant="default"
            className="px-1.5 py-0 text-[10px] font-medium"
          >
            {tag}
          </Badge>
        ))}
      </div>

      <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-wide text-triton-blue/40">
            Ingredients
          </h3>
          <ul className="mt-1 list-inside list-disc space-y-0.5 text-xs leading-snug text-triton-blue/65">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-wide text-triton-blue/40">
            Instructions
          </h3>
          <ol className="mt-1 list-inside list-decimal space-y-0.5 text-xs leading-snug text-triton-blue/65">
            {recipe.instructions.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
}
