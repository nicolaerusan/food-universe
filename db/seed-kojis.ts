import { Database } from "bun:sqlite";

interface FoodItem {
  category: string;
  name: string;
  description: string;
  price: number;
  sizeVariant: string | null;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  vegetarian: boolean;
  vegan: boolean;
  glutenFree: boolean;
}

interface DrinkItem {
  category: string;
  name: string;
  description: string;
  price: number;
  sizeVariant: string | null;
  calories: number;
}

export function seedKojis(db: Database) {
  // Insert restaurant
  const insertRestaurant = db.prepare(`
    INSERT INTO restaurants (name, location, cuisine_type, website_url, menu_pdf_path, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  insertRestaurant.run(
    "Koji's",
    "Santa Teresa, Costa Rica",
    "Japanese",
    "https://www.kojisrestaurant.com",
    "kojis_menu_2026.pdf",
    "Japanese Food & Bar. Prices in CRC (Costa Rican Colones). Tax 13% and service fee 10% not included."
  );
  const restaurantId = Number(db.query("SELECT last_insert_rowid() as id").get()!.id);

  // Categories
  const categories = [
    ["Appetizers", 1], ["Sashimi & Nigiri", 2], ["Salads", 3], ["Handrolls", 4],
    ["Bowls", 5], ["Bento Box", 6], ["Grilled & Sauteed", 7], ["Noodles", 8],
    ["Tempura", 9], ["Fried Rice", 10], ["Meat", 11], ["Sushi Rolls", 12],
    ["Desserts", 13], ["Cocktails", 14], ["Soft Drinks", 15], ["Draft Beer", 16],
    ["Beer Bottles", 17], ["Coffee & Tea", 18], ["Red Wine", 19],
    ["Rose & Orange Wine", 20], ["White Wine", 21], ["Sparkling Wine", 22],
    ["Sake", 23], ["Liquors", 24],
  ] as const;

  const catIds: Record<string, number> = {};
  const insertCat = db.prepare(
    "INSERT INTO menu_categories (restaurant_id, name, sort_order) VALUES (?, ?, ?)"
  );
  for (const [name, order] of categories) {
    insertCat.run(restaurantId, name, order);
    catIds[name] = Number(db.query("SELECT last_insert_rowid() as id").get()!.id);
  }

  // ─── FOOD ITEMS ───
  const foodItems: FoodItem[] = [
    // APPETIZERS
    { category: "Appetizers", name: "Edamame", description: "Steamed soybeans", price: 3000, sizeVariant: null, calories: 190, protein: 17, carbs: 13, fat: 8, fiber: 8, vegetarian: true, vegan: true, glutenFree: true },
    { category: "Appetizers", name: "Rice", description: "Steamed white rice", price: 1500, sizeVariant: null, calories: 240, protein: 5, carbs: 53, fat: 0.5, fiber: 0.6, vegetarian: true, vegan: true, glutenFree: true },
    { category: "Appetizers", name: "Kimchi", description: "Fermented vegetables", price: 2000, sizeVariant: null, calories: 30, protein: 2, carbs: 4, fat: 0.5, fiber: 2, vegetarian: true, vegan: true, glutenFree: true },
    { category: "Appetizers", name: "Onigiri w/ Trout", description: "Rice ball with trout filling", price: 2000, sizeVariant: null, calories: 220, protein: 10, carbs: 35, fat: 4, fiber: 0.5, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Appetizers", name: "Miso Soup", description: "Traditional miso soup", price: 3000, sizeVariant: null, calories: 75, protein: 5, carbs: 7, fat: 3, fiber: 1, vegetarian: true, vegan: false, glutenFree: true },
    { category: "Appetizers", name: "Spicy Sesame Tuna", description: "Raw pieces of tuna with spiced sesame sauce", price: 5800, sizeVariant: null, calories: 220, protein: 28, carbs: 5, fat: 10, fiber: 1, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Appetizers", name: "Tuna Tataki", description: "Thin slices of seared tuna with Ponzu, ginger, red & green onions", price: 5800, sizeVariant: null, calories: 200, protein: 30, carbs: 4, fat: 7, fiber: 0.5, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Appetizers", name: "Carpaccio - Red Snapper", description: "Red snapper with Ponzu", price: 5800, sizeVariant: null, calories: 150, protein: 25, carbs: 3, fat: 4, fiber: 0, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Appetizers", name: "Carpaccio - Tuna", description: "Tuna with arugula", price: 5800, sizeVariant: null, calories: 170, protein: 28, carbs: 2, fat: 5, fiber: 0.5, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Appetizers", name: "Tuna Tartare", description: "Red and green onion, avocado, arugula, lemon juice", price: 6800, sizeVariant: null, calories: 280, protein: 26, carbs: 8, fat: 16, fiber: 3, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Appetizers", name: "Pork Gyozas", description: "5 pieces of homemade pork gyoza", price: 6500, sizeVariant: "5 pcs", calories: 350, protein: 15, carbs: 30, fat: 18, fiber: 1, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Appetizers", name: "Chicken Katsu", description: "Chicken cutlets fried with panko", price: 5800, sizeVariant: null, calories: 420, protein: 30, carbs: 25, fat: 22, fiber: 1, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Appetizers", name: "Chicken Skewer", description: "Breaded with panko and fried, with onions", price: 4000, sizeVariant: null, calories: 280, protein: 20, carbs: 15, fat: 14, fiber: 0.5, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Appetizers", name: "Veggie Curry Korokke", description: "Sweet potato, veggies & curry Japanese-style croquette with mushroom & tomato sauce", price: 3000, sizeVariant: "1 pc", calories: 180, protein: 3, carbs: 22, fat: 9, fiber: 2, vegetarian: true, vegan: true, glutenFree: false },
    { category: "Appetizers", name: "Chicken Karaage", description: "Japanese-style fried chicken", price: 5800, sizeVariant: null, calories: 400, protein: 28, carbs: 18, fat: 24, fiber: 0.5, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Appetizers", name: "Fish Karaage", description: "Japanese-style fried fish", price: 5800, sizeVariant: null, calories: 380, protein: 25, carbs: 18, fat: 22, fiber: 0.5, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Appetizers", name: "Fried Chicken Breast", description: "With Spicy Sweet Aromatic Sauce", price: 6800, sizeVariant: null, calories: 480, protein: 35, carbs: 20, fat: 28, fiber: 0.5, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Appetizers", name: "Spring Rolls - Veggie", description: "Fresh paper rice rolls with cashew, mint & cilantro sauce", price: 4000, sizeVariant: null, calories: 180, protein: 4, carbs: 28, fat: 6, fiber: 2, vegetarian: true, vegan: true, glutenFree: true },
    { category: "Appetizers", name: "Spring Rolls - Seared Tuna", description: "Fresh paper rice rolls with cashew, mint & cilantro sauce", price: 5000, sizeVariant: null, calories: 240, protein: 18, carbs: 28, fat: 6, fiber: 1, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Appetizers", name: "Spring Rolls - Shrimp", description: "Fresh paper rice rolls with cashew, mint & cilantro sauce", price: 6000, sizeVariant: null, calories: 230, protein: 16, carbs: 28, fat: 5, fiber: 1, vegetarian: false, vegan: false, glutenFree: true },

    // SASHIMI & NIGIRI
    { category: "Sashimi & Nigiri", name: "Sashimi", description: "Mixed sashimi", price: 5500, sizeVariant: "5 pcs", calories: 180, protein: 30, carbs: 0, fat: 5, fiber: 0, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Sashimi & Nigiri", name: "Mixed Sashimi (5 pcs)", description: "Assorted sashimi", price: 5500, sizeVariant: "5 pcs", calories: 180, protein: 30, carbs: 0, fat: 5, fiber: 0, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Sashimi & Nigiri", name: "Mixed Sashimi (6 pcs)", description: "Assorted sashimi", price: 6500, sizeVariant: "6 pcs", calories: 215, protein: 36, carbs: 0, fat: 6, fiber: 0, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Sashimi & Nigiri", name: "Mixed Sashimi (9 pcs)", description: "Assorted sashimi", price: 9000, sizeVariant: "9 pcs", calories: 325, protein: 54, carbs: 0, fat: 9, fiber: 0, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Sashimi & Nigiri", name: "Mixed Sashimi (12 pcs)", description: "Assorted sashimi", price: 12000, sizeVariant: "12 pcs", calories: 430, protein: 72, carbs: 0, fat: 12, fiber: 0, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Sashimi & Nigiri", name: "Nigiri (2 pcs)", description: "2 pieces of nigiri", price: 3800, sizeVariant: "2 pcs", calories: 130, protein: 10, carbs: 16, fat: 2, fiber: 0, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sashimi & Nigiri", name: "Shrimp Nigiri (2 pcs)", description: "2 pieces of shrimp nigiri", price: 4400, sizeVariant: "2 pcs", calories: 120, protein: 10, carbs: 16, fat: 1.5, fiber: 0, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sashimi & Nigiri", name: "Eel Nigiri", description: "Eel nigiri with wasabi", price: 5500, sizeVariant: null, calories: 180, protein: 12, carbs: 16, fat: 8, fiber: 0, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sashimi & Nigiri", name: "Mixed Nigiri Chef's Selection (5 pcs)", description: "Assorted nigiri with today's fresh fish", price: 8000, sizeVariant: "5 pcs", calories: 325, protein: 25, carbs: 40, fat: 8, fiber: 0, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sashimi & Nigiri", name: "Mixed Nigiri Chef's Selection (6 pcs)", description: "Assorted nigiri with today's fresh fish", price: 9500, sizeVariant: "6 pcs", calories: 390, protein: 30, carbs: 48, fat: 10, fiber: 0, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sashimi & Nigiri", name: "Mixed Nigiri Chef's Selection (7 pcs)", description: "Assorted nigiri with today's fresh fish", price: 12000, sizeVariant: "7 pcs", calories: 455, protein: 35, carbs: 56, fat: 11, fiber: 0, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sashimi & Nigiri", name: "Mixed Nigiri Chef's Selection (8 pcs)", description: "Assorted nigiri with today's fresh fish", price: 13500, sizeVariant: "8 pcs", calories: 520, protein: 40, carbs: 64, fat: 13, fiber: 0, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sashimi & Nigiri", name: "Mixed Nigiri Chef's Selection (9 pcs)", description: "Assorted nigiri with today's fresh fish", price: 15000, sizeVariant: "9 pcs", calories: 585, protein: 45, carbs: 72, fat: 15, fiber: 0, vegetarian: false, vegan: false, glutenFree: false },

    // SALADS
    { category: "Salads", name: "Green Salad", description: "Fresh greens & veggies from garden with ginger dressing", price: 5000, sizeVariant: null, calories: 120, protein: 3, carbs: 10, fat: 8, fiber: 3, vegetarian: true, vegan: true, glutenFree: true },
    { category: "Salads", name: "Okra Sashimi Salad", description: "Fish sashimi with fresh greens & veggies with basil sauce", price: 7500, sizeVariant: null, calories: 250, protein: 22, carbs: 12, fat: 13, fiber: 3, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Salads", name: "Pacifico Salad", description: "Fresh greens with corn, parmesan, seaweed, crunchy wonton, rich sesame sauce", price: 6500, sizeVariant: null, calories: 320, protein: 10, carbs: 28, fat: 18, fiber: 4, vegetarian: true, vegan: false, glutenFree: false },

    // HANDROLLS
    { category: "Handrolls", name: "Spicy Tuna Handroll", description: "Spicy tuna handroll", price: 3800, sizeVariant: null, calories: 220, protein: 14, carbs: 25, fat: 7, fiber: 1, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Handrolls", name: "Vegan Spicy Tuna Handroll", description: "Vegan spicy tuna handroll", price: 3800, sizeVariant: null, calories: 200, protein: 6, carbs: 28, fat: 7, fiber: 2, vegetarian: true, vegan: true, glutenFree: false },
    { category: "Handrolls", name: "California Handroll", description: "California handroll", price: 4000, sizeVariant: null, calories: 240, protein: 10, carbs: 28, fat: 9, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Handrolls", name: "Trout Handroll", description: "Trout handroll", price: 4000, sizeVariant: null, calories: 230, protein: 14, carbs: 25, fat: 8, fiber: 1, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Handrolls", name: "Fish Tempura Handroll", description: "Fish tempura handroll", price: 4000, sizeVariant: null, calories: 290, protein: 12, carbs: 30, fat: 13, fiber: 1, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Handrolls", name: "Shrimp Tempura Handroll", description: "Shrimp tempura handroll", price: 5000, sizeVariant: null, calories: 300, protein: 12, carbs: 30, fat: 14, fiber: 1, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Handrolls", name: "Soft-Shell Crab Handroll", description: "Soft-shell crab handroll", price: 6000, sizeVariant: null, calories: 320, protein: 14, carbs: 28, fat: 16, fiber: 1, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Handrolls", name: "Eel Handroll", description: "Eel handroll", price: 6000, sizeVariant: null, calories: 280, protein: 12, carbs: 25, fat: 12, fiber: 1, vegetarian: false, vegan: false, glutenFree: false },

    // BOWLS
    { category: "Bowls", name: "Chirashi", description: "Japanese Poke Bowl. Chef's choice of raw fish, mushroom, eggs, with special soy sauce. Comes with miso soup and two small sides.", price: 15000, sizeVariant: null, calories: 650, protein: 40, carbs: 60, fat: 22, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },

    // BENTO BOX
    { category: "Bento Box", name: "Bento Box - Sukiyaki", description: "Wagyu & Angus beef simmered with vegetables. With 2 sides, miso soup, salad, and refillable rice.", price: 11500, sizeVariant: null, calories: 750, protein: 38, carbs: 65, fat: 32, fiber: 4, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Bento Box", name: "Bento Box - Ginger Pork", description: "Ginger pork with 2 sides, miso soup, salad, and refillable rice.", price: 11500, sizeVariant: null, calories: 720, protein: 35, carbs: 65, fat: 30, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Bento Box", name: "Bento Box - Grilled Fish", description: "Grilled fish with 2 sides, miso soup, salad, and refillable rice.", price: 11500, sizeVariant: null, calories: 580, protein: 35, carbs: 60, fat: 16, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Bento Box", name: "Bento Box - Chicken Teriyaki", description: "Chicken teriyaki with 2 sides, miso soup, salad, and refillable rice.", price: 11500, sizeVariant: null, calories: 680, protein: 38, carbs: 65, fat: 22, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Bento Box", name: "Bento Box - Chicken Karaage", description: "Japanese-style fried chicken with 2 sides, miso soup, salad, and refillable rice.", price: 11500, sizeVariant: null, calories: 750, protein: 35, carbs: 68, fat: 30, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Bento Box", name: "Bento Box - Fried Chicken Breast", description: "Fried chicken breast w/ spicy sweet aromatic sauce, 2 sides, miso soup, salad, and refillable rice.", price: 11500, sizeVariant: null, calories: 780, protein: 38, carbs: 68, fat: 32, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Bento Box", name: "Bento Box - Sashimi", description: "Chef's selection of fresh sashimi (~5 pcs) with 2 sides, miso soup, salad, and refillable rice.", price: 11500, sizeVariant: null, calories: 550, protein: 35, carbs: 58, fat: 12, fiber: 3, vegetarian: false, vegan: false, glutenFree: true },

    // GRILLED & SAUTEED
    { category: "Grilled & Sauteed", name: "Grilled Fish", description: "Grilled fish", price: 6800, sizeVariant: null, calories: 280, protein: 32, carbs: 2, fat: 14, fiber: 0, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Grilled & Sauteed", name: "Grilled Trout", description: "Grilled trout", price: 6800, sizeVariant: null, calories: 300, protein: 34, carbs: 0, fat: 16, fiber: 0, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Grilled & Sauteed", name: "Grilled Veggies", description: "Grilled vegetables", price: 6500, sizeVariant: null, calories: 180, protein: 5, carbs: 20, fat: 10, fiber: 5, vegetarian: true, vegan: true, glutenFree: true },
    { category: "Grilled & Sauteed", name: "Grilled Jumbo Shrimp", description: "5 pieces served with parmesan, garlic butter", price: 8500, sizeVariant: "5 pcs", calories: 350, protein: 30, carbs: 5, fat: 22, fiber: 0, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Grilled & Sauteed", name: "Whole Fried Red Snapper", description: "Whole fried red snapper", price: 12500, sizeVariant: null, calories: 550, protein: 50, carbs: 15, fat: 30, fiber: 0, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Grilled & Sauteed", name: "Fish Teriyaki", description: "Fish with teriyaki sauce", price: 5800, sizeVariant: null, calories: 320, protein: 28, carbs: 15, fat: 14, fiber: 0, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Grilled & Sauteed", name: "Chicken Teriyaki", description: "Chicken with teriyaki sauce", price: 5800, sizeVariant: null, calories: 350, protein: 30, carbs: 18, fat: 14, fiber: 0, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Grilled & Sauteed", name: "Ginger Pork", description: "Ginger pork", price: 9000, sizeVariant: null, calories: 450, protein: 35, carbs: 12, fat: 28, fiber: 1, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Grilled & Sauteed", name: "Sauteed Veggies", description: "Stir-fried seasonal vegetables with garlic and olive oil", price: 6500, sizeVariant: null, calories: 200, protein: 5, carbs: 18, fat: 12, fiber: 5, vegetarian: true, vegan: true, glutenFree: true },
    { category: "Grilled & Sauteed", name: "Sauteed Veggies with Pork", description: "Seasonal vegetables sauteed with garlic and olive oil, mixed with tender pork slices", price: 7500, sizeVariant: null, calories: 380, protein: 25, carbs: 18, fat: 22, fiber: 4, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Grilled & Sauteed", name: "Sauteed Veggies with Beef", description: "Seasonal vegetables sauteed with garlic and olive oil, served with premium beef slices", price: 9000, sizeVariant: null, calories: 420, protein: 30, carbs: 18, fat: 26, fiber: 4, vegetarian: false, vegan: false, glutenFree: true },

    // NOODLES
    { category: "Noodles", name: "Soba or Udon (Plain)", description: "Hot or cold soba or udon noodles", price: 5000, sizeVariant: null, calories: 350, protein: 12, carbs: 65, fat: 2, fiber: 3, vegetarian: true, vegan: true, glutenFree: false },
    { category: "Noodles", name: "Soba/Udon w/ Steamed Veggies", description: "With steamed vegetables", price: 6000, sizeVariant: null, calories: 400, protein: 14, carbs: 68, fat: 5, fiber: 5, vegetarian: true, vegan: true, glutenFree: false },
    { category: "Noodles", name: "Soba/Udon w/ Veggie Tempura", description: "With veggie tempura", price: 7000, sizeVariant: null, calories: 500, protein: 14, carbs: 72, fat: 16, fiber: 4, vegetarian: true, vegan: true, glutenFree: false },
    { category: "Noodles", name: "Soba/Udon w/ Pork", description: "With pork", price: 8000, sizeVariant: null, calories: 520, protein: 28, carbs: 65, fat: 16, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Noodles", name: "Soba/Udon w/ Beef", description: "With beef", price: 9000, sizeVariant: null, calories: 550, protein: 32, carbs: 65, fat: 18, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Noodles", name: "Soba/Udon w/ Mix Tempura", description: "With mixed tempura", price: 9000, sizeVariant: null, calories: 580, protein: 22, carbs: 72, fat: 22, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Noodles", name: "Spicy Miso Kimchi Udon - Pork", description: "Spicy miso kimchi udon with pork", price: 10000, sizeVariant: null, calories: 580, protein: 30, carbs: 68, fat: 20, fiber: 4, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Noodles", name: "Spicy Miso Kimchi Udon - Seafood", description: "Spicy miso kimchi udon with seafood", price: 11000, sizeVariant: null, calories: 520, protein: 32, carbs: 68, fat: 14, fiber: 4, vegetarian: false, vegan: false, glutenFree: false },

    // TEMPURA
    { category: "Tempura", name: "Veggie Tempura", description: "Vegetable tempura", price: 5800, sizeVariant: null, calories: 350, protein: 6, carbs: 35, fat: 20, fiber: 4, vegetarian: true, vegan: true, glutenFree: false },
    { category: "Tempura", name: "Fish Tempura", description: "Fish tempura", price: 6500, sizeVariant: null, calories: 400, protein: 22, carbs: 30, fat: 22, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Tempura", name: "Shrimp Tempura", description: "Shrimp tempura", price: 8500, sizeVariant: null, calories: 380, protein: 20, carbs: 28, fat: 22, fiber: 1, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Tempura", name: "Mixed Tempura", description: "Veggie, fish & shrimp tempura", price: 10000, sizeVariant: null, calories: 520, protein: 24, carbs: 38, fat: 30, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },

    // FRIED RICE
    { category: "Fried Rice", name: "Fried Rice - Seafood", description: "Seafood fried rice", price: 8500, sizeVariant: null, calories: 550, protein: 25, carbs: 65, fat: 18, fiber: 2, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Fried Rice", name: "Fried Rice - Trout", description: "Trout fried rice", price: 7500, sizeVariant: null, calories: 520, protein: 24, carbs: 65, fat: 16, fiber: 2, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Fried Rice", name: "Fried Rice - Pork", description: "Pork fried rice", price: 7500, sizeVariant: null, calories: 560, protein: 25, carbs: 65, fat: 20, fiber: 2, vegetarian: false, vegan: false, glutenFree: true },
    { category: "Fried Rice", name: "Fried Rice - Chicken", description: "Chicken fried rice", price: 7500, sizeVariant: null, calories: 530, protein: 26, carbs: 65, fat: 16, fiber: 2, vegetarian: false, vegan: false, glutenFree: true },

    // MEAT
    { category: "Meat", name: "Sukiyaki", description: "Thinly sliced beef cooked with veggies and ginger sauce", price: 11000, sizeVariant: null, calories: 550, protein: 35, carbs: 25, fat: 32, fiber: 3, vegetarian: false, vegan: false, glutenFree: true },

    // SUSHI ROLLS
    { category: "Sushi Rolls", name: "Tuna Maki", description: "Fresh tuna maki roll", price: 3500, sizeVariant: null, calories: 200, protein: 14, carbs: 28, fat: 3, fiber: 1, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Spicy Tuna Roll", description: "Spicy tuna, avocado, cucumber", price: 4500, sizeVariant: null, calories: 290, protein: 16, carbs: 32, fat: 10, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Vegan Spicy Tuna Roll", description: "Vegan spicy tuna, avocado and cucumber", price: 6000, sizeVariant: null, calories: 270, protein: 8, carbs: 35, fat: 10, fiber: 3, vegetarian: true, vegan: true, glutenFree: false },
    { category: "Sushi Rolls", name: "California Roll", description: "Shrimp, avocado and cucumber", price: 6000, sizeVariant: null, calories: 310, protein: 12, carbs: 35, fat: 12, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Veggie Roll", description: "Portobello mushroom, palm, arugula, asparagus, cucumber topped with avocado", price: 7000, sizeVariant: null, calories: 260, protein: 6, carbs: 35, fat: 10, fiber: 4, vegetarian: true, vegan: true, glutenFree: false },
    { category: "Sushi Rolls", name: "Veggie Crunch Roll", description: "Portobello mushroom, palm, arugula, asparagus, cucumber, cashew cheese, crunchies topped with avocado", price: 8000, sizeVariant: null, calories: 340, protein: 8, carbs: 38, fat: 16, fiber: 4, vegetarian: true, vegan: true, glutenFree: false },
    { category: "Sushi Rolls", name: "Red Snapper Roll", description: "Spicy tuna, avocado, cucumber, topped w/red snapper & jalapeno", price: 8500, sizeVariant: null, calories: 340, protein: 22, carbs: 32, fat: 12, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Milasun Roll", description: "Spicy tuna, tomato, cilantro, cucumber topped with avocado & jalapeno", price: 7500, sizeVariant: null, calories: 300, protein: 16, carbs: 32, fat: 12, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Smoked Fish Roll", description: "Smoked trout, goat cheese & arugula, topped with avocado", price: 8500, sizeVariant: null, calories: 380, protein: 18, carbs: 30, fat: 20, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Caterpillar Roll", description: "Eel, shrimp, cucumber, topped with avocado & eel sauce", price: 8500, sizeVariant: null, calories: 400, protein: 18, carbs: 35, fat: 18, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Rainbow Roll", description: "Shrimp, avocado, cucumber, topped with shrimp, red snapper & tuna", price: 9800, sizeVariant: null, calories: 380, protein: 24, carbs: 32, fat: 14, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Spicy Rainbow Roll", description: "Spicy version of rainbow roll", price: 9800, sizeVariant: null, calories: 400, protein: 24, carbs: 32, fat: 16, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Hawaiian Roll", description: "Shrimp, avocado, cucumber, topped with tuna", price: 9800, sizeVariant: null, calories: 370, protein: 24, carbs: 32, fat: 13, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Shrimp Tempura Roll", description: "Shrimp tempura, avocado with soy paper & eel sauce", price: 9500, sizeVariant: null, calories: 420, protein: 16, carbs: 38, fat: 20, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Crunch Roll", description: "Shrimp tempura, shrimp, avocado with crunchies & eel sauce", price: 9500, sizeVariant: null, calories: 450, protein: 18, carbs: 38, fat: 22, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Tropical Trout Roll", description: "Mango, cucumber, avocado, capers, topped with seared tuna and fried onion", price: 9800, sizeVariant: null, calories: 390, protein: 20, carbs: 38, fat: 14, fiber: 3, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Koji Roll", description: "Shrimp tempura, shrimp, avocado, spicy tuna & Koji's special sauce", price: 11000, sizeVariant: null, calories: 480, protein: 22, carbs: 38, fat: 24, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Tataki Roll", description: "Shrimp, spicy tuna, avocado, cucumber, topped with tuna tataki, ginger, red onions & ponzu sauce", price: 11000, sizeVariant: null, calories: 420, protein: 26, carbs: 35, fat: 16, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Hermosa Roll", description: "Shrimp tempura, spicy tuna, avocado topped with red snapper, ginger, red onions & ponzu sauce", price: 11000, sizeVariant: null, calories: 440, protein: 24, carbs: 36, fat: 18, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },
    { category: "Sushi Rolls", name: "Soft-Shell Crab Roll", description: "Fried crab, shrimp, avocado with soy paper & spicy mayo", price: 11000, sizeVariant: null, calories: 460, protein: 20, carbs: 34, fat: 24, fiber: 2, vegetarian: false, vegan: false, glutenFree: false },

    // DESSERTS
    { category: "Desserts", name: "Mochi", description: "Choose between matcha, strawberry & chocolate", price: 3500, sizeVariant: null, calories: 120, protein: 2, carbs: 26, fat: 1, fiber: 0, vegetarian: true, vegan: false, glutenFree: true },
    { category: "Desserts", name: "Vanilla Ice Cream", description: "Regular vanilla ice cream", price: 2500, sizeVariant: null, calories: 200, protein: 4, carbs: 24, fat: 10, fiber: 0, vegetarian: true, vegan: false, glutenFree: true },
    { category: "Desserts", name: "Vanilla Coconut Milk Ice Cream", description: "Coconut milk based vanilla", price: 3500, sizeVariant: null, calories: 220, protein: 2, carbs: 22, fat: 14, fiber: 0, vegetarian: true, vegan: true, glutenFree: true },
    { category: "Desserts", name: "Chocomint Ice Cream", description: "Coconut milk based chocomint", price: 4000, sizeVariant: null, calories: 240, protein: 2, carbs: 24, fat: 15, fiber: 1, vegetarian: true, vegan: true, glutenFree: true },
    { category: "Desserts", name: "Matcha Ice Cream", description: "Coconut milk based matcha", price: 4000, sizeVariant: null, calories: 220, protein: 2, carbs: 22, fat: 14, fiber: 0, vegetarian: true, vegan: true, glutenFree: true },
    { category: "Desserts", name: "Strawberry Yogurt Ice Cream", description: "Strawberry yogurt ice cream", price: 5500, sizeVariant: null, calories: 180, protein: 4, carbs: 28, fat: 6, fiber: 1, vegetarian: true, vegan: false, glutenFree: true },
    { category: "Desserts", name: "Churros", description: "Homemade cinnamon churros with dulce de leche sauce", price: 5500, sizeVariant: null, calories: 420, protein: 5, carbs: 52, fat: 22, fiber: 1, vegetarian: true, vegan: false, glutenFree: false },
    { category: "Desserts", name: "Dark Chocolate Cake", description: "Homemade, served with vanilla ice cream", price: 5500, sizeVariant: null, calories: 480, protein: 6, carbs: 55, fat: 26, fiber: 2, vegetarian: true, vegan: false, glutenFree: false },
    { category: "Desserts", name: "Coco Flan", description: "Made with organic coconut milk, served with seasonal fruit", price: 5500, sizeVariant: null, calories: 320, protein: 4, carbs: 38, fat: 16, fiber: 1, vegetarian: true, vegan: true, glutenFree: true },
    { category: "Desserts", name: "Banana Flambe", description: "Served with homemade vanilla ice cream", price: 6000, sizeVariant: null, calories: 380, protein: 4, carbs: 48, fat: 18, fiber: 2, vegetarian: true, vegan: false, glutenFree: true },
  ];

  const insertFood = db.prepare(`
    INSERT INTO menu_items (restaurant_id, category_id, name, description, price_local, size_variant,
      calories, protein_g, carbs_g, fat_g, fiber_g, is_vegetarian, is_vegan, is_gluten_free)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const item of foodItems) {
    insertFood.run(
      restaurantId, catIds[item.category], item.name, item.description,
      item.price, item.sizeVariant, item.calories, item.protein, item.carbs,
      item.fat, item.fiber, item.vegetarian ? 1 : 0, item.vegan ? 1 : 0, item.glutenFree ? 1 : 0
    );
  }

  // ─── DRINKS ───
  const drinkItems: DrinkItem[] = [
    // COCKTAILS
    { category: "Cocktails", name: "Tequila Honey Bee", description: "Tequila, lemon, honey", price: 4800, sizeVariant: null, calories: 180 },
    { category: "Cocktails", name: "Koji's Japanese Saketini", description: "Sake, Orange Gin, Orange bitters and Dry vermouth", price: 7500, sizeVariant: null, calories: 200 },
    { category: "Cocktails", name: "Honey & Smoke", description: "Mezcal, organic honey, fresh lime juice & homemade ginger beer with spicy salt rim", price: 8500, sizeVariant: null, calories: 220 },
    { category: "Cocktails", name: "Carajillo", description: "Licor 43, Espresso", price: 4500, sizeVariant: null, calories: 180 },
    { category: "Cocktails", name: "Margarita", description: "Tequila, Triple Sec, Lemon", price: 5400, sizeVariant: null, calories: 200 },
    { category: "Cocktails", name: "Mezcalita", description: "Mezcal, Triple Sec, fresh lime juice", price: 8500, sizeVariant: null, calories: 200 },
    { category: "Cocktails", name: "Mojito", description: "Rum, fresh mint leaves, organic sugar, lime juice and soda", price: 5400, sizeVariant: null, calories: 220 },
    { category: "Cocktails", name: "Dark & Stormy", description: "Rum & Homemade Ginger Beer", price: 5800, sizeVariant: null, calories: 200 },
    { category: "Cocktails", name: "Tierra del Fuego", description: "Mezcal, Ancho Reyes, Campari, Bitters", price: 9100, sizeVariant: null, calories: 190 },
    { category: "Cocktails", name: "Naked n Famous", description: "Mezcal, Chartreuse, Aperol, fresh lime juice", price: 9100, sizeVariant: null, calories: 210 },
    { category: "Cocktails", name: "El Diablito", description: "Mezcal, Creme de cassis, ginger, fresh lime juice & jalapeno", price: 9500, sizeVariant: null, calories: 210 },
    { category: "Cocktails", name: "Tyty's Brooklyn Fashioned", description: "Michter's bourbon, Amaro bitters, organic honey, lime", price: 9750, sizeVariant: null, calories: 200 },
    { category: "Cocktails", name: "Caipiroska", description: "Vodka, lime, sugar", price: 5800, sizeVariant: null, calories: 200 },
    { category: "Cocktails", name: "Aperol Spritz", description: "Classic Spritz with organic Cava & touch of soda", price: 6400, sizeVariant: null, calories: 180 },
    { category: "Cocktails", name: "Jungle Negroni", description: "Gin, Red Vermouth, Campari & dash of Bitters", price: 7400, sizeVariant: null, calories: 190 },
    { category: "Cocktails", name: "Basil Smash", description: "Gin, fresh basil, organic sugar, fresh lime juice", price: 7800, sizeVariant: null, calories: 200 },
    { category: "Cocktails", name: "Moscow Mule", description: "Vodka & Homemade Ginger Ale", price: 5800, sizeVariant: null, calories: 180 },
    { category: "Cocktails", name: "Mezcal Mule", description: "Mezcal & Homemade Ginger Beer", price: 7400, sizeVariant: null, calories: 190 },

    // SOFT DRINKS
    { category: "Soft Drinks", name: "Soda with Pink Salt & Lemon", description: "Glass", price: 1000, sizeVariant: "glass", calories: 5 },
    { category: "Soft Drinks", name: "Soda with Pink Salt & Lemon", description: "Bottle 750ml", price: 2000, sizeVariant: "750ml", calories: 10 },
    { category: "Soft Drinks", name: "Font Dor", description: "Natural Mineral Water 1L", price: 4500, sizeVariant: "1L", calories: 0 },
    { category: "Soft Drinks", name: "Vichy Catalan", description: "Natural Sparkling Water 1L", price: 5000, sizeVariant: "1L", calories: 0 },
    { category: "Soft Drinks", name: "Club Soda", description: "Club soda", price: 2200, sizeVariant: null, calories: 0 },
    { category: "Soft Drinks", name: "Ginger Ale", description: "Homemade ginger ale", price: 3800, sizeVariant: null, calories: 120 },
    { category: "Soft Drinks", name: "Ginger Beer", description: "Homemade ginger beer", price: 3800, sizeVariant: null, calories: 130 },
    { category: "Soft Drinks", name: "Lemonade", description: "Homemade w/ organic sugar", price: 2500, sizeVariant: null, calories: 100 },
    { category: "Soft Drinks", name: "Flavored Lemonade", description: "Mint, Ginger, Hibiscus or Passion Fruit", price: 3300, sizeVariant: null, calories: 110 },
    { category: "Soft Drinks", name: "Iced Tea", description: "Homemade Rooibos (caffeine & sugar free)", price: 3000, sizeVariant: null, calories: 5 },
    { category: "Soft Drinks", name: "Fresh Juice", description: "Hibiscus or Passion Fruit", price: 4000, sizeVariant: null, calories: 120 },
    { category: "Soft Drinks", name: "Coconut Water", description: "Natural coconut water", price: 2000, sizeVariant: null, calories: 45 },

    // DRAFT BEER
    { category: "Draft Beer", name: "Koji Kolsch (small)", description: "Crisp light ale with ginger accents, brewed with rice", price: 4000, sizeVariant: "small", calories: 150 },
    { category: "Draft Beer", name: "Koji Kolsch (large)", description: "Crisp light ale with ginger accents, brewed with rice", price: 5500, sizeVariant: "large", calories: 220 },
    { category: "Draft Beer", name: "Cariblanca (small)", description: "Blonde pale ale with American hops, fruit and citrus", price: 4000, sizeVariant: "small", calories: 160 },
    { category: "Draft Beer", name: "Cariblanca (large)", description: "Blonde pale ale with American hops, fruit and citrus", price: 5500, sizeVariant: "large", calories: 230 },
    { category: "Draft Beer", name: "Tierrosa (small)", description: "Low bitter easy session IPA", price: 4000, sizeVariant: "small", calories: 150 },
    { category: "Draft Beer", name: "Tierrosa (large)", description: "Low bitter easy session IPA", price: 5500, sizeVariant: "large", calories: 220 },

    // BEER BOTTLES
    { category: "Beer Bottles", name: "Pilsen", description: "Costa Rican lager", price: 2500, sizeVariant: null, calories: 140 },
    { category: "Beer Bottles", name: "Stella", description: "Stella Artois", price: 3500, sizeVariant: null, calories: 150 },
    { category: "Beer Bottles", name: "Asahi", description: "Light-bodied Japanese lager", price: 4000, sizeVariant: null, calories: 140 },
    { category: "Beer Bottles", name: "Free Damm", description: "Non-alcoholic beer", price: 4000, sizeVariant: null, calories: 65 },

    // COFFEE & TEA
    { category: "Coffee & Tea", name: "Assorted Organic Teas", description: "Fresh mint, ginger, rooibos, green or earl grey", price: 2500, sizeVariant: null, calories: 2 },
    { category: "Coffee & Tea", name: "Costa Rican Coffee", description: "Local coffee", price: 2500, sizeVariant: null, calories: 5 },

    // SAKE
    { category: "Sake", name: "Ozeki Small Sake", description: "Hot or Cold", price: 5000, sizeVariant: "small", calories: 180 },
    { category: "Sake", name: "Ozeki Large Sake", description: "Hot or Cold", price: 9000, sizeVariant: "large", calories: 360 },
    { category: "Sake", name: "Sho Chiku Bai Sake", description: "Traditional junmai sake", price: 12000, sizeVariant: "750ml", calories: 900 },
    { category: "Sake", name: "Shimizu No Mai - Pure Snow", description: "Unfiltered, ginger and Asian pear notes", price: 19500, sizeVariant: "300ml", calories: 420 },
    { category: "Sake", name: "Manotsuru Crane Karakuchi", description: "Koshiibuki rice polished to 65%", price: 26000, sizeVariant: "300ml", calories: 400 },
    { category: "Sake", name: "Manotsuru Bulzai Ginjo", description: "Rice polished to 55%, clean and smooth", price: 34000, sizeVariant: "300ml", calories: 390 },
    { category: "Sake", name: "Manotsuru Pure Bloom", description: "Rice polished to 60%, soft and floral", price: 34000, sizeVariant: "300ml", calories: 390 },
    { category: "Sake", name: "Shimizu No Mai - Pure Dawn", description: "Clear, well-structured, orange peel and pear notes", price: 45000, sizeVariant: "720ml", calories: 880 },
    { category: "Sake", name: "Shimizu No Mai - Pure Dusk", description: "Fresh, orange peel and Fuji apple", price: 58000, sizeVariant: "720ml", calories: 880 },
    { category: "Sake", name: "Shimizu No Mai - Pure Night", description: "35% polished Komachi rice, apples and honey", price: 130000, sizeVariant: "720ml", calories: 860 },
    { category: "Sake", name: "The Choya Black - On the Rocks", description: "Premium Japanese Umeshu (Plum Liqueur)", price: 6500, sizeVariant: null, calories: 160 },
    { category: "Sake", name: "The Choya Black - With Soda", description: "Premium Japanese Umeshu with soda", price: 7500, sizeVariant: null, calories: 170 },
  ];

  const insertDrink = db.prepare(`
    INSERT INTO menu_items (restaurant_id, category_id, name, description, price_local, size_variant,
      calories, protein_g, carbs_g, fat_g)
    VALUES (?, ?, ?, ?, ?, ?, ?, 0, 0, 0)
  `);

  for (const drink of drinkItems) {
    insertDrink.run(
      restaurantId, catIds[drink.category], drink.name, drink.description,
      drink.price, drink.sizeVariant, drink.calories
    );
  }

  // ─── FOOD REFERENCE DATA ───
  const referenceInsert = db.prepare(`
    INSERT OR IGNORE INTO food_reference (name, category, calories_per_100g, protein_per_100g,
      carbs_per_100g, fat_per_100g, fiber_per_100g)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const referenceFoods = [
    ["sushi rice", "grain", 130, 2.7, 28.7, 0.3, 0.4],
    ["tuna (raw)", "protein", 130, 28, 0, 1.3, 0],
    ["salmon (raw)", "protein", 127, 20, 0, 4.4, 0],
    ["shrimp", "protein", 85, 20, 0.2, 0.5, 0],
    ["avocado", "fat", 160, 2, 8.5, 15, 6.7],
    ["cucumber", "vegetable", 15, 0.7, 3.6, 0.1, 0.5],
    ["nori (seaweed)", "vegetable", 35, 6, 5, 0.3, 0.3],
    ["edamame", "protein", 122, 12, 9, 5, 5],
    ["white rice (cooked)", "grain", 130, 2.7, 28, 0.3, 0.4],
    ["pork belly", "protein", 518, 9, 0, 53, 0],
    ["pork loin", "protein", 143, 26, 0, 3.5, 0],
    ["chicken breast", "protein", 165, 31, 0, 3.6, 0],
    ["chicken thigh", "protein", 209, 26, 0, 10.9, 0],
    ["beef (lean)", "protein", 250, 26, 0, 15, 0],
    ["wagyu beef", "protein", 320, 22, 0, 25, 0],
    ["red snapper (raw)", "protein", 100, 20, 0, 1.3, 0],
    ["trout (raw)", "protein", 119, 20, 0, 3.5, 0],
    ["eel (unagi)", "protein", 184, 18, 0, 11, 0],
    ["soft-shell crab", "protein", 90, 16, 0, 2, 0],
    ["tempura batter", "other", 180, 4, 25, 7, 1],
    ["panko breadcrumbs", "other", 350, 10, 70, 2, 2],
    ["soy sauce", "sauce", 53, 8, 5, 0, 0],
    ["ponzu sauce", "sauce", 40, 3, 6, 0, 0],
    ["teriyaki sauce", "sauce", 89, 6, 16, 0, 0],
    ["spicy mayo", "sauce", 400, 1, 3, 42, 0],
    ["eel sauce", "sauce", 100, 2, 20, 0, 0],
    ["miso paste", "other", 199, 12, 26, 6, 5],
    ["gyoza wrapper", "grain", 290, 8, 58, 1.5, 2],
    ["tofu", "protein", 76, 8, 2, 4.8, 0.3],
    ["mushroom (shiitake)", "vegetable", 34, 2.2, 6.8, 0.5, 2.5],
    ["ginger", "vegetable", 80, 1.8, 18, 0.8, 2],
    ["arugula", "vegetable", 25, 2.6, 3.7, 0.7, 1.6],
    ["mango", "fruit", 60, 0.8, 15, 0.4, 1.6],
  ] as const;

  for (const ref of referenceFoods) {
    referenceInsert.run(...ref);
  }

  // ─── USER PREFERENCES ───
  const insertPref = db.prepare(
    "INSERT OR REPLACE INTO user_preferences (key, value) VALUES (?, ?)"
  );
  insertPref.run("location", "Santa Teresa, Costa Rica");
  insertPref.run("currency", "CRC");

  return restaurantId;
}
