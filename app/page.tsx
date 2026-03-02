import Link from "next/link";
import { getProducts } from "./actions";
import { testDatabaseConnection } from "./actions";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [products, connected] = await Promise.all([
    getProducts(),
    testDatabaseConnection(),
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Products</h1>
        {connected ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Database connected
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Set MONGODB_URI to connect
          </span>
        )}
      </div>

      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
          <p className="text-slate-600">No products yet.</p>
          <p className="mt-1 text-sm text-slate-500">
            Add products to the <code className="rounded bg-slate-200 px-1 py-0.5">products</code> collection in your MongoDB (same DB as denotesCRUD).
          </p>
        </div>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product._id}>
              <Link
                href={`/product/${product.slug}`}
                className="group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-indigo-200 hover:shadow-md"
              >
                <div className="aspect-square bg-slate-100">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-slate-400">
                      No image
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-indigo-600">
                    {product.category}
                  </p>
                  <h2 className="mt-1 font-semibold text-slate-900 group-hover:text-indigo-600">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-lg font-bold text-slate-900">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
