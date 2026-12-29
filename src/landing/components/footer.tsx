import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Sparkles, ShieldCheck, Leaf } from "lucide-react";
import { toast } from "sonner";

export const FooterSection: React.FC = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed! Sweet updates are on the way.");
    setEmail("");
  };

  return (
    <footer className="relative w-full bg-[#5c0d22] text-[#fde2e8] mt-12">
      {/* Wavy Top Edge */}
      <div className="pointer-events-none absolute -top-10 left-0 w-full overflow-hidden leading-none sm:-top-14">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14"
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="#5c0d22"
          />
        </svg>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-16 lg:py-16">
        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Brand Headline & Newsletter */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <img
              src="/logo.png"
              alt="Ɛvivi Bakery"
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[#ff2e6c]/60"
            />

            <h2 className="mt-5 font-serif text-3xl sm:text-4xl font-black uppercase leading-[1.02] tracking-tight">
              <span className="block text-[#fde2e8]">WHERE EVERY</span>
              <span className="block text-[#fde2e8]">TREAT IS A LITTLE</span>
              <span className="block text-[#ff2e6c]">SLICE OF HEAVEN</span>
            </h2>

            <form
              onSubmit={handleSubscribe}
              className="mt-6 flex w-full max-w-md flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="flex-1 rounded-md bg-white/10 px-4 py-3 text-sm text-white placeholder-[#fde2e8]/60 outline-none ring-1 ring-white/10 focus:ring-[#ff2e6c] transition"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#5c0d22] shadow-sm transition hover:bg-[#fde2e8]"
              >
                <Mail className="h-4 w-4" />
                <span>Subscribe</span>
              </button>
            </form>

            <p className="mt-2.5 text-[11px] text-[#fde2e8]/70">
              We won’t flood your inbox, just sweet updates and offers!
            </p>
          </div>

          {/* Right: Links & Trust Badges */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="grid grid-cols-2 gap-8 sm:gap-12">
              {/* Quick Links */}
              <div>
                <h3 className="text-[10px] font-semibold uppercase tracking-widest text-[#fde2e8]/60">
                  Quick Links
                </h3>
                <ul className="mt-3.5 space-y-2 text-sm">
                  <li>
                    <a href="#" className="hover:text-[#ff2e6c] transition">
                      Homepage
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="hover:text-[#ff2e6c] transition">
                      About us
                    </a>
                  </li>
                  <li>
                    <Link to="/shop" className="hover:text-[#ff2e6c] transition">
                      Our Menu
                    </Link>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-[#ff2e6c] transition">
                      What we offer
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="hover:text-[#ff2e6c] transition">
                      Testimonials
                    </a>
                  </li>
                </ul>
              </div>

              {/* Customer Support */}
              <div>
                <h3 className="text-[10px] font-semibold uppercase tracking-widest text-[#fde2e8]/60">
                  Customer Support
                </h3>
                <ul className="mt-3.5 space-y-2 text-sm">
                  <li>
                    <a href="#contact" className="hover:text-[#ff2e6c] transition">
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-[#ff2e6c] transition">
                      FAQs
                    </a>
                  </li>
                  <li>
                    <Link to="/shop" className="hover:text-[#ff2e6c] transition">
                      Order Tracking
                    </Link>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-[#ff2e6c] transition">
                      Delivery Info
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-[#ff2e6c] transition">
                      Returns &amp; Refunds
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Trust Badges */}
            <div>
              <p className="text-xs font-medium text-[#fde2e8]/80 mb-3">
                There is nothing to Hide!
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#fde2e8]/30">
                    <Sparkles className="h-4 w-4 text-[#fde2e8]" />
                  </span>
                  <span className="text-[10px] leading-tight uppercase tracking-wider text-[#fde2e8]/80">
                    No Artificial
                    <br />
                    Colors Added
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#fde2e8]/30">
                    <ShieldCheck className="h-4 w-4 text-[#fde2e8]" />
                  </span>
                  <span className="text-[10px] leading-tight uppercase tracking-wider text-[#fde2e8]/80">
                    No Chemicals
                    <br />
                    In Our Bakes
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#fde2e8]/30">
                    <Leaf className="h-4 w-4 text-[#fde2e8]" />
                  </span>
                  <span className="text-[10px] leading-tight uppercase tracking-wider text-[#fde2e8]/80">
                    No Artificial
                    <br />
                    Flavors Used
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/15 pt-8 text-[11px] text-[#fde2e8]/70 md:flex-row">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:justify-start">
            <a href="#faq" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#faq" className="hover:text-white transition">
              Terms and Conditions
            </a>
            <a href="#faq" className="hover:text-white transition">
              Cookie Policy
            </a>
            <a href="#faq" className="hover:text-white transition">
              Allergen Information
            </a>
            <a href="#faq" className="hover:text-white transition">
              Nutritional Information
            </a>
          </div>

          <div className="text-center">
            © {new Date().getFullYear()} Ɛvivi Bakery. All Rights Reserved.
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Facebook
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Instagram
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Pinterest
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
