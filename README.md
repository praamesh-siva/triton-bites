# Triton Bites

Triton Bites is an unofficial UCSD student food discovery website that helps students find restaurants near campus by cuisine, budget, distance, and transportation convenience.

Live site: https://triton-bites.vercel.app/

## Features

- Browse verified restaurants near UCSD, La Jolla, UTC, Convoy, and nearby San Diego areas
- Filter restaurants by cuisine category
- View restaurant detail pages with student-focused impressions
- See live Google Places information including rating, review count, address, Google Maps link, and website link
- Explore budget-friendly recipes for students
- Access food security resources including CalFresh/EBT and UCSD Basic Needs links
- Mobile-responsive design using a UCSD-inspired navy and gold theme

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Google Places API
- Vercel

## Why I Built This

UCSD students often need quick, affordable, and convenient food options near campus. Triton Bites combines local food discovery with student-focused information like transportation tips, budget scores, simple recipes, and food security resources.

## Google Places Integration

Restaurant detail pages use the Google Places API to show live information such as:

- Google rating
- Review count
- Formatted address
- Google Maps link
- Restaurant website link

The API key is stored securely using environment variables and is not exposed in frontend code.

## Pages

- `/` — Homepage
- `/browse` — Browse restaurants
- `/places/[slug]` — Restaurant detail pages
- `/recipes` — Cheap student recipes
- `/food-security` — CalFresh, EBT, and UCSD food security resources

## Disclaimer

Triton Bites is an independent student project and is not affiliated with UCSD.