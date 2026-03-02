/**
 * Seed sample products into MongoDB. Run once after setting MONGODB_URI.
 * Usage: node scripts/seed-products.mjs
 */
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Set MONGODB_URI in .env.local or environment");
  process.exit(1);
}

const products = [
  {
    name: "Wireless Headphones",
    slug: "wireless-headphones",
    description: "Noise-cancelling over-ear headphones with 30h battery.",
    price: 149.99,
    category: "Electronics",
    stock: 25,
  },
  {
    name: "USB-C Hub",
    slug: "usb-c-hub",
    description: "7-in-1 adapter: HDMI, USB 3.0, SD card, PD charging.",
    price: 49.99,
    category: "Electronics",
    stock: 50,
  },
  {
    name: "Desk Lamp",
    slug: "desk-lamp",
    description: "LED desk lamp with adjustable brightness and color temperature.",
    price: 39.99,
    category: "Home",
    stock: 40,
  },
];

async function main() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db();
  const collection = db.collection("products");
  const now = new Date();
  const docs = products.map((p) => ({
    ...p,
    createdAt: now,
    updatedAt: now,
  }));
  const result = await collection.insertMany(docs);
  console.log("Inserted", result.insertedCount, "products");
  await client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
