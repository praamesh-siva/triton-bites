import type { PriceLevel } from "@/lib/types";

export function formatPriceLevel(level: PriceLevel): string {
  return "$".repeat(level);
}

export function formatDistance(miles: number): string {
  return `${miles.toFixed(1)} mi`;
}

export function estimateDriveTime(miles: number): number {
  return Math.max(3, Math.round(miles * 2.8 + 2));
}

export function estimateTransitTime(miles: number): number {
  return Math.max(10, Math.round(miles * 5 + 8));
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function formatReviewCount(count: number): string {
  return count.toLocaleString();
}

export function getDisplayRating(
  mockRating: number,
  googleRating: number | null | undefined,
): number {
  return googleRating ?? mockRating;
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
