import { Database } from "bun:sqlite";
import path from "path";

export const DB_PATH = path.join(import.meta.dir, "..", "food_universe.db");

export function getDb(): Database {
  return new Database(DB_PATH);
}

export function createSchema(db: Database) {
  db.exec(`
    -- Restaurants directory
    CREATE TABLE IF NOT EXISTS restaurants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      location TEXT,
      address TEXT,
      cuisine_type TEXT,
      website_url TEXT,
      menu_pdf_path TEXT,
      notes TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    -- Menu categories (e.g. Appetizers, Sushi Rolls, Cocktails)
    CREATE TABLE IF NOT EXISTS menu_categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      restaurant_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0,
      FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
    );

    -- Individual menu items
    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      restaurant_id INTEGER NOT NULL,
      category_id INTEGER,
      name TEXT NOT NULL,
      description TEXT,
      price_local REAL,
      price_currency TEXT DEFAULT 'CRC',
      size_variant TEXT,
      image_path TEXT,
      calories INTEGER,
      protein_g REAL,
      carbs_g REAL,
      fat_g REAL,
      fiber_g REAL,
      sodium_mg REAL,
      sugar_g REAL,
      is_vegetarian INTEGER DEFAULT 0,
      is_vegan INTEGER DEFAULT 0,
      is_gluten_free INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (restaurant_id) REFERENCES restaurants(id),
      FOREIGN KEY (category_id) REFERENCES menu_categories(id)
    );

    -- Component breakdown of menu items
    CREATE TABLE IF NOT EXISTS menu_item_components (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      menu_item_id INTEGER NOT NULL,
      component_name TEXT NOT NULL,
      estimated_grams REAL,
      calories INTEGER,
      protein_g REAL,
      carbs_g REAL,
      fat_g REAL,
      notes TEXT,
      FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
    );

    -- Canonical food reference database (reusable across restaurants)
    CREATE TABLE IF NOT EXISTS food_reference (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      category TEXT,
      calories_per_100g INTEGER,
      protein_per_100g REAL,
      carbs_per_100g REAL,
      fat_per_100g REAL,
      fiber_per_100g REAL,
      source TEXT DEFAULT 'estimate',
      created_at TEXT DEFAULT (datetime('now'))
    );

    -- Personal meal log
    CREATE TABLE IF NOT EXISTS meals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      meal_type TEXT,
      restaurant_id INTEGER,
      notes TEXT,
      total_calories INTEGER,
      total_protein_g REAL,
      total_carbs_g REAL,
      total_fat_g REAL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
    );

    -- Items within a meal
    CREATE TABLE IF NOT EXISTS meal_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      meal_id INTEGER NOT NULL,
      menu_item_id INTEGER,
      custom_name TEXT,
      quantity REAL DEFAULT 1.0,
      modifications TEXT,
      calories INTEGER,
      protein_g REAL,
      carbs_g REAL,
      fat_g REAL,
      FOREIGN KEY (meal_id) REFERENCES meals(id),
      FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
    );

    -- User preferences
    CREATE TABLE IF NOT EXISTS user_preferences (
      key TEXT PRIMARY KEY,
      value TEXT,
      updated_at TEXT DEFAULT (datetime('now'))
    );
  `);
}
