import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronDown,
  Globe,
  Instagram,
  Menu,
  ShoppingCart,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/hooks/useCart";

export function HeroSection() {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative isolate h-screen h-[100svh] w-full overflow-hidden bg-[#f0ede5] text-[#191817]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,255,255,0.28),transparent_58%),linear-gradient(120deg,#f1eee6,#eae6de)]" />
      <div className="absolute inset-x-0 bottom-[7%] top-[18%] z-0 bg-[linear-gradient(rgba(169,158,139,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(169,158,139,0.14)_1px,transparent_1px)] bg-[length:88px_78px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_82%)] max-md:inset-x-0 max-md:bottom-[12%] max-md:top-[20%] max-md:bg-[length:76px_72px]" />

      <picture className="absolute left-1/2 top-0 z-[1] block h-full w-[88%] -translate-x-1/2 max-md:bottom-[17%] max-md:top-auto max-md:h-[72%] max-md:w-full">
        <source media="(max-width: 767px)" srcSet="/mobilehero.png" />
        <img
          src="/webhero.png"
          alt=""
          className="h-full w-full origin-top scale-y-[1.03] object-contain object-top max-md:scale-y-100 max-md:object-bottom"
        />
      </picture>

      <header className="fixed inset-x-[2.5%] top-[2.5%] z-30 flex h-[72px] items-center justify-between max-md:inset-x-[4%] max-md:top-[2.2%] max-md:h-[62px]">
        <nav className="hidden items-center gap-[clamp(18px,2vw,30px)] rounded-full border border-white/70 bg-[#f0ede5]/65 px-[22px] py-[11px] shadow-[0_8px_24px_rgba(47,39,28,0.05)] backdrop-blur-xl md:flex" aria-label="Main navigation">
          <button
            className="text-[13px] font-medium text-[#191817] transition hover:text-[#df2862]"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Home
          </button>
          <button className="text-[13px] font-medium text-[#393733] transition hover:text-[#df2862]" onClick={() => scrollToSection("about")}>
            About
          </button>
          <button className="text-[13px] font-medium text-[#393733] transition hover:text-[#df2862]" onClick={() => navigate("/shop")}>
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
          className="flex size-11 items-center justify-center gap-2 rounded-full border border-white/70 bg-white/45 text-sm text-[#191817] backdrop-blur-md md:hidden"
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
          <img src="/herologo.png" alt="" className="h-[72px] w-[72px] object-contain max-md:h-[62px] max-md:w-[62px]" />
        </button>

        <button
          className="relative grid size-11 place-items-center rounded-full border border-white/70 bg-[#f0ede5]/65 text-[#191817] shadow-[0_8px_24px_rgba(47,39,28,0.05)] backdrop-blur-xl transition hover:bg-white/85"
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
            className="fixed left-[4%] top-[88px] z-40 flex w-[min(240px,72%)] flex-col items-start gap-1 rounded-[18px] border border-white/80 bg-white/[0.96] px-[18px] py-3 shadow-[0_12px_35px_rgba(60,48,32,0.12)]"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <button className="py-2 text-[13px] text-[#393733]" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              Home
            </button>
            <button className="py-2 text-[13px] text-[#393733]" onClick={() => scrollToSection("about")}>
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

      <div className="absolute left-[2.7%] top-[17%] z-[3] w-[38%] max-md:left-[4%] max-md:top-[11.5%] max-md:w-[78%] max-md:before:absolute max-md:before:-inset-x-[4%] max-md:before:-top-[4%] max-md:before:-bottom-[42%] max-md:before:-z-10 max-md:before:bg-[linear-gradient(90deg,rgba(241,238,230,0.98)_0%,rgba(241,238,230,0.96)_82%,rgba(241,238,230,0)_100%)] max-md:before:content-['']">
        <div className="ml-[20%] flex items-center gap-[6px] whitespace-nowrap text-[clamp(26px,3.1vw,42px)] font-light uppercase leading-none tracking-[0.025em] text-[#55514b] max-md:ml-[18%] max-md:gap-[3px] max-md:text-[clamp(25px,7.3vw,54px)]">
          <Globe className="h-[clamp(32px,3.4vw,48px)] w-[clamp(32px,3.4vw,48px)] shrink-0 stroke-[1.15] text-[#b7afa1] max-md:h-[clamp(34px,9vw,62px)] max-md:w-[clamp(34px,9vw,62px)]" aria-hidden="true" />
          <span>Artisanal</span>
        </div>
        <h1 className="mt-1 text-[clamp(30px,3.7vw,46px)] font-medium uppercase leading-[1.05] tracking-[-0.055em] max-md:mt-px max-md:text-[clamp(30px,7.6vw,57px)] max-md:leading-[0.99] max-md:tracking-[-0.06em] max-[380px]:text-[29px]">
          <span className="block whitespace-nowrap">Baked fresh</span>
          <span className="block whitespace-nowrap pl-[10%]">Daily for your</span>
          <span className="flex items-baseline gap-[10px] pl-[1%] max-md:gap-2">
            Moments
          </span>
        </h1>
      </div>

      <button
        className="absolute right-[7%] top-[16%] z-[4] aspect-[1.75] w-[min(26vw,300px)] overflow-visible rounded-[18px] border-0 bg-white p-0 shadow-[0_12px_32px_rgba(50,42,32,0.16)] max-md:right-[6%] max-md:top-[27%] max-md:w-[min(34vw,150px)] max-md:rounded-[14px]"
        onClick={() => navigate("/shop")}
        aria-label="Explore our cakes"
      >
        <span className="absolute inset-0 overflow-hidden rounded-[inherit]">
          <img
            src="/bg2.jpg"
            alt="A chocolate cake decorated with fresh berries"
            className="h-full w-full object-cover transition duration-300 hover:scale-[1.035]"
          />
        </span>
        <span className="absolute -right-[16px] -top-[16px] grid size-[clamp(42px,5vw,58px)] place-items-center rounded-full border-4 border-[#f0ede6] bg-white text-[#191817] shadow-[0_8px_20px_rgba(50,42,32,0.12)] max-md:-right-[10px] max-md:-top-[10px] max-md:size-[clamp(36px,10vw,44px)] max-md:border-[3px]">
          <ArrowUpRight className="size-5 max-md:size-4" />
        </span>
      </button>

      <div
        className="pointer-events-none absolute left-[2.8%] top-[55%] z-0 origin-bottom-left scale-x-[1.38] whitespace-nowrap text-[clamp(80px,11.5vw,150px)] font-black uppercase leading-[0.78] tracking-[-0.045em] text-white drop-shadow-[0_2px_6px_rgba(84,69,48,0.08)] max-md:left-0 max-md:top-[52%] max-md:scale-x-100 max-md:text-[clamp(52px,13vw,100px)] max-md:leading-[0.82] max-md:tracking-[-0.08em] max-[500px]:text-[clamp(42px,11vw,52px)]"
        aria-hidden="true"
      >
        Sweet
      </div>
      <div
        className="pointer-events-none absolute bottom-[5%] right-[2.8%] z-[2] origin-bottom-right scale-x-[1.38] whitespace-nowrap text-[clamp(80px,11.5vw,150px)] font-black uppercase leading-[0.78] tracking-[-0.045em] text-white drop-shadow-[0_2px_6px_rgba(84,69,48,0.08)] max-md:bottom-[21%] max-md:right-[4%] max-md:scale-x-100 max-md:text-[clamp(52px,13vw,100px)] max-md:leading-[0.82] max-md:tracking-[-0.08em] max-[650px]:bottom-[19%] max-[500px]:bottom-[24%] max-[500px]:right-[14%] max-[500px]:text-[clamp(42px,11vw,52px)]"
        aria-hidden="true"
      >
        Bites
      </div>

      <div className="absolute right-[2.5%] top-[42%] z-[5] flex flex-col items-center gap-[3px] rounded-full border border-white/80 bg-white/[0.72] p-[5px] backdrop-blur-md max-md:bottom-[11%] max-md:right-[4%] max-md:top-auto max-md:gap-px max-md:p-1">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="grid h-9 w-9 place-items-center rounded-full text-[#292724] transition-colors duration-200 hover:bg-[#df2862] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#df2862] max-md:h-[30px] max-md:w-[30px]"
        >
          <Instagram className="size-[18px] max-md:size-4" />
        </a>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
          className="grid h-9 w-9 place-items-center rounded-full text-base font-bold text-[#292724] transition-colors duration-200 hover:bg-[#df2862] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#df2862] max-md:h-[30px] max-md:w-[30px] max-md:text-sm"
        >
          f
        </a>
        <a
          href="https://x.com"
          target="_blank"
          rel="noreferrer"
          aria-label="X"
          className="grid h-9 w-9 place-items-center rounded-full text-base font-bold text-[#292724] transition-colors duration-200 hover:bg-[#df2862] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#df2862] max-md:h-[30px] max-md:w-[30px] max-md:text-sm"
        >
          𝕏
        </a>
      </div>

      <div className="absolute bottom-[3%] left-[2.8%] z-[4] w-[min(390px,36%)] max-md:bottom-[8%] max-md:left-[4%] max-md:w-[min(390px,72%)] max-[380px]:w-[72%]">
        <div className="flex gap-4 max-md:w-full max-md:gap-[10px] max-[380px]:gap-[7px]">
          <button
            className="min-h-12 rounded-full bg-[#e52b66] px-[30px] text-[13px] font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#c91e55] max-md:min-h-[clamp(44px,8vw,61px)] max-md:flex-1 max-md:px-3 max-md:text-[clamp(12px,3.2vw,16px)] max-[380px]:px-2 max-[380px]:text-[11px]"
            onClick={() => navigate("/shop")}
          >
            Order Now
          </button>
          <button
            className="min-h-12 rounded-full bg-white px-[30px] text-[13px] font-medium text-[#191817] transition hover:-translate-y-0.5 hover:bg-[#f7f5f0] max-md:min-h-[clamp(44px,8vw,61px)] max-md:flex-1 max-md:px-3 max-md:text-[clamp(12px,3.2vw,16px)] max-[380px]:px-2 max-[380px]:text-[11px]"
            onClick={() => navigate("/shop")}
          >
            Explore Menu
          </button>
        </div>
      </div>

    </section>
  );
}
