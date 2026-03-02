"use server";

import client from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export type Product = {
  _id?: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  stock: number;
  createdAt?: Date;
  updatedAt?: Date;
};

export type OrderItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

export type Order = {
  _id?: string;
  items: OrderItem[];
  total: number;
  email: string;
  name: string;
  address: string;
  status: "pending" | "confirmed" | "shipped" | "delivered";
  createdAt?: Date;
};

export async function testDatabaseConnection(): Promise<boolean> {
  try {
    const mongoClient = await client.connect();
    await mongoClient.db("admin").command({ ping: 1 });
    return true;
  } catch {
    return false;
  }
}

export async function getProducts(category?: string): Promise<Product[]> {
  const mongoClient = await client.connect();
  const db = mongoClient.db();
  const collection = db.collection<Product>("products");
  const filter = category ? { category } : {};
  const cursor = collection.find(filter).sort({ createdAt: -1 });
  const list = await cursor.toArray();
  return list.map((p) => ({
    ...p,
    _id: p._id?.toString(),
  }));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const mongoClient = await client.connect();
  const db = mongoClient.db();
  const collection = db.collection<Product>("products");
  const doc = await collection.findOne({ slug });
  if (!doc) return null;
  return { ...doc, _id: doc._id?.toString() };
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!ObjectId.isValid(id)) return null;
  const mongoClient = await client.connect();
  const db = mongoClient.db();
  const collection = db.collection("products");
  const doc = await collection.findOne({ _id: new ObjectId(id) });
  if (!doc) return null;
  return { ...doc, _id: (doc as { _id?: ObjectId })._id?.toString() } as Product;
}

export async function createProduct(input: Omit<Product, "_id" | "createdAt" | "updatedAt">): Promise<string> {
  const mongoClient = await client.connect();
  const db = mongoClient.db();
  const collection = db.collection<Product>("products");
  const now = new Date();
  const doc = {
    ...input,
    createdAt: now,
    updatedAt: now,
  };
  const result = await collection.insertOne(doc as Product);
  return result.insertedId.toString();
}

export async function createOrder(
  input: Omit<Order, "_id" | "createdAt" | "status">
): Promise<string> {
  const mongoClient = await client.connect();
  const db = mongoClient.db();
  const collection = db.collection<Order>("orders");
  const doc = {
    ...input,
    status: "pending" as const,
    createdAt: new Date(),
  };
  const result = await collection.insertOne(doc as Order);
  return result.insertedId.toString();
}

export async function getOrdersByEmail(email: string): Promise<Order[]> {
  const mongoClient = await client.connect();
  const db = mongoClient.db();
  const collection = db.collection<Order>("orders");
  const list = await collection.find({ email }).sort({ createdAt: -1 }).toArray();
  return list.map((o) => ({
    ...o,
    _id: o._id?.toString(),
  }));
}
