import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { Restaurant } from "@/lib/types";
import {
  estimateDriveTime,
  estimateTransitTime,
  formatDistance,
  formatPriceLevel,
  formatRating,
} from "@/lib/utils";

interface RestaurantDetailProps {
  restaurant: Restaurant;
}

export function RestaurantDetail({ restaurant }: RestaurantDetailProps) {
  const driveTime = estimateDriveTime(restaurant.distanceFromUCSD);
  const transitTime = estimateTransitTime(restaurant.distanceFromUCSD);

  return (
    <div className="bg-surface min-h-full">
      <div className="border-b border-triton-blue/10 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <Link
            href="/browse"
            className="text-sm font-medium text-triton-blue/50 transition-colors hover:text-triton-blue"
          >
            ← Back to browse
          </Link>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-triton-blue sm:text-3xl">
                {restaurant.name}
              </h1>
              <p className="mt-1 text-sm text-triton-blue/50">
                {restaurant.neighborhood}
              </p>
            </div>
            <span className="rounded-lg bg-triton-blue/5 px-3 py-1.5 text-sm font-semibold text-triton-blue">
              {formatPriceLevel(restaurant.priceLevel)}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {restaurant.cuisines.map((cuisine) => (
              <Badge key={cuisine} variant="cuisine">
                {cuisine}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <DetailStat label="Rating">
            <span className="inline-flex items-center gap-1">
              <span className="text-triton-gold">★</span>
              {formatRating(restaurant.rating)} / 5
            </span>
          </DetailStat>
          <DetailStat label="Budget score">
            {restaurant.budgetScore} / 10
          </DetailStat>
          <DetailStat label="Distance from UCSD">
            {formatDistance(restaurant.distanceFromUCSD)}
          </DetailStat>
          <DetailStat label="Drive time">
            {driveTime} min
          </DetailStat>
          <DetailStat label="Transit time">
            {transitTime} min
          </DetailStat>
          <DetailStat label="Price">
            {formatPriceLevel(restaurant.priceLevel)}
          </DetailStat>
        </div>

        <section className="mt-8 rounded-xl border border-triton-blue/10 bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-triton-blue/45">
            Best menu items
          </h2>
          <ul className="mt-3 space-y-2">
            {restaurant.bestMenuItems.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-triton-blue"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-triton-gold" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4 rounded-xl border border-triton-blue/10 bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-triton-blue/45">
            Overall impression
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-triton-blue/75">
            {restaurant.overallImpression}
          </p>
        </section>
      </div>
    </div>
  );
}

function DetailStat({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-triton-blue/10 bg-white px-4 py-3">
      <p className="text-xs font-medium text-triton-blue/45">{label}</p>
      <p className="mt-1 text-sm font-semibold text-triton-blue">{children}</p>
    </div>
  );
}
