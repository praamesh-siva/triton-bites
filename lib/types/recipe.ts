export type RecipeTag =
  | "high protein"
  | "vegetarian"
  | "microwave"
  | "5 ingredients"
  | "no cook"
  | "meal prep";

export interface Recipe {
  id: string;
  name: string;
  costPerServing: number;
  ingredients: string[];
  instructions: string[];
  tags: RecipeTag[];
}
