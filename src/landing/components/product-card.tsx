import React from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Star, ArrowUpRight } from "lucide-react";
import type { Product } from "@/api/index";

export const ProductCard: React.FC<{
  product: Product;
  isWished: boolean;
  onAdd: (product: Product) => void;
  onToggleWish: (id: string) => void;
}> = ({ product, isWished, onAdd, onToggleWish }) => {
  const navigate = useNavigate();

  return (
    <div className="group flex flex-col rounded-[28px] bg-white p-2.5 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Top Image Box */}
      <div
        onClick={() => navigate(`/product/${product._id}`)}
        className="relative h-36 sm:h-52 w-full cursor-pointer overflow-hidden rounded-[22px] bg-[#fdf0f4]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
        />

        {/* Top-right Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWish(product._id);
          }}
          aria-label="Toggle wishlist"
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-105"
        >
          <Heart
            className={`h-4 w-4 transition ${
              isWished
                ? "fill-[#e61e5b] text-[#e61e5b]"
                : "text-[#71717a]"
            }`}
          />
        </button>

        {/* Bottom-left Rating Pill */}
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#18181b] shadow-sm">
          <span>4.9</span>
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
        </div>
      </div>

      {/* Bottom Content */}
      <div className="flex flex-1 flex-col justify-between px-1.5 sm:px-2.5 pt-2.5 sm:pt-3.5 pb-1.5 sm:pb-2">
        <div>
          <h4
            onClick={() => navigate(`/product/${product._id}`)}
            className="cursor-pointer line-clamp-1 text-sm sm:text-lg font-bold tracking-tight text-[#e61e5b] hover:underline"
          >
            {product.name}
          </h4>
          <p className="mt-1 line-clamp-1 sm:line-clamp-2 text-[11px] sm:text-xs leading-relaxed text-[#52525b]">
            {product.description}
          </p>
        </div>

        <div className="mt-2.5 sm:mt-4 flex items-center justify-between gap-1.5 sm:gap-2">
          <span className="text-sm sm:text-xl font-extrabold text-[#18181b] whitespace-nowrap">
            GHS {product.price}
          </span>
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="inline-flex items-center gap-1 rounded-full bg-[#e61e5b] px-2.5 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-semibold text-white shadow-sm transition hover:bg-[#cf174f] whitespace-nowrap"
          >
            <span>Order</span>
            <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
