import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Menu, ShoppingCart, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/hooks/useCart";

export const LandingNavbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isHome = location.pathname === "/";

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  return (
    <div className="fixed top-3 left-0 right-0 z-50 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
      <header className="flex items-center justify-between gap-3">
        {/* Desktop Left Nav (Separate Pill) */}
        <nav className="hidden md:flex items-center gap-5 rounded-full bg-white/85 px-3 py-1.5 text-[13px] font-medium text-[#27272a] shadow-sm backdrop-blur-md">
          <button
            onClick={() => navigate("/")}
            aria-current={isHome ? "page" : undefined}
            className={`rounded-full px-5 py-2 transition hover:bg-white ${
              isHome
                ? "bg-[#ebe5dc]/90 text-[#18181b] shadow-sm backdrop-blur-sm"
                : "text-[#27272a] hover:text-[#e61e5b]"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="transition hover:text-[#e61e5b]"
          >
            About
          </button>
          <button
            onClick={() => navigate("/shop")}
            className="transition hover:text-[#e61e5b]"
          >
            Menu
          </button>
          <button
            onClick={() => navigate("/shop")}
            className="flex items-center gap-1 transition hover:text-[#e61e5b]"
          >
            <span>Custom Cakes</span>
            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          </button>
        </nav>

        {/* Mobile Left Menu Button */}
        <button
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="flex md:hidden items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-xs font-medium text-[#18181b] shadow-sm backdrop-blur-sm"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="h-3.5 w-3.5" />
          ) : (
            <Menu className="h-3.5 w-3.5" />
          )}
          <span>Menu</span>
        </button>

        {/* Center Brand Logo (Standalone, no text, no bg) */}
        <div
          onClick={() => navigate("/")}
          className="cursor-pointer"
        >
          <img
            src="/logo.png"
            alt="Ɛvivi Bakery"
            className="h-9 w-auto object-contain"
          />
        </div>

        {/* Right Cart Icon */}
        <div>
          <button
            onClick={() => navigate("/checkout")}
            aria-label="Cart"
            className="relative flex items-center justify-center rounded-full bg-white/95 p-2.5 text-[#18181b] shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-[#e61e5b]"
          >
            <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#e61e5b] text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur-md flex flex-col gap-3 text-sm font-medium text-[#18181b]"
          >
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate("/");
              }}
              className="text-left py-1.5 hover:text-[#e61e5b]"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-left py-1.5 hover:text-[#e61e5b]"
            >
              About
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate("/shop");
              }}
              className="text-left py-1.5 hover:text-[#e61e5b]"
            >
              Menu
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigate("/shop");
              }}
              className="text-left py-1.5 hover:text-[#e61e5b]"
            >
              Custom Cakes
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
