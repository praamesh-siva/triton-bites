import type { Restaurant } from "@/lib/types";

export const restaurants: Restaurant[] = [
  {
    id: "rubios-coastal-grill",
    name: "Rubio's Coastal Grill",
    cuisines: ["Mexican", "Cheap Eats"],
    priceLevel: 1,
    rating: 4.2,
    distanceFromUCSD: 0.8,
    budgetScore: 9,
    overallImpression:
      "Reliable fish tacos and burritos — a La Jolla staple for quick, filling meals between classes.",
    neighborhood: "La Jolla Village",
    address: "8855 Villa La Jolla Drive, La Jolla, CA 92037",
    googleSearchQuery:
      "Rubio's Coastal Grill 8855 Villa La Jolla Drive La Jolla CA 92037",
    bestMenuItems: ["Original Fish Taco", "Carne Asada Burrito", "Mango Chipotle Chicken Bowl"],
  },
  {
    id: "punjabi-tandoor",
    name: "Punjabi Tandoor",
    cuisines: ["Indian"],
    priceLevel: 2,
    rating: 4.5,
    distanceFromUCSD: 1.2,
    budgetScore: 7,
    overallImpression:
      "Flavorful curries and fresh naan with generous portions. Great for group dinners.",
    neighborhood: "University City",
    address: "5424 Morehouse Drive, San Diego, CA 92121",
    googleSearchQuery:
      "Punjabi Tandoor 5424 Morehouse Drive San Diego CA 92121",
    bestMenuItems: ["Butter Chicken", "Garlic Naan", "Lamb Vindaloo"],
  },
  {
    id: "better-buzz-coffee",
    name: "Better Buzz Coffee",
    cuisines: ["Cafes"],
    priceLevel: 2,
    rating: 4.3,
    distanceFromUCSD: 0.6,
    budgetScore: 6,
    overallImpression:
      "Bright, energetic vibe with creative lattes. The closest caffeine fix to Geisel Library.",
    neighborhood: "La Jolla Village",
    address: "909 Prospect Street, San Diego, CA 92037",
    googleSearchQuery:
      "Better Buzz Coffee 909 Prospect Street San Diego CA 92037",
    bestMenuItems: ["Honey Lavender Latte", "Cold Brew", "Breakfast Burrito"],
  },
  {
    id: "somisomi",
    name: "Somisomi",
    cuisines: ["Dessert", "Korean"],
    priceLevel: 2,
    rating: 4.6,
    distanceFromUCSD: 0.9,
    budgetScore: 6,
    overallImpression:
      "Taiyaki cones and soft serve with flavors like ube and black sesame — a UTC dessert run worth the trip.",
    neighborhood: "UTC",
    address: "4577 La Jolla Village Drive, San Diego, CA 92122",
    googleSearchQuery:
      "Somisomi 4577 La Jolla Village Drive San Diego CA 92122",
    bestMenuItems: ["Ube Soft Serve Taiyaki", "Black Sesame Soft Serve", "Matcha Soft Serve"],
  },
  {
    id: "chipotle",
    name: "Chipotle Mexican Grill",
    cuisines: ["Mexican", "Cheap Eats"],
    priceLevel: 1,
    rating: 3.9,
    distanceFromUCSD: 0.7,
    budgetScore: 8,
    overallImpression:
      "Predictable bowls and burritos when you need something fast and filling on a budget.",
    neighborhood: "La Jolla Village",
    address: "8657 Villa La Jolla Drive, Suite 209, La Jolla, CA 92037",
    googleSearchQuery:
      "Chipotle Mexican Grill 8657 Villa La Jolla Drive Suite 209 La Jolla CA 92037",
    bestMenuItems: ["Chicken Burrito Bowl", "Carnitas Burrito", "Chips & Guacamole"],
  },
  {
    id: "in-n-out",
    name: "In-N-Out Burger",
    cuisines: ["Cheap Eats"],
    priceLevel: 1,
    rating: 4.5,
    distanceFromUCSD: 2.4,
    budgetScore: 10,
    overallImpression:
      "The ultimate budget burger run. Animal style is basically a UCSD rite of passage.",
    neighborhood: "Kearny Mesa",
    address: "4375 Kearny Mesa Road, San Diego, CA 92111",
    googleSearchQuery:
      "In-N-Out Burger 4375 Kearny Mesa Road San Diego CA 92111",
    bestMenuItems: ["Double-Double (Animal Style)", "Animal Style Fries", "Chocolate Shake"],
  },
  {
    id: "ambrogio15",
    name: "Ambrogio15",
    cuisines: ["Mediterranean"],
    priceLevel: 3,
    rating: 4.4,
    distanceFromUCSD: 1.0,
    budgetScore: 5,
    overallImpression:
      "Neapolitan-style pizza with a lively atmosphere. Great for celebrating the end of finals.",
    neighborhood: "Pacific Beach",
    address: "926 Turquoise Street, San Diego, CA 92109",
    googleSearchQuery:
      "Ambrogio15 926 Turquoise Street San Diego CA 92109",
    bestMenuItems: ["Margherita Pizza", "Diavola Pizza", "Burrata Appetizer"],
  },
  {
    id: "yokohama-yakitori-koubou",
    name: "Yokohama Yakitori Koubou",
    cuisines: ["Cheap Eats"],
    priceLevel: 2,
    rating: 4.5,
    distanceFromUCSD: 2.2,
    budgetScore: 6,
    overallImpression:
      "Authentic yakitori and izakaya vibes on Convoy. Worth the drive for skewers and late-night hangs.",
    neighborhood: "Convoy District",
    address: "3904 Convoy St #108, San Diego, CA 92111",
    googleSearchQuery:
      "Yokohama Yakitori Koubou 3904 Convoy St #108 San Diego CA 92111",
    bestMenuItems: ["Chicken Thigh Skewers", "Pork Belly Skewers", "Gyoza"],
  },
  {
    id: "din-tai-fung",
    name: "Din Tai Fung",
    cuisines: ["Cheap Eats"],
    priceLevel: 3,
    rating: 4.6,
    distanceFromUCSD: 0.9,
    budgetScore: 4,
    overallImpression:
      "Soup dumplings and noodles at Westfield UTC — a splurge-worthy spot for celebrating or impressing visitors.",
    neighborhood: "UTC",
    address: "4301 La Jolla Village Drive, Suite 2000, San Diego, CA 92122",
    googleSearchQuery:
      "Din Tai Fung 4301 La Jolla Village Drive Suite 2000 San Diego CA 92122",
    bestMenuItems: ["Pork Xiao Long Bao", "Cucumber Salad", "Chicken Dumplings"],
  },
  {
    id: "board-and-brew-utc",
    name: "Board & Brew",
    cuisines: ["Cafes", "Cheap Eats"],
    priceLevel: 2,
    rating: 4.3,
    distanceFromUCSD: 0.9,
    budgetScore: 7,
    overallImpression:
      "Hearty sandwiches and secret sauce at UTC — solid lunch between classes or a casual study break.",
    neighborhood: "UTC",
    address: "4577 La Jolla Village Drive, Suite 1232, San Diego, CA 92122",
    googleSearchQuery:
      "Board and Brew 4577 La Jolla Village Drive Suite 1232 San Diego CA 92122",
    bestMenuItems: ["Turkey Avocado Sandwich", "Italian Sub", "Secret Sauce on the Side"],
  },
  {
    id: "tajima-ramen-convoy",
    name: "Tajima Ramen Convoy",
    cuisines: ["Cheap Eats", "Korean"],
    priceLevel: 2,
    rating: 4.5,
    distanceFromUCSD: 2.0,
    budgetScore: 6,
    overallImpression:
      "Convoy's go-to ramen spot with rich broths and izakaya bites — perfect for a cold night or post-finals feast.",
    neighborhood: "Convoy District",
    address: "4681 Convoy Street, San Diego, CA 92111",
    googleSearchQuery:
      "Tajima Ramen 4681 Convoy Street San Diego CA 92111",
    bestMenuItems: ["Tonkotsu Ramen", "Spicy Sesame Ramen", "Takoyaki"],
  },
  {
    id: "the-taco-stand",
    name: "The Taco Stand",
    cuisines: ["Mexican", "Cheap Eats"],
    priceLevel: 2,
    rating: 4.6,
    distanceFromUCSD: 1.1,
    budgetScore: 7,
    overallImpression:
      "Baja-style tacos with handmade tortillas — one of the best Mexican spots in La Jolla, always packed for a reason.",
    neighborhood: "La Jolla",
    address: "621 Pearl Street, La Jolla, CA 92037",
    googleSearchQuery:
      "The Taco Stand 621 Pearl Street La Jolla CA 92037",
    bestMenuItems: ["Carne Asada Taco", "Surf & Turf Burrito", "Guacamole"],
  },
  {
    id: "regents-pizzeria",
    name: "Regents Pizzeria",
    cuisines: ["Mediterranean"],
    priceLevel: 2,
    rating: 4.5,
    distanceFromUCSD: 0.5,
    budgetScore: 6,
    overallImpression:
      "Chicago-style and thin-crust pizza steps from UTC — great for sharing with roommates after a long week.",
    neighborhood: "La Jolla Village",
    address: "4150 Regents Park Row, Suite 100, La Jolla, CA 92037",
    googleSearchQuery:
      "Regents Pizzeria 4150 Regents Park Row Suite 100 La Jolla CA 92037",
    bestMenuItems: ["Chicago Deep Dish", "Margherita Thin Crust", "Meatball Sub"],
  },
  {
    id: "aaharn-thai",
    name: "Aaharn Thai",
    cuisines: ["Thai"],
    priceLevel: 2,
    rating: 4.1,
    distanceFromUCSD: 1.0,
    budgetScore: 7,
    overallImpression:
      "Cozy University City Thai spot with generous portions — kao soi and pad see ew are student favorites.",
    neighborhood: "University City",
    address: "3324 Governor Drive, San Diego, CA 92122",
    googleSearchQuery:
      "Aaharn Thai 3324 Governor Drive San Diego CA 92122",
    bestMenuItems: ["Kao Soi", "Pad See Ew", "Drunken Noodles"],
  },
  {
    id: "urban-plates",
    name: "Urban Plates",
    cuisines: ["Mediterranean", "Cafes"],
    priceLevel: 2,
    rating: 4.8,
    distanceFromUCSD: 0.8,
    budgetScore: 5,
    overallImpression:
      "Fresh salads, bowls, and plates made from scratch — the healthier pick when you want something filling near campus.",
    neighborhood: "La Jolla Village",
    address: "8707 Villa La Jolla Drive, La Jolla, CA 92037",
    googleSearchQuery:
      "Urban Plates 8707 Villa La Jolla Drive La Jolla CA 92037",
    bestMenuItems: ["Grass-Fed Steak Plate", "Harvest Salad", "Pesto Chicken Sandwich"],
  },
  {
    id: "harrys-coffee-shop",
    name: "Harry's Coffee Shop",
    cuisines: ["Cheap Eats", "Cafes"],
    priceLevel: 2,
    rating: 4.6,
    distanceFromUCSD: 1.3,
    budgetScore: 6,
    overallImpression:
      "A La Jolla institution since 1960 — classic diner breakfasts, burgers, and milkshakes a short drive from campus.",
    neighborhood: "La Jolla",
    address: "7545 Girard Avenue, La Jolla, CA 92037",
    googleSearchQuery:
      "Harry's Coffee Shop 7545 Girard Avenue La Jolla CA 92037",
    bestMenuItems: ["California Breakfast", "Harry's Burger", "Chocolate Milkshake"],
  },
];
