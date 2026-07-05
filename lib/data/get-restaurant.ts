import { restaurants } from "@/lib/data/restaurants";
import type { Restaurant } from "@/lib/types";

export function getRestaurantBySlug(slug: string): Restaurant | undefined {
  return restaurants.find((restaurant) => restaurant.id === slug);
}

export function getAllRestaurantSlugs(): string[] {
  return restaurants.map((restaurant) => restaurant.id);
}
