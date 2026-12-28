// src/pages/components/home.tsx
import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import type { JSX } from "react";
import { Link, useNavigate } from "react-router-dom";
import { NAV_LINKS } from "../types/navs";
import type { Product } from "@/api/index";
import { HeroSection } from "../landing/components/hero";
import { HeroNav } from "../landing/components/hero-nav";
import { ProductsSection } from "../landing/components/product-section";
import { AboutSection } from "../landing/components/about";
import { ContactSection } from "../landing/components/contact";
import { FooterSection } from "../landing/components/footer";
import { ServicesSection } from "../landing/components/services";
import { FaqSection } from "../landing/components/fqs";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "@/hooks/useCart";
import Snowfall from 'react-snowfall';

export default function CakeShop(): JSX.Element {
  const { cart, addToCart, removeFromCart, cartCount } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<string | null>("birthday");
  const [wishList, setWishList] = useState<Record<string, boolean>>({});
  const [rating] = useState(4.6);
  const [reviews] = useState([
    { id: "1", name: "Newton", text: "Delicious cake and friendly service!", stars: 5 },
    { id: "2", name: "May", text: "Custom wedding cake was stunning.", stars: 5 },
    { id: "3", name: "Spenzy", text: "Quick delivery but would like more flavor options.", stars: 4 },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [santaAnimating, setSantaAnimating] = useState(0);
  const [snowflakeCount, setSnowflakeCount] = useState<number>(700);
  const [snowEnabled, setSnowEnabled] = useState<boolean>(true);
  const navigate = useNavigate();

  // Trigger Santa animation continuously
  useEffect(() => {
    let animationCount = 0;
    
    const runAnimation = () => {
      animationCount++;
      setSantaAnimating(animationCount);
      
      // Schedule next animation to start after current one finishes + small delay
      setTimeout(() => {
        runAnimation();
      }, 10500); // Animation duration (10s) + 500ms delay to ensure full exit
    };

    // Start first animation immediately
    runAnimation();

    return () => {
      // Cleanup on unmount
    };
  }, []);

  useEffect(() => {
    // Responsive snow: adjust count for smaller screens and respect reduced motion
    const updateSnow = () => {
      try {
        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) {
          setSnowEnabled(false);
          setSnowflakeCount(0);
          return;
        }

        const w = window.innerWidth || document.documentElement.clientWidth || 1024;
        if (w < 480) setSnowflakeCount(200);
        else if (w < 768) setSnowflakeCount(450);
        else if (w < 1024) setSnowflakeCount(450);
        else setSnowflakeCount(700);

        setSnowEnabled(true);
      } catch (e) {
        setSnowflakeCount(300);
        setSnowEnabled(true);
      }
    };

    updateSnow();
    window.addEventListener('resize', updateSnow);
    return () => window.removeEventListener('resize', updateSnow);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/products`);
        const data: Product[] = await res.json();
        setProducts(data.filter((p) => p.isPublished));
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };
    fetchProducts();
  }, []);

  const toggleWish = (_id: string) => {
    setWishList((w) => ({ ...w, [_id]: !w[_id] }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white text-slate-800">

      {/* Snowfall Effect  there will be a roll back after xmas*/}
      {snowEnabled && (
        <Snowfall
          snowflakeCount={snowflakeCount}
          color="#ffffff"
          style={{
            position: 'fixed',
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 45,
          }}
        />
      )}

      {/* MAIN CONTENT */}
      <main>
        <HeroNav />
        <HeroSection />
        <AboutSection selectedType={selectedType} setSelectedType={setSelectedType} />
        <div className="max-w-7xl mx-auto px-6 pb-16">
          <ProductsSection
            products={products}
            wishList={wishList}
            addToCart={addToCart}
            toggleWish={toggleWish}
          />
          <ServicesSection />
          <FaqSection />
          <ContactSection rating={rating} reviews={reviews} />
        </div>
      </main>

      <FooterSection />

      {/* CART DIALOG */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setIsCartOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md mx-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Your Cart ({cartCount})</h3>
                <button onClick={() => setIsCartOpen(false)} aria-label="close cart">
                  <X size={24} className="text-slate-500 hover:text-slate-800" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center text-slate-500 py-8">
                  <ShoppingCart size={48} className="mx-auto text-slate-300" />
                  <p className="mt-2">Your cart is empty.</p>
                </div>
              ) : (
                <ul className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {cart.map((item) => {
                    const name =
                      item.type === "product"
                        ? item.product.name
                        : `${item.customCake.flavor} Cake`;
                    const price =
                      item.type === "product"
                        ? item.product.price
                        : item.customCake.totalPrice;
                    const image =
                      item.type === "product"
                        ? item.product.image || "/placeholder.png"
                        : "/custom-placeholder.png";

                    return (
                      <li
                        key={
                          item.type === "product"
                            ? item.product._id
                            : item.customCake.id
                        }
                        className="flex items-center gap-4"
                      >
                        <img
                          src={image}
                          alt={name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold">{name}</h4>
                          <div className="text-sm text-slate-500">
                            GHS {price}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              if (item.type === "product")
                                removeFromCart(item.product);
                              else
                                removeFromCart(item.customCake as unknown as Product);
                            }}
                            className="px-2 py-1 border rounded-lg hover:bg-slate-100"
                          >
                            -
                          </button>
                          <span className="w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => {
                              if (item.type === "product") addToCart(item.product);
                              else addToCart(item.customCake as unknown as Product);
                            }}
                            className="px-2 py-1 border rounded-lg hover:bg-slate-100"
                          >
                            +
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {cart.length > 0 && (
                <>
                  <div className="mt-6 pt-4 border-t-2 border-slate-100 flex justify-between items-center font-bold text-lg">
                    <span>Total:</span>
                    <span>
                      GHS{" "}
                      {cart
                        .reduce((total, item) => {
                          if (item.type === "product")
                            return total + (item.product.price || 0) * item.quantity;
                          if (item.type === "custom")
                            return (
                              total +
                              (item.customCake.totalPrice || 0) * item.quantity
                            );
                          return total;
                        }, 0)
                        .toFixed(2)}
                    </span>
                  </div>

                  {/* Checkout Button */}
                  <div className="mt-6">
                    <button
                      className="w-full py-3 rounded-lg bg-rose-500 text-white font-medium shadow-md hover:bg-rose-600 transition-colors"
                      onClick={() => navigate("/checkout")}
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
