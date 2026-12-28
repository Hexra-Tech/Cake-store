import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Menu, ShoppingCart, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/hooks/useCart";

export function HeroNav() {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="fixed inset-x-[2.5%] top-[2.5%] z-[49] flex h-[72px] items-center justify-between max-md:inset-x-[4%] max-md:top-[2.2%] max-md:h-[62px]">
        <nav className="hidden items-center gap-[clamp(18px,2vw,30px)] rounded-full border border-white/70 bg-[#fdf0f4]/70 px-[22px] py-[11px] shadow-[0_8px_24px_rgba(47,39,28,0.05)] backdrop-blur-xl md:flex" aria-label="Main navigation">
          <button
            className="text-[13px] font-medium text-[#191817] transition hover:text-[#df2862]"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Home
          </button>
          <button
            className="text-[13px] font-medium text-[#393733] transition hover:text-[#df2862]"
            onClick={() => scrollToSection("about")}
          >
            About
          </button>
          <button
            className="text-[13px] font-medium text-[#393733] transition hover:text-[#df2862]"
            onClick={() => navigate("/shop")}
          >
            Menu
          </button>
          <button
            className="inline-flex items-center gap-[5px] text-[13px] font-medium text-[#393733] transition hover:text-[#df2862]"
            onClick={() => navigate("/shop")}
          >
            Custom Cakes <ChevronDown size={14} />
          </button>
        </nav>

        <button
          className="flex size-11 items-center justify-center gap-2 rounded-full border border-white/70 bg-[#fdf0f4]/70 text-sm text-[#191817] backdrop-blur-md md:hidden"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <button
          className="absolute left-1/2 inline-flex -translate-x-1/2 items-center justify-center border-0 bg-transparent p-0"
          onClick={() => navigate("/")}
          aria-label="3vivi Bakery home"
        >
          <img
            src="/herologo.png"
            alt=""
            className="h-[72px] w-[72px] object-contain max-md:h-[62px] max-md:w-[62px]"
          />
        </button>

        <button
          className="relative grid size-11 place-items-center rounded-full border border-white/70 bg-[#fdf0f4]/70 text-[#191817] shadow-[0_8px_24px_rgba(47,39,28,0.05)] backdrop-blur-xl transition hover:bg-white/85"
          onClick={() => navigate("/checkout")}
          aria-label={`View cart, ${cartCount} items`}
        >
          <ShoppingCart className="size-[19px]" aria-hidden="true" />
          {cartCount > 0 && (
            <span className="absolute -right-1 -top-1 grid min-h-5 min-w-5 place-items-center rounded-full bg-[#df2862] px-1 text-[10px] font-semibold text-white">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </button>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            className="fixed left-[4%] top-[88px] z-[49] flex w-[min(240px,72%)] flex-col items-start gap-1 rounded-[18px] border border-white/80 bg-white/[0.96] px-[18px] py-3 shadow-[0_12px_35px_rgba(60,48,32,0.12)]"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <button
              className="py-2 text-[13px] text-[#393733]"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Home
            </button>
            <button
              className="py-2 text-[13px] text-[#393733]"
              onClick={() => scrollToSection("about")}
            >
              About
            </button>
            <button
              className="py-2 text-[13px] text-[#393733]"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate("/shop");
              }}
            >
              Menu
            </button>
            <button
              className="py-2 text-[13px] text-[#393733]"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate("/shop");
              }}
            >
              Custom Cakes
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
