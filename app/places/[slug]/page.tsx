import { notFound } from "next/navigation";
import { RestaurantDetail } from "@/components/places/RestaurantDetail";
import {
  getAllRestaurantSlugs,
  getRestaurantBySlug,
} from "@/lib/data/get-restaurant";
import { getGooglePlaceForRestaurant } from "@/lib/googlePlaces";
import type { Metadata } from "next";

interface PlacePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllRestaurantSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PlacePageProps): Promise<Metadata> {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);

  if (!restaurant) {
    return { title: "Restaurant Not Found | Triton Bites" };
  }

  return {
    title: `${restaurant.name} | Triton Bites`,
    description: restaurant.overallImpression,
  };
}

export default async function PlacePage({ params }: PlacePageProps) {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);

  if (!restaurant) {
    notFound();
  }

  const googlePlace = await getGooglePlaceForRestaurant({
    name: restaurant.name,
    neighborhood: restaurant.neighborhood,
    address: restaurant.address,
    googleSearchQuery: restaurant.googleSearchQuery,
  });

  return (
    <RestaurantDetail restaurant={restaurant} googlePlace={googlePlace} />
  );
}
