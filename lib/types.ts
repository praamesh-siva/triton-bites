export const CUISINES = [
  "Mexican",
  "Indian",
  "Korean",
  "Thai",
  "Mediterranean",
  "Cafes",
  "Dessert",
  "Cheap Eats",
] as const;

export type Cuisine = (typeof CUISINES)[number];

export type PriceLevel = 1 | 2 | 3 | 4;

export interface Restaurant {
  id: string;
  name: string;
  cuisines: Cuisine[];
  priceLevel: PriceLevel;
  rating: number;
  distanceFromUCSD: number;
  budgetScore: number;
  overallImpression: string;
  neighborhood: string;
  bestMenuItems: string[];
  address: string;
  googleSearchQuery: string;
}
