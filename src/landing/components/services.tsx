import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Cake,
  Coffee,
  Heart,
  ShoppingCart,
  Sparkles,
  Truck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const SERVICES_LIST = [
  {
    id: "custom-cakes",
    tag: "01 / BESPOKE",
    title: "Custom Cakes",
    desc: "From birthdays to weddings, we design cakes to match your style, theme, and flavors.",
    image: "/customxake.png",
    icon: Cake,
    cta: "Design Your Cake",
  },
  {
    id: "breakfast",
    tag: "02 / DAILY",
    title: "Breakfast & Brunch",
    desc: "Freshly baked pastries, cookies, and cupcakes paired with coffee, tea, or hot chocolate.",
    image: "/breakfast.png",
    icon: Coffee,
    cta: "Explore Pastries",
  },
  {
    id: "catering",
    tag: "03 / EVENTS",
    title: "Catering & Delivery",
    desc: "We cater for birthdays, office events, and parties with doorstep delivery available.",
    image: "/delivery.png",
    icon: Truck,
    cta: "Book Catering",
  },
  {
    id: "wishlist",
    tag: "04 / SAVE",
    title: "Wishlist",
    desc: "Save cakes you love and come back later to order or share with friends.",
    image: "/whistlist.png",
    icon: Heart,
    cta: "Browse Cakes",
  },
  {
    id: "order-process",
    tag: "05 / SIMPLE",
    title: "Order Process",
    desc: "1. Add cake to cart. 2. Proceed to checkout and fill in your details. 3. Place your order and make payment.",
    image: "/order.png",
    icon: ShoppingCart,
    cta: "Start Ordering",
  },
  {
    id: "special-requests",
    tag: "06 / DREAM",
    title: "Special Requests",
    desc: "Share your dream design or flavors, and we’ll create a one-of-a-kind cake just for you.",
    image: "/custom.png",
    icon: Sparkles,
    cta: "Request Custom",
  },
];

export const ServicesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const active = SERVICES_LIST[activeIndex];

  return (
    <section
      id="services"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#fdf0f4] px-6 py-12 sm:px-10 lg:px-14 lg:py-16"
    >
      {/* Subtle organic pink & white accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(150,107,118,0.16)_0.7px,transparent_0.7px)] [background-size:24px_24px]" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#fad4e0]/70 blur-2xl" />
        <div className="absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-white/80 blur-2xl" />
      </div>

      <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left: Interactive Service Selector */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div>
            <span className="font-serif italic text-lg text-[#e61e5b]">
              Our Sweet Services
            </span>
            <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#18181b]">
              Crafted For Every Occasion
            </h3>
          </div>

          <div className="flex flex-col divide-y divide-[#e61e5b]/15">
            {SERVICES_LIST.map((service, idx) => {
              const Icon = service.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex items-center justify-between py-3.5 text-left transition ${
                    isActive ? "text-[#e61e5b]" : "text-[#3f3f46] hover:text-[#18181b]"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-[11px] font-mono opacity-60">
                      {service.tag.split(" / ")[0]}
                    </span>
                    <Icon
                      className={`h-4 w-4 transition ${
                        isActive ? "text-[#e61e5b]" : "text-[#71717a] group-hover:text-[#18181b]"
                      }`}
                    />
                    <span className="text-base sm:text-lg font-semibold tracking-tight">
                      {service.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform ${
                      isActive ? "translate-x-0.5 -translate-y-0.5 text-[#e61e5b]" : "opacity-40"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Service Spotlight */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="flex w-full max-w-md flex-col items-center text-center"
            >
              <div className="h-64 w-64 sm:h-80 sm:w-80 flex items-center justify-center">
                <img
                  src={active.image}
                  alt={active.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain drop-shadow-md"
                />
              </div>

              <span className="mt-2 text-xs font-semibold tracking-widest text-[#e61e5b] uppercase">
                {active.tag}
              </span>
              <h4 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#18181b]">
                {active.title}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a3f3a]">
                {active.desc}
              </p>

              <button
                onClick={() => navigate("/shop")}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e61e5b] px-7 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#cf174f]"
              >
                <span>{active.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
