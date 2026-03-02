# Ecommerce (React / Next.js)

A small ecommerce app built with **Next.js** and **React**, using the **same MongoDB setup as denotesCRUD**. Deployable on **Vercel**.

## Database (same as denotesCRUD)

- **MongoDB** via `MONGODB_URI` (same connection string as in denotesCRUD).
- Collections used:
  - `products` – name, slug, description, price, image, category, stock
  - `orders` – items, total, email, name, address, status

## Setup

1. **Clone and install**

   ```bash
   cd ecomerce
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env.local` and set your MongoDB URI (same value as in denotesCRUD):

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:

   ```
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
   ```

3. **Run locally**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Adding products

The app reads from the `products` collection. Example document (you can insert via MongoDB Compass or a script):

```json
{
  "name": "Sample Product",
  "slug": "sample-product",
  "description": "A great product.",
  "price": 29.99,
  "category": "Electronics",
  "stock": 10
}
```

Optional: `image` (URL string).

## Deploy on Vercel

1. Push this repo to GitHub (or connect your existing repo).
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project** → import this repo.
3. Set **Environment Variable**:
   - Name: `MONGODB_URI`
   - Value: your MongoDB connection string (same as denotesCRUD).
4. Deploy. Vercel will run `next build` and host the app.

No extra config is required; Next.js is supported by default on Vercel.

## Scripts

- `npm run dev` – development server
- `npm run build` – production build
- `npm run start` – run production build locally
- `npm run lint` – run ESLint
