// src/components/landing/components/products-section.tsx
import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from "@/api/index";
import { ProductCard } from "./product-card";

type ProductsSectionProps = {
  products: Product[];
  wishList: Record<string, boolean>;
  addToCart: (p: Product) => void;
  toggleWish: (id: string) => void;
};

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  products,
  wishList,
  addToCart,
  toggleWish,
}) => {
  // Use useMemo to prevent recalculating the daily products on every render
  const dailyProducts = useMemo(() => {
    if (!products || products.length === 0) {
      return [];
    }

    // Get the current day of the year (0-365) to create a daily rotation
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - startOfYear.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    // Calculate the start index for the slice
    const startIndex = (dayOfYear * 4) % products.length;

    // Slice the products array to get 4 products
    let selectedProducts = products.slice(startIndex, startIndex + 4);

    // If there aren't enough products to fill the slice, wrap around
    if (selectedProducts.length < 4) {
      const remaining = 4 - selectedProducts.length;
      selectedProducts = selectedProducts.concat(products.slice(0, remaining));
    }

    return selectedProducts;
  }, [products]);

  return (
    <section
      id="products"
      className="relative isolate min-h-screen w-full flex flex-col justify-center overflow-hidden bg-[linear-gradient(135deg,#fffaf7_0%,#fdf0f4_55%,#fff7f2_100%)] px-6 py-14 sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 -top-28 h-72 w-72 rounded-full bg-[#fad4e0]/55 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#f5dfc8]/45 blur-3xl" />
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(150,107,118,0.18)_0.7px,transparent_0.7px)] [background-size:22px_22px]" />
      </div>
      <div className="relative z-10">
        <h2 className="mb-6 text-center font-serif text-3xl font-semibold text-slate-800">Today's Treats</h2>
        <div className="mx-auto max-w-7xl grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {dailyProducts.map((p) => (
            <ProductCard
              key={p._id}
              product={p}
              isWished={!!wishList[p._id]}
              toggleWish={toggleWish}
              addToCart={addToCart}
            />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/shop"
            className="inline-block rounded-full bg-rose-500 px-8 py-3 font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-rose-600"
          >
            View More Products
          </Link>
        </div>
      </div>
    </section>
  );
};