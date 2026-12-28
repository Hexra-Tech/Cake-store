import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const FAQS = [
  {
    q: "How do I place a custom order?",
    a: "Use our contact form or visit the shop to discuss your idea. We’ll provide a quote and confirm details.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Orders canceled 72+ hours before pickup are eligible for a partial refund. Within 72 hours, cancellations are non-refundable. Please read our full policy for more details.",
  },
  {
    q: "Do you offer tastings?",
    a: "Yes — tastings are available by appointment. Contact us to schedule your session.",
  },
  {
    q: "Do you provide delivery?",
    a: "Yes, we deliver within the city for an additional fee. Free delivery on large event orders.",
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative min-h-screen flex items-center w-full overflow-hidden bg-white px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
    >
      {/* Organic Pink & White Background Accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(150,107,118,0.16)_0.7px,transparent_0.7px)] [background-size:24px_24px]" />
        <div className="absolute -left-24 -bottom-24 h-96 w-96 rounded-full bg-[#fdf0f4] blur-2xl" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#fad4e0]/50 blur-2xl" />
      </div>
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Editorial Header */}
        <div className="lg:col-span-5 flex flex-col justify-start">
          <span className="font-serif italic text-lg text-[#e61e5b]">
            Got Questions?
          </span>
          <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#18181b]">
            Frequently Asked Questions
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4a3f3a]">
            Everything you need to know about ordering custom cakes, tastings,
            and delivery from Ɛvivi Bakery.
          </p>
        </div>

        {/* Right Clean Divider-Based Accordion (No Cards) */}
        <div className="lg:col-span-7 divide-y divide-[#e61e5b]/20 border-t border-b border-[#e61e5b]/20">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-base sm:text-lg font-medium text-[#18181b] transition hover:text-[#e61e5b]">
                    {item.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#e61e5b] shadow-sm">
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-10 text-sm leading-relaxed text-[#4a3f3a]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
