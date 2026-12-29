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
    <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {loading
        ? Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="rounded-[28px] bg-white p-2.5 shadow-md animate-pulse"
            >
              <div className="h-52 w-full rounded-[22px] bg-slate-200" />
              <div className="px-2.5 pt-3.5 pb-2 space-y-3">
                <div className="h-5 bg-slate-200 rounded w-3/4" />
                <div className="h-3 bg-slate-200 rounded w-1/2" />
                <div className="h-3 bg-slate-200 rounded w-full" />
                <div className="flex items-center justify-between pt-2">
                  <div className="h-6 bg-slate-200 rounded w-20" />
                  <div className="h-9 bg-slate-300 rounded-full w-28" />
                </div>
              </div>
            </div>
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
