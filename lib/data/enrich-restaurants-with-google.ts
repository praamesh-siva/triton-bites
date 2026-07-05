import { restaurants } from "@/lib/data/restaurants";
import { getGooglePlaceForRestaurant } from "@/lib/googlePlaces";
import type { Restaurant } from "@/lib/types";

export type RestaurantWithGoogleReviews = Restaurant & {
  googleRating: number | null;
  googleReviewCount: number | null;
};

export async function enrichRestaurantsWithGoogleReviews(
  items: Restaurant[] = restaurants,
): Promise<RestaurantWithGoogleReviews[]> {
  return Promise.all(
    items.map(async (restaurant) => {
      const googlePlace = await getGooglePlaceForRestaurant({
        name: restaurant.name,
        neighborhood: restaurant.neighborhood,
        address: restaurant.address,
        googleSearchQuery: restaurant.googleSearchQuery,
      });

      return {
        ...restaurant,
        googleRating: googlePlace?.rating ?? null,
        googleReviewCount: googlePlace?.userRatingCount ?? null,
      };
    }),
  );
}
