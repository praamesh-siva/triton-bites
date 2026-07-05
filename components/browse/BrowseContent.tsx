"use client";

import { useState } from "react";
import { RestaurantCard } from "@/components/browse/RestaurantCard";
import { CUISINES, type Cuisine } from "@/lib/types";
import type { RestaurantWithGoogleReviews } from "@/lib/data/enrich-restaurants-with-google";
import { cn } from "@/lib/utils";

interface BrowseContentProps {
  restaurants: RestaurantWithGoogleReviews[];
}

export function BrowseContent({ restaurants }: BrowseContentProps) {
  const [activeFilter, setActiveFilter] = useState<Cuisine | null>(null);

  const filtered = activeFilter
    ? restaurants.filter((r) => r.cuisines.includes(activeFilter))
    : restaurants;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveFilter(null)}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
            activeFilter === null
              ? "bg-triton-blue text-white shadow-sm"
              : "bg-white text-triton-blue/70 border border-triton-blue/15 hover:border-triton-blue/30 hover:bg-triton-blue/5",
          )}
        >
          All ({restaurants.length})
        </button>
        {CUISINES.map((cuisine) => {
          const count = restaurants.filter((r) =>
            r.cuisines.includes(cuisine),
          ).length;
          return (
            <button
              key={cuisine}
              onClick={() =>
                setActiveFilter(activeFilter === cuisine ? null : cuisine)
              }
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                activeFilter === cuisine
                  ? "bg-triton-blue text-white shadow-sm"
                  : "bg-white text-triton-blue/70 border border-triton-blue/15 hover:border-triton-blue/30 hover:bg-triton-blue/5",
              )}
            >
              {cuisine} ({count})
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-triton-blue/50">
        Showing {filtered.length} restaurant{filtered.length !== 1 ? "s" : ""}
        {activeFilter ? ` in ${activeFilter}` : ""}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      ) : (
        <div className="mt-12 text-center py-16">
          <p className="text-lg font-medium text-triton-blue/60">
            No restaurants found for this filter.
          </p>
          <button
            onClick={() => setActiveFilter(null)}
            className="mt-4 text-sm font-semibold text-triton-blue hover:underline"
          >
            Clear filter
          </button>
        </div>
      )}
    </div>
  );
}
