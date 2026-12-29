import React, { useState } from "react";
import { Star, Phone, Mail, Send } from "lucide-react";
import { toast } from "sonner";

export const ContactSection: React.FC<{
  rating: number;
  reviews: { id: string; name: string; text: string; stars: number }[];
}> = ({ rating, reviews }) => {
  const totalStars = 5;
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to send message");

      toast.success("Message sent! You will hear from us soon.");
      setForm({ name: "", contact: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center w-full overflow-hidden bg-[#fdf0f4] px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
    >
      {/* Organic Pink & White Background Accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(150,107,118,0.16)_0.7px,transparent_0.7px)] [background-size:24px_24px]" />
        <div className="absolute -left-24 -top-24 h-[460px] w-[55%] rounded-[48%_52%_65%_35%/40%_55%_45%_60%] bg-[#fad4e0]/75" />
        <div className="absolute -right-20 -bottom-24 h-[400px] w-[50%] rounded-[55%_45%_35%_65%/50%_40%_60%_50%] bg-white/75" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
        {/* Left: Contact Form */}
        <div className="lg:col-span-6">
          <span className="font-serif italic text-lg text-[#e61e5b]">
            Get In Touch
          </span>
          <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#18181b]">
            Contact Us
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4a3f3a]">
            Have a question or custom order? Send us a message and we’ll reply
            within 24 hours.
          </p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <div>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full rounded-full border border-[#e61e5b]/20 bg-white/90 px-5 py-3.5 text-sm text-[#18181b] placeholder-[#71717a] focus:border-[#e61e5b] focus:outline-none transition"
              />
            </div>

            <div>
              <input
                id="contact"
                name="contact"
                type="text"
                value={form.contact}
                onChange={handleChange}
                placeholder="Email or phone number"
                required
                className="w-full rounded-full border border-[#e61e5b]/20 bg-white/90 px-5 py-3.5 text-sm text-[#18181b] placeholder-[#71717a] focus:border-[#e61e5b] focus:outline-none transition"
              />
            </div>

            <div>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your dream cake or inquiry..."
                required
                className="w-full rounded-3xl border border-[#e61e5b]/20 bg-white/90 px-5 py-3.5 text-sm text-[#18181b] placeholder-[#71717a] focus:border-[#e61e5b] focus:outline-none transition resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full bg-[#e61e5b] px-8 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#cf174f] disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>{loading ? "Sending..." : "Send Message"}</span>
            </button>
          </form>

          <div className="mt-8 flex flex-wrap gap-6 text-xs sm:text-sm text-[#4a3f3a]">
            <a
              href="tel:+233000000000"
              className="inline-flex items-center gap-2 hover:text-[#e61e5b] transition"
            >
              <Phone className="h-4 w-4 text-[#e61e5b]" />
              <span>Call Us</span>
            </a>
            <a
              href="mailto:hello@evivibakery.com"
              className="inline-flex items-center gap-2 hover:text-[#e61e5b] transition"
            >
              <Mail className="h-4 w-4 text-[#e61e5b]" />
              <span>hello@evivibakery.com</span>
            </a>
          </div>
        </div>

        {/* Right: Customer Reviews (Editorial Divider Layout, No Cards) */}
        <div className="lg:col-span-6">
          <div className="flex items-end justify-between border-b border-[#e61e5b]/20 pb-6">
            <div>
              <span className="font-serif italic text-lg text-[#e61e5b]">
                Sweet Words
              </span>
              <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#18181b]">
                Customer Reviews
              </h3>
            </div>

            <div className="text-right">
              <div className="flex items-center justify-end gap-1">
                {Array.from({ length: totalStars }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.round(rating)
                        ? "fill-[#e61e5b] text-[#e61e5b]"
                        : "text-[#d4d4d8]"
                    }`}
                  />
                ))}
              </div>
              <span className="mt-1 block text-xs font-medium text-[#4a3f3a]">
                {rating.toFixed(1)} / 5.0 average
              </span>
            </div>
          </div>

          <div className="divide-y divide-[#e61e5b]/15">
            {reviews.map((rev) => (
              <div key={rev.id} className="py-5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#18181b]">
                    {rev.name}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: totalStars }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < rev.stars
                            ? "fill-[#e61e5b] text-[#e61e5b]"
                            : "text-[#d4d4d8]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4a3f3a]">
                  “{rev.text}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
