import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
const ABOUT_IMAGES = [
  "/about1.png",
  "/about2.png",
  "/about3.png",
  "/about4.png",
  "/about5.png",
  "/about6.png",
];

const CATEGORY_CARDS = [
  { key: "tarts", label: "Tarts", image: "/bg1.jpg" },
  { key: "birthday", label: "Cakes", image: "/bg2.jpg" },
  { key: "pastries", label: "Pastries", image: "/bg3.jpg" },
  { key: "cupcakes", label: "Cupcakes", image: "/bg4.jpg" },
];

export const AboutSection: React.FC<{
  selectedType: string | null;
  setSelectedType: (type: string | null) => void;
}> = ({ selectedType, setSelectedType }) => {
  const navigate = useNavigate();
  const [imageIndex, setImageIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const prevIndex = (imageIndex - 1 + ABOUT_IMAGES.length) % ABOUT_IMAGES.length;
  const nextIndex = (imageIndex + 1) % ABOUT_IMAGES.length;
  const currentImage = ABOUT_IMAGES[imageIndex];
  const prevImage = ABOUT_IMAGES[prevIndex];
  const nextImage = ABOUT_IMAGES[nextIndex];

  const handlePrev = () => {
    setDirection(-1);
    setImageIndex(prevIndex);
  };

  const handleNext = () => {
    setDirection(1);
    setImageIndex(nextIndex);
  };

  return (
    <section
      id="about"
      className="relative z-10 min-h-screen scroll-mt-20 flex items-center overflow-hidden bg-[#fdf0f4]"
    >
      {/* Organic Pink & White Background Accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(150,107,118,0.16)_0.7px,transparent_0.7px)] [background-size:24px_24px]" />
        <div className="absolute -left-24 -top-24 h-[380px] w-[85%] sm:h-[560px] sm:w-[62%] rounded-[48%_52%_65%_35%/40%_55%_45%_60%] bg-[#fad4e0]/80" />
        <div className="absolute -right-20 -bottom-24 h-[320px] w-[80%] sm:h-[440px] sm:w-[52%] rounded-[55%_45%_35%_65%/50%_40%_60%_50%] bg-white/70" />
      </div>

      {/* Main About Split Layout */}
      <div className="relative z-10 w-full grid grid-cols-1 items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-12 lg:px-14 lg:py-16">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Script Eyebrow */}
          <div className="flex items-center gap-2 text-[#e61e5b] font-serif italic text-lg sm:text-xl">
            <span>Our Story</span>
            <svg
              className="h-5 w-8 text-[#e61e5b]"
              viewBox="0 0 40 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M2 10 H34" />
              <path d="M12 10 C14 5, 18 4, 20 8" />
              <path d="M12 10 C14 15, 18 16, 20 12" />
              <path d="M20 10 C22 5, 26 4, 28 8" />
              <path d="M20 10 C22 15, 26 16, 28 12" />
            </svg>
          </div>

          {/* Serif Heading */}
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-[#2d2420] uppercase">
            ƐVIVI BAKERY —
            <br />
            CRAFTED WITH PASSION,
            <br />
            BAKED FOR MEMORIES
          </h2>

          {/* Concise About Text neatly within design */}
          <p className="mt-4 max-w-lg text-sm sm:text-[15px] leading-relaxed text-[#4a3f3a]">
            <span className="font-semibold text-[#2d2420]">Ɛvivi Bakery</span> is
            a family-owned bakery crafting custom cakes from the finest
            locally-sourced ingredients. From elegant wedding tiers to whimsical
            birthday creations, every slice is a promise of a beautiful memory.
          </p>

          {/* CTA Button */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <button
              onClick={() => navigate("/shop")}
              className="rounded-full border border-[#e61e5b] bg-white px-7 py-3 text-sm font-medium text-[#e61e5b] shadow-sm transition hover:bg-[#e61e5b] hover:text-white"
            >
              Explore Menu
            </button>
          </div>

          {/* 4 Circular Category Thumbnails */}
          <div className="mt-8 grid grid-cols-4 gap-4 sm:gap-7">
            {CATEGORY_CARDS.map((cat) => {
              const isActive = selectedType === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => {
                    setSelectedType(isActive ? null : cat.key);
                    setImageIndex(0);
                  }}
                  className="group flex flex-col items-center gap-2 focus:outline-none"
                >
                  <div
                    className={`h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-full bg-white p-1 shadow-md ring-2 transition duration-300 group-hover:scale-105 ${
                      isActive ? "ring-[#e61e5b]" : "ring-white/90"
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.label}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                  <span
                    className={`text-xs sm:text-sm font-medium transition ${
                      isActive ? "text-[#e61e5b] font-semibold" : "text-[#3d312a]"
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Showcase Circular Carousel (No Background) with Pink & White Controls */}
        <div className="lg:col-span-5 relative flex flex-col items-center justify-center py-6">
          <div className="relative flex w-full max-w-md items-center justify-center">
            {/* Left-bottom small preview */}
            <button
              onClick={handlePrev}
              aria-label="Previous cake"
              className="absolute left-0 bottom-4 z-10 h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 border-white bg-white/40 shadow-md transition duration-300 hover:scale-105 hover:border-[#e61e5b]"
            >
              <img
                src={prevImage}
                alt="Previous cake"
                className="h-full w-full object-contain p-1"
              />
            </button>

            {/* Center Main Image with Fixed Uniform Size & Circular Arc Motion */}
            <div className="relative h-[360px] w-[320px] sm:h-[440px] sm:w-[400px] lg:h-[500px] lg:w-[460px] flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.img
                  key={currentImage}
                  src={currentImage}
                  alt="Ɛvivi Bakery artisanal cake"
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 90, y: 30, scale: 0.85, rotate: direction * 6 }}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, x: direction * -90, y: 30, scale: 0.85, rotate: direction * -6 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="h-full w-full object-contain"
                />
              </AnimatePresence>
            </div>

            {/* Right-bottom small preview */}
            <button
              onClick={handleNext}
              aria-label="Next cake"
              className="absolute right-0 bottom-4 z-10 h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 border-white bg-white/40 shadow-md transition duration-300 hover:scale-105 hover:border-[#e61e5b]"
            >
              <img
                src={nextImage}
                alt="Next cake"
                className="h-full w-full object-contain p-1"
              />
            </button>
          </div>

          {/* Pink & White Navigation Arrows */}
          <div className="mt-4 flex items-center gap-4">
            <button
              onClick={handlePrev}
              aria-label="Previous cake image"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#e61e5b] shadow-md ring-1 ring-[#e61e5b]/20 transition hover:bg-[#e61e5b] hover:text-white hover:scale-105"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next cake image"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e61e5b] text-white shadow-md transition hover:bg-[#cf174f] hover:scale-105"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
