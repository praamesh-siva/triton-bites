import { NextRequest, NextResponse } from "next/server";
import {
  GooglePlacesError,
  searchGooglePlaces,
} from "@/lib/googlePlaces";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query");

  if (!query?.trim()) {
    return NextResponse.json(
      {
        error: "Missing required query parameter: query",
        example: "/api/places-test?query=Rubios%20La%20Jolla",
      },
      { status: 400 },
    );
  }

  try {
    const places = await searchGooglePlaces(query);

    return NextResponse.json({
      query: query.trim(),
      count: places.length,
      places,
    });
  } catch (error) {
    if (error instanceof GooglePlacesError) {
      const status =
        error.code === "MISSING_API_KEY"
          ? 500
          : error.code === "INVALID_QUERY"
            ? 400
            : error.status && error.status >= 400 && error.status < 600
              ? error.status
              : 502;

      return NextResponse.json(
        {
          error: error.message,
          code: error.code,
        },
        { status },
      );
    }

    return NextResponse.json(
      {
        error: "An unexpected error occurred while contacting Google Places API.",
        code: "API_ERROR",
      },
      { status: 500 },
    );
  }
}
