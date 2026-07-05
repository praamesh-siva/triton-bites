const PLACES_SEARCH_URL =
  "https://places.googleapis.com/v1/places:searchText";

const FIELD_MASK = [
  "places.displayName",
  "places.formattedAddress",
  "places.rating",
  "places.userRatingCount",
  "places.googleMapsUri",
  "places.websiteUri",
].join(",");

// UCSD / La Jolla area center
const UCSD_LATITUDE = 32.8801;
const UCSD_LONGITUDE = -117.234;
const UCSD_LOCATION_BIAS_RADIUS_METERS = 25000;

const PREFERRED_LOCAL_AREAS = [
  "san diego",
  "la jolla",
  "university city",
  "utc",
  "convoy",
  "kearny mesa",
] as const;

export type GooglePlacesErrorCode =
  | "MISSING_API_KEY"
  | "INVALID_QUERY"
  | "API_ERROR";

export class GooglePlacesError extends Error {
  readonly code: GooglePlacesErrorCode;
  readonly status?: number;

  constructor(
    message: string,
    code: GooglePlacesErrorCode,
    status?: number,
  ) {
    super(message);
    this.name = "GooglePlacesError";
    this.code = code;
    this.status = status;
  }
}

export interface GooglePlaceResult {
  displayName: string;
  formattedAddress: string;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsUri: string | null;
  websiteUri: string | null;
}

export interface GooglePlacesSearchOptions {
  useUcsdLocationBias?: boolean;
  californiaOnly?: boolean;
  preferSanDiegoAreas?: boolean;
}

interface GooglePlacesApiPlace {
  displayName?: { text?: string };
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  websiteUri?: string;
}

interface GooglePlacesApiResponse {
  places?: GooglePlacesApiPlace[];
  error?: {
    message?: string;
    status?: string;
  };
}

function getApiKey(): string {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();

  if (!apiKey) {
    throw new GooglePlacesError(
      "GOOGLE_PLACES_API_KEY is not set. Add it to your server environment variables.",
      "MISSING_API_KEY",
    );
  }

  return apiKey;
}

function normalizePlace(place: GooglePlacesApiPlace): GooglePlaceResult {
  return {
    displayName: place.displayName?.text ?? "",
    formattedAddress: place.formattedAddress ?? "",
    rating: place.rating ?? null,
    userRatingCount: place.userRatingCount ?? null,
    googleMapsUri: place.googleMapsUri ?? null,
    websiteUri: place.websiteUri ?? null,
  };
}

export function isCaliforniaAddress(address: string): boolean {
  const normalized = address.toLowerCase();

  return (
    /,\s*ca(?:\s+\d{5})?\b/.test(normalized) ||
    /\bca\s+\d{5}(?:-\d{4})?\b/.test(normalized) ||
    normalized.includes("california")
  );
}

export function getLocalAreaPreferenceScore(address: string): number {
  const normalized = address.toLowerCase();

  return PREFERRED_LOCAL_AREAS.reduce(
    (score, area) => (normalized.includes(area) ? score + 1 : score),
    0,
  );
}

export function extractStreetNumber(address: string): string | null {
  const match = address.trim().match(/^(\d+[a-zA-Z]?)/);
  return match?.[1]?.toLowerCase() ?? null;
}

export function extractStreetName(address: string): string | null {
  const match = address.trim().match(/^\d+[a-zA-Z]?\s+([^,]+)/);
  return match?.[1]?.trim().toLowerCase() ?? null;
}

export function extractZipCode(address: string): string | null {
  const match = address.match(/\b(\d{5})(?:-\d{4})?\b/);
  return match?.[1] ?? null;
}

