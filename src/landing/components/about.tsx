import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TYPE_GALLERY } from "../../types/data/gallery";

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

  const images =
    selectedType && TYPE_GALLERY[selectedType]?.length
      ? TYPE_GALLERY[selectedType]
      : Object.values(TYPE_GALLERY).flat();

  const currentImage = images[imageIndex % images.length] || "/webhero.jpeg";

  const handlePrev = () => {
    setImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setImageIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <section
      id="about"
      className="relative z-10 min-h-screen scroll-mt-20 flex items-center overflow-hidden bg-[#fbeae4]"
    >
      {/* Organic Deepened Blush & Gold Background Accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-[560px] w-[62%] rounded-[48%_52%_65%_35%/40%_55%_45%_60%] bg-[#f7cfc4]/85" />
        <div className="absolute -right-20 -bottom-24 h-[440px] w-[52%] rounded-[55%_45%_35%_65%/50%_40%_60%_50%] bg-[#f7cfc4]/65" />
        <svg
          className="absolute inset-0 h-full w-full opacity-75"
          viewBox="0 0 1200 680"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M580,-20 C670,140 530,360 660,520 C720,600 620,670 520,700"
            stroke="#c59650"
            strokeWidth="2"
          />
          <path
            d="M-30,110 C120,90 210,40 280,-20"
            stroke="#c59650"
            strokeWidth="2"
          />
          <path
            d="M950,240 C1050,170 1160,160 1240,190"
            stroke="#c59650"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Main About Split Layout */}
      <div className="relative z-10 w-full grid grid-cols-1 items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-12 lg:px-14 lg:py-16">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Script Eyebrow */}
          <div className="flex items-center gap-2 text-[#b68945] font-serif italic text-lg sm:text-xl">
            <span>Our Story</span>
            <svg
              className="h-5 w-8 text-[#c79d5b]"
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

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <button
              onClick={() => navigate("/shop")}
              className="rounded-full bg-[#c59b52] px-7 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#b38940]"
            >
              Order Custom Cake
            </button>
            <button
              onClick={() => navigate("/shop")}
              className="rounded-full border border-[#c59b52] bg-white/60 px-7 py-3 text-sm font-medium text-[#3d312a] backdrop-blur-sm transition hover:bg-white"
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
                      isActive ? "ring-[#c59b52]" : "ring-white/90"
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                  <span
                    className={`text-xs sm:text-sm font-medium transition ${
                      isActive ? "text-[#b38940] font-semibold" : "text-[#3d312a]"
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Showcase Image (No Background) with Arrows */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <button
            onClick={handlePrev}
            aria-label="Previous cake image"
            className="absolute left-2 sm:left-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-[#2d2420] shadow-md backdrop-blur-sm transition hover:bg-white hover:scale-105"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <img
            src={currentImage}
            alt="Ɛvivi Bakery artisanal cake"
            className="h-[340px] sm:h-[440px] lg:h-[500px] w-full max-w-md object-contain"
          />

          <button
            onClick={handleNext}
            aria-label="Next cake image"
            className="absolute right-2 sm:right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-[#2d2420] shadow-md backdrop-blur-sm transition hover:bg-white hover:scale-105"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
