#!/usr/bin/env bun
import { Database } from "bun:sqlite";
import { unlinkSync, existsSync } from "fs";
import { createSchema, DB_PATH } from "./schema";
import { seedKojis } from "./seed-kojis";

// Fresh start
if (existsSync(DB_PATH)) {
  unlinkSync(DB_PATH);
}

const db = new Database(DB_PATH);
db.exec("PRAGMA journal_mode=WAL");
db.exec("PRAGMA foreign_keys=ON");

console.log("Creating schema...");
createSchema(db);

console.log("Populating Koji's menu...");
const restaurantId = seedKojis(db);

// Print stats
const stats = {
  restaurants: (db.query("SELECT COUNT(*) as c FROM restaurants").get() as any).c,
  categories: (db.query("SELECT COUNT(*) as c FROM menu_categories").get() as any).c,
  menuItems: (db.query("SELECT COUNT(*) as c FROM menu_items").get() as any).c,
  foodReference: (db.query("SELECT COUNT(*) as c FROM food_reference").get() as any).c,
  withNutrition: (db.query("SELECT COUNT(*) as c FROM menu_items WHERE calories > 0").get() as any).c,
};

console.log("\nDone! Stats:");
console.log(`  Restaurants: ${stats.restaurants}`);
console.log(`  Categories: ${stats.categories}`);
console.log(`  Menu items: ${stats.menuItems}`);
console.log(`  Food reference entries: ${stats.foodReference}`);
console.log(`  Items with nutrition data: ${stats.withNutrition}`);
console.log(`\nDatabase saved to: ${DB_PATH}`);

db.close();
