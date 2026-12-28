import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export const LandingNavbar: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="flex items-center justify-between gap-4">
        {/* Desktop Left Nav */}
        <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#27272a]">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="rounded-full bg-[#ebe5dc]/90 px-5 py-2 text-[#18181b] shadow-sm backdrop-blur-sm transition hover:bg-white"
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

        {/* Center Brand Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex cursor-pointer items-center gap-2"
        >
          <img
            src="/logo.png"
            alt="Sweet Bites"
            className="h-7 w-7 rounded-full object-cover"
          />
          <span className="text-sm sm:text-base font-semibold tracking-tight text-[#18181b]">
            Sweet Bites
          </span>
          <span className="h-2 w-2 rounded-full bg-[#e61e5b]" />
        </div>

        {/* Right Auth Button */}
        <div>
          <button
            onClick={() => navigate("/login")}
            className="hidden md:inline-flex items-center justify-center rounded-full bg-white/95 px-6 py-2.5 text-[13px] font-medium text-[#18181b] shadow-sm backdrop-blur-sm transition hover:bg-white"
          >
            Login / Register
          </button>
          <button
            onClick={() => navigate("/login")}
            className="inline-flex md:hidden items-center justify-center rounded-full bg-white/85 px-4 py-2 text-xs font-medium text-[#18181b] shadow-sm backdrop-blur-sm"
          >
            Login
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
                window.scrollTo({ top: 0, behavior: "smooth" });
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
    </>
  );
};
