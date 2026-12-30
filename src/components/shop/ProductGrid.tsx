import React from "react";
import type { Product } from "@/api/index";
import { ProductCard } from "@/landing/components/product-card";

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  wishList: Record<string, boolean>;
  toggleWish: (product: Product) => void;
  addToCart: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  loading,
  wishList,
  toggleWish,
  addToCart,
}) => {
  return (
    <div
      className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
      aria-busy={loading}
      aria-label={loading ? "Loading products" : "Products"}
    >
      {loading && (
        <span role="status" className="sr-only">
          Loading product cards
        </span>
      )}
      {loading
        ? Array.from({ length: 8 }).map((_, i) => (
            <article
              key={i}
              aria-hidden="true"
              className="animate-pulse overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-sm"
            >
              <div className="relative aspect-square bg-[#f8e8ec]">
                <div className="absolute right-3 top-3 h-9 w-9 rounded-full bg-white/80" />
              </div>
              <div className="flex min-h-36 flex-1 flex-col p-4">
                <div className="h-4 w-3/4 rounded bg-[#f4dce2]" />
                <div className="mt-2 h-4 w-1/2 rounded bg-[#f4dce2]" />
                <div className="mt-3 h-3 w-full rounded bg-[#f7e8ec]" />
                <div className="mt-2 h-3 w-4/5 rounded bg-[#f7e8ec]" />
                <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                  <div className="h-5 w-16 rounded bg-[#f4dce2]" />
                  <div className="h-9 w-20 rounded-full bg-[#f4dce2]" />
                </div>
              </div>
            </article>
          ))
        : products.map((p) => (
            <ProductCard
              key={p._id}
              product={p}
              isWished={!!wishList[p._id]}
              onAdd={addToCart}
              onToggleWish={() => toggleWish(p)}
            />
          ))}
    </div>
  );
};
