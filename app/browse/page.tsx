import { BrowseContent } from "@/components/browse/BrowseContent";
import { enrichRestaurantsWithGoogleReviews } from "@/lib/data/enrich-restaurants-with-google";
import { restaurants } from "@/lib/data/restaurants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Browse Restaurants | Triton Bites",
  description:
    "Browse restaurants near UCSD filtered by cuisine, budget, distance, and student ratings.",
};

export default async function BrowsePage() {
  const restaurantsWithReviews = await enrichRestaurantsWithGoogleReviews();

  return (
    <div className="bg-surface min-h-full">
      <div className="border-b border-triton-blue/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-triton-blue sm:text-4xl">
            Browse Restaurants
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-triton-blue/60 leading-relaxed">
            Explore {restaurants.length} spots near UCSD. Use the cuisine filters
            below to narrow down your options.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <BrowseContent restaurants={restaurantsWithReviews} />
      </div>
    </div>
  );
}
