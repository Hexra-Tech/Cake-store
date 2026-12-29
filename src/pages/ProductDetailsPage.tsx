import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Star, CheckCircle2, Info } from "lucide-react";
import { LandingNavbar } from "@/landing/components/navbar";
import { FooterSection } from "@/landing/components/footer";
import { SAMPLE_PRODUCTS } from "@/types/data/products";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/api/index";
import { toast } from "sonner";

const DEFAULT_INGREDIENTS = [
  "Organic unbleached pastry flour",
  "Farm-fresh free-range eggs",
  "Cultured unsalted butter",
  "Pure Madagascar vanilla extract",
  "Belgian dark & white chocolate",
  "Seasonal fresh berries & figs",
];

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(
    (SAMPLE_PRODUCTS.find((p) => p._id === id) as unknown as Product) || null
  );

  useEffect(() => {
    const loadProduct = async () => {
      if (product) return;
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/products`);
        const data: Product[] = await res.json();
        const found = data.find((p) => p._id === id);
        if (found) setProduct(found);
      } catch (err) {
        console.error("Failed to fetch product details:", err);
      }
    };
    loadProduct();
  }, [id, product]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-[#fdf0f4] text-[#18181b]">
      <div className="mx-auto max-w-[1440px] px-4 pt-4 sm:px-8 sm:pt-6 lg:px-12">
        <LandingNavbar />
      </div>

      <main className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#18181b] shadow-sm transition hover:text-[#e61e5b]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        {!product ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
            <h2 className="font-serif text-2xl font-bold">Product not found</h2>
            <button
              onClick={() => navigate("/shop")}
              className="mt-4 rounded-full bg-[#e61e5b] px-6 py-2.5 text-sm font-medium text-white"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Left: Product Image with Inward Curved Price Notch */}
            <div className="lg:col-span-6 relative">
              <div className="relative overflow-hidden rounded-3xl border-[6px] border-white shadow-md">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-[360px] sm:h-[460px] w-full object-cover object-center"
                />
              </div>
              {/* Bottom-left inward curved notch with price (no border around price) */}
              <div className="absolute bottom-0 left-0 rounded-tr-[28px] bg-[#fdf0f4] px-6 py-3">
                <span className="text-xl sm:text-2xl font-extrabold text-[#e61e5b]">
                  GHS {product.price}
                </span>
              </div>
            </div>

            {/* Right: Product Info & Ingredients */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow-sm">
                  <span>4.9</span>
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-[#71717a] font-normal">(120+ reviews)</span>
                </div>

                <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-[#18181b]">
                  {product.name}
                </h1>
                <p className="mt-2 text-2xl font-extrabold text-[#e61e5b]">
                  GHS {product.price}
                </p>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4a3f3a]">
                  {product.description}
                </p>
              </div>

              {/* Ingredients */}
              <div className="rounded-2xl bg-white/80 p-5 shadow-sm">
                <h2 className="font-serif text-lg font-bold text-[#18181b]">
                  Key Ingredients
                </h2>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#4a3f3a]">
                  {DEFAULT_INGREDIENTS.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#e61e5b]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Allergen & Serving Info */}
              <div className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 text-xs sm:text-sm text-[#4a3f3a] shadow-sm">
                <Info className="h-5 w-5 shrink-0 text-[#e61e5b] mt-0.5" />
                <div>
                  <span className="font-semibold text-[#18181b]">
                    Allergen &amp; Serving Info:{" "}
                  </span>
                  Contains wheat, eggs, and dairy. Prepared fresh daily; serves
                  8–12 guests. Keep refrigerated and serve at room temperature.
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  className="inline-flex items-center gap-2 rounded-full bg-[#e61e5b] px-8 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#cf174f]"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={() => navigate("/shop")}
                  className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#18181b] shadow-sm transition hover:bg-neutral-50"
                >
                  Explore More
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <FooterSection />
    </div>
  );
};
