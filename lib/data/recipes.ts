import type { Recipe } from "@/lib/types/recipe";

export const recipes: Recipe[] = [
  {
    id: "rice-bowl-egg-veggies",
    name: "Rice bowl with egg and frozen veggies",
    costPerServing: 2.0,
    ingredients: [
      "1 cup cooked rice",
      "1 egg",
      "1 cup frozen mixed vegetables",
      "1 tbsp soy sauce",
      "Sesame oil or cooking spray",
    ],
    instructions: [
      "Microwave frozen veggies with a splash of water until hot.",
      "Fry or microwave the egg until set.",
      "Layer rice, veggies, and egg in a bowl. Drizzle with soy sauce.",
    ],
    tags: ["high protein", "microwave", "5 ingredients"],
  },
  {
    id: "bean-cheese-quesadilla",
    name: "Bean and cheese quesadilla",
    costPerServing: 1.5,
    ingredients: [
      "1 large flour tortilla",
      "1/2 cup canned black beans, drained",
      "1/4 cup shredded cheese",
      "2 tbsp salsa",
      "Pinch of cumin (optional)",
    ],
    instructions: [
      "Mash beans slightly and spread over half the tortilla.",
      "Top with cheese, fold tortilla in half.",
      "Cook in a pan or microwave until cheese melts, then cut and serve with salsa.",
    ],
    tags: ["vegetarian", "microwave", "5 ingredients"],
  },
  {
    id: "greek-yogurt-chicken-wrap",
    name: "Greek yogurt chicken wrap",
    costPerServing: 3.0,
    ingredients: [
      "1 large tortilla or wrap",
      "3 oz cooked chicken (rotisserie or canned)",
      "2 tbsp plain Greek yogurt",
      "Handful of lettuce or spinach",
      "Salt, pepper, and garlic powder",
    ],
    instructions: [
      "Mix Greek yogurt with a pinch of garlic powder, salt, and pepper.",
      "Layer chicken and greens on the tortilla, then add the yogurt sauce.",
      "Roll tightly and slice in half.",
    ],
    tags: ["high protein", "no cook", "5 ingredients"],
  },
  {
    id: "tuna-rice-bowl",
    name: "Tuna rice bowl",
    costPerServing: 2.25,
    ingredients: [
      "1 cup cooked rice",
      "1 can tuna, drained",
      "1 tbsp mayo or Greek yogurt",
      "1 tsp soy sauce",
      "Sliced cucumber or green onion (optional)",
    ],
    instructions: [
      "Mix tuna with mayo and soy sauce in a small bowl.",
      "Spoon rice into a bowl and top with the tuna mixture.",
      "Add cucumber or green onion if you have them.",
    ],
    tags: ["high protein", "no cook", "5 ingredients"],
  },
  {
    id: "oatmeal-banana-pb",
    name: "Oatmeal with banana and peanut butter",
    costPerServing: 1.25,
    ingredients: [
      "1/2 cup rolled oats",
      "1 cup water or milk",
      "1 banana, sliced",
      "1 tbsp peanut butter",
      "Pinch of cinnamon (optional)",
    ],
    instructions: [
      "Cook oats with water or milk in the microwave for 2–3 minutes.",
      "Stir in peanut butter while the oatmeal is still hot.",
      "Top with banana slices and cinnamon.",
    ],
    tags: ["vegetarian", "microwave", "5 ingredients"],
  },
  {
    id: "spinach-egg-sandwich",
    name: "Spinach egg sandwich",
    costPerServing: 2.5,
    ingredients: [
      "2 slices bread or 1 bagel",
      "2 eggs",
      "Handful of fresh spinach",
      "1 slice cheese (optional)",
      "Butter or cooking spray",
    ],
    instructions: [
      "Scramble eggs in a pan with spinach until just wilted.",
      "Toast bread and add cheese if using.",
      "Pile eggs onto bread, close sandwich, and serve warm.",
    ],
    tags: ["high protein", "vegetarian"],
  },
];