function normalizeStreetCore(streetName: string): string {
  return streetName
    .replace(/\s+#\d+.*$/, "")
    .replace(/\s+suite\s+.*$/i, "")
    .replace(/\s+ste\s+.*$/i, "")
    .replace(
      /\b(street|st|drive|dr|avenue|ave|road|rd|boulevard|blvd|way|lane|ln)\b\.?/gi,
      "",
    )
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function addressMatchesGoogleResult(
  mockAddress: string,
  googleFormattedAddress: string,
): boolean {
  if (!mockAddress.trim() || !googleFormattedAddress.trim()) {
    return false;
  }

  if (!isCaliforniaAddress(googleFormattedAddress)) {
    return false;
  }

  const google = googleFormattedAddress.toLowerCase();
  const streetNumber = extractStreetNumber(mockAddress);
  const streetName = extractStreetName(mockAddress);
  const zipCode = extractZipCode(mockAddress);

  if (!streetNumber && !streetName) {
    return false;
  }

  if (streetNumber && !google.includes(streetNumber)) {
    return false;
  }

  if (zipCode && !google.includes(zipCode)) {
    return false;
  }

  if (!streetName) {
    return true;
  }

  const streetCore = normalizeStreetCore(streetName);

  return (
    google.includes(streetName) ||
    (streetCore.length > 2 && google.includes(streetCore))
  );
}

export interface RestaurantGoogleLookup {
  name: string;
  neighborhood: string;
  address: string;
  googleSearchQuery: string;
}

export function selectValidatedLocalPlace(
  places: GooglePlaceResult[],
  mockAddress: string,
): GooglePlaceResult | null {
  const californiaPlaces = places.filter((place) =>
    isCaliforniaAddress(place.formattedAddress),
  );

  if (californiaPlaces.length === 0) {
    return null;
  }

  const ranked = [...californiaPlaces].sort(
    (a, b) =>
      getLocalAreaPreferenceScore(b.formattedAddress) -
      getLocalAreaPreferenceScore(a.formattedAddress),
  );

  for (const place of ranked) {
    if (addressMatchesGoogleResult(mockAddress, place.formattedAddress)) {
      return place;
    }
  }

  return null;
}

export function selectBestLocalPlace(
  places: GooglePlaceResult[],
): GooglePlaceResult | null {
  const californiaPlaces = places.filter((place) =>
    isCaliforniaAddress(place.formattedAddress),
  );

  if (californiaPlaces.length === 0) {
    return null;
  }

  const ranked = [...californiaPlaces].sort(
    (a, b) =>
      getLocalAreaPreferenceScore(b.formattedAddress) -
      getLocalAreaPreferenceScore(a.formattedAddress),
  );

  return ranked[0] ?? null;
}

function buildRequestBody(
  textQuery: string,
  options?: GooglePlacesSearchOptions,
) {
  const body: Record<string, unknown> = {
    textQuery,
    languageCode: "en",
    regionCode: "US",
  };

  if (options?.useUcsdLocationBias) {
    body.locationBias = {
      circle: {
        center: {
          latitude: UCSD_LATITUDE,
          longitude: UCSD_LONGITUDE,
        },
        radius: UCSD_LOCATION_BIAS_RADIUS_METERS,
      },
    };
  }

  return body;
}

export function hasGooglePlacesApiKey(): boolean {
  return Boolean(process.env.GOOGLE_PLACES_API_KEY?.trim());
}

export function buildRestaurantPlaceQuery(
  restaurant: RestaurantGoogleLookup,
): string {
  const query = restaurant.googleSearchQuery.trim();

  if (!query) {
    throw new GooglePlacesError(
      "A googleSearchQuery is required for restaurant lookups.",
      "INVALID_QUERY",
    );
  }

  return query;
}

export async function getGooglePlaceForRestaurant(
  restaurant: RestaurantGoogleLookup,
): Promise<GooglePlaceResult | null> {
  if (!hasGooglePlacesApiKey()) {
    return null;
  }

  if (!restaurant.address.trim() || !restaurant.googleSearchQuery.trim()) {
    return null;
  }

  try {
    const places = await searchGooglePlaces(
      buildRestaurantPlaceQuery(restaurant),
      {
        useUcsdLocationBias: true,
        californiaOnly: true,
        preferSanDiegoAreas: true,
      },
    );

    return selectValidatedLocalPlace(places, restaurant.address);
  } catch {
    return null;
  }
}

export async function searchGooglePlaces(
  textQuery: string,
  options?: GooglePlacesSearchOptions,
): Promise<GooglePlaceResult[]> {
  const query = textQuery.trim();

  if (!query) {
    throw new GooglePlacesError(
      "A non-empty text query is required.",
      "INVALID_QUERY",
    );
  }

  const apiKey = getApiKey();

  const response = await fetch(PLACES_SEARCH_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": FIELD_MASK,
    },
    body: JSON.stringify(buildRequestBody(query, options)),
    cache: "no-store",
  });

  let data: GooglePlacesApiResponse;

  try {
    data = (await response.json()) as GooglePlacesApiResponse;
  } catch {
    throw new GooglePlacesError(
      "Google Places API returned an invalid JSON response.",
      "API_ERROR",
      response.status,
    );
  }

  if (!response.ok) {
    const message =
      data.error?.message ??
      `Google Places API request failed with status ${response.status}.`;

    throw new GooglePlacesError(message, "API_ERROR", response.status);
  }

  let places = (data.places ?? []).map(normalizePlace);

  if (options?.californiaOnly) {
    places = places.filter((place) =>
      isCaliforniaAddress(place.formattedAddress),
    );
  }

  if (options?.preferSanDiegoAreas) {
    places = [...places].sort(
      (a, b) =>
        getLocalAreaPreferenceScore(b.formattedAddress) -
        getLocalAreaPreferenceScore(a.formattedAddress),
    );
  }

  return places;
}
