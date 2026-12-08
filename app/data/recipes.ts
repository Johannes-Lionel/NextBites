export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  color: string;
  description: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    color: "#f5e6d6",
    description: "A crisp, cheesy classic topped with sweet tomatoes and fresh basil.",
    ingredients: ["Pizza dough", "Crushed tomatoes", "Mozzarella", "Fresh basil"],
    steps: [
      "Heat the oven to 475°F (245°C) and stretch the dough onto a baking sheet.",
      "Spread on crushed tomatoes and add torn mozzarella.",
      "Bake until the crust is golden and the cheese is bubbling, then finish with basil.",
    ],
  },
  {
    id: "avocado-toast",
    title: "Avocado Toast",
    emoji: "🥑",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "American",
    color: "#e5eddc",
    description: "Creamy avocado, a squeeze of lemon, and a little chili on crisp toast.",
    ingredients: ["Sourdough bread", "Ripe avocado", "Lemon", "Chili flakes"],
    steps: [
      "Toast the bread until crisp.",
      "Mash the avocado with lemon juice and a pinch of salt.",
      "Spread over the toast and finish with chili flakes.",
    ],
  },
  {
    id: "ramen-bowl",
    title: "Ginger Miso Ramen",
    emoji: "🍜",
    minutes: 30,
    difficulty: "Medium",
    cuisine: "Japanese",
    color: "#f1e4d3",
    description: "A cozy bowl of noodles in a ginger-miso broth with fresh vegetables.",
    ingredients: ["Ramen noodles", "White miso", "Fresh ginger", "Baby spinach"],
    steps: [
      "Simmer grated ginger in vegetable broth for five minutes.",
      "Whisk in miso, then add the noodles and cook until tender.",
      "Stir in spinach until wilted and serve hot.",
    ],
  },
  {
    id: "berry-pancakes",
    title: "Berry Pancakes",
    emoji: "🥞",
    minutes: 20,
    difficulty: "Easy",
    cuisine: "American",
    color: "#f2e3e3",
    description: "Fluffy golden pancakes folded with juicy berries for an easy breakfast.",
    ingredients: ["All-purpose flour", "Milk", "Egg", "Mixed berries"],
    steps: [
      "Whisk the flour, milk, and egg into a smooth batter.",
      "Pour small rounds into a warm, lightly greased pan.",
      "Scatter berries over each pancake, flip when bubbles appear, and cook until golden.",
    ],
  },
  {
    id: "green-curry",
    title: "Green Garden Curry",
    emoji: "🍛",
    minutes: 40,
    difficulty: "Medium",
    cuisine: "Thai",
    color: "#e6ebd9",
    description: "A fragrant green curry with tender vegetables and creamy coconut milk.",
    ingredients: ["Green curry paste", "Coconut milk", "Mixed vegetables", "Jasmine rice"],
    steps: [
      "Warm the curry paste in a saucepan until fragrant.",
      "Pour in coconut milk and add the vegetables.",
      "Simmer until tender and serve with steamed jasmine rice.",
    ],
  },
  {
    id: "lemon-pasta",
    title: "Creamy Lemon Pasta",
    emoji: "🍝",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Italian",
    color: "#f5edcf",
    description: "Silky pasta brightened with fresh lemon, cream, and Parmesan.",
    ingredients: ["Pasta", "Lemon", "Cream", "Parmesan"],
    steps: [
      "Boil the pasta in salted water until just tender.",
      "Warm cream with lemon zest and a squeeze of juice.",
      "Toss with the drained pasta, Parmesan, and a splash of pasta water.",
    ],
  },
  {
    id: "chocolate-cake",
    title: "Chocolate Cake",
    emoji: "🍰",
    minutes: 55,
    difficulty: "Hard",
    cuisine: "French",
    color: "#eee0d5",
    description: "A rich, tender chocolate cake made for sharing a little something sweet.",
    ingredients: ["All-purpose flour", "Cocoa powder", "Sugar", "Eggs"],
    steps: [
      "Heat the oven to 350°F (175°C) and prepare a round cake pan.",
      "Whisk the dry ingredients, then mix in the eggs and wet ingredients until smooth.",
      "Bake until a tester comes out clean and let the cake cool before serving.",
    ],
  },
  {
    id: "summer-salad",
    title: "Summer Garden Salad",
    emoji: "🥗",
    minutes: 15,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    color: "#e6eedf",
    description: "A fresh mix of garden greens, crunchy vegetables, and lemon dressing.",
    ingredients: ["Mixed greens", "Cherry tomatoes", "Cucumber", "Lemon"],
    steps: [
      "Wash and dry the greens, then add them to a serving bowl.",
      "Halve the tomatoes and slice the cucumber before adding them to the bowl.",
      "Dress with lemon juice, olive oil, salt, and pepper just before serving.",
    ],
  },
];

export function getRecipe(id: string) {
  return recipes.find((recipe) => recipe.id === id);
}
