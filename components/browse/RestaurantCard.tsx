import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { RestaurantWithGoogleReviews } from "@/lib/data/enrich-restaurants-with-google";
import {
  estimateDriveTime,
  estimateTransitTime,
  formatDistance,
  formatPriceLevel,
  formatRating,
  formatReviewCount,
  getDisplayRating,
} from "@/lib/utils";

interface RestaurantCardProps {
  restaurant: RestaurantWithGoogleReviews;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const driveTime = estimateDriveTime(restaurant.distanceFromUCSD);
  const transitTime = estimateTransitTime(restaurant.distanceFromUCSD);
  const displayRating = getDisplayRating(
    restaurant.rating,
    restaurant.googleRating,
  );

  return (
    <Link
      href={`/places/${restaurant.id}`}
      className="group flex flex-col rounded-xl border border-triton-blue/10 bg-white p-4 transition-colors hover:border-triton-blue/25 hover:bg-triton-blue/[0.02]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-triton-blue group-hover:text-triton-blue-light">
            {restaurant.name}
          </h3>
          <p className="mt-0.5 text-xs text-triton-blue/45">
            {restaurant.neighborhood}
          </p>
        </div>
        <span className="shrink-0 text-xs font-semibold text-triton-blue/60">
          {formatPriceLevel(restaurant.priceLevel)}
        </span>
      </div>

      <div className="mt-2.5 flex flex-wrap gap-1">
        {restaurant.cuisines.map((cuisine) => (
          <Badge key={cuisine} variant="cuisine" className="text-[11px] px-2 py-0">
            {cuisine}
          </Badge>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-triton-blue/60">
        <span className="inline-flex items-center gap-1 font-medium text-triton-blue">
          <span className="text-triton-gold">★</span>
          {formatRating(displayRating)}
          {restaurant.googleReviewCount != null && (
            <span className="font-normal text-triton-blue/50">
              ({formatReviewCount(restaurant.googleReviewCount)} Google reviews)
            </span>
          )}
        </span>
        <span>Budget {restaurant.budgetScore}/10</span>
        <span>{formatDistance(restaurant.distanceFromUCSD)}</span>
      </div>

      <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-triton-blue/50">
        <span>🚗 {driveTime} min drive</span>
        <span>🚌 {transitTime} min transit</span>
      </div>

      <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-triton-blue/65">
        {restaurant.overallImpression}
      </p>
    </Link>
  );
}
