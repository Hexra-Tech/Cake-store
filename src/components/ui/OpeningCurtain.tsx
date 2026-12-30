import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const CRITICAL_IMAGES = ["/logo.png", "/webhero.png", "/mobilehero.png"];

const TWINKLE_STARS = [
  { top: "-18%", left: "12%", delay: 0, size: 18 },
  { top: "-10%", right: "-16%", delay: 0.3, size: 22 },
  { bottom: "-14%", left: "-14%", delay: 0.6, size: 16 },
  { bottom: "-18%", right: "10%", delay: 0.9, size: 20 },
  { top: "38%", left: "-24%", delay: 0.45, size: 14 },
  { top: "42%", right: "-24%", delay: 0.75, size: 15 },
];

export const OpeningCurtain: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let mounted = true;

    const preloadImage = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    const minDelay = new Promise<void>((resolve) => setTimeout(resolve, 1600));
    const maxTimeout = new Promise<void>((resolve) => setTimeout(resolve, 2800));

    Promise.race([
      Promise.all([minDelay, ...CRITICAL_IMAGES.map(preloadImage)]),
      maxTimeout,
    ]).then(() => {
      if (mounted) setVisible(false);
    });

    return () => {
      mounted = false;
    };
  }, []);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          transition={{ duration: 1.25 }}
          className="fixed inset-0 z-[100] pointer-events-none"
        >
          {/* Irregular 4-Panel Pink Curtains */}
          {/* Top-Left -> slides UP */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-105%" }}
            transition={{ duration: 1.05, delay: 0.05, ease }}
            className="absolute top-0 left-0 h-[54%] w-[56%] bg-[#f9d7e3]"
          />

          {/* Top-Right -> slides RIGHT */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ duration: 1.15, delay: 0.12, ease }}
            className="absolute top-0 right-0 h-[48%] w-[48%] bg-[#f6c4d5]"
          />

          {/* Bottom-Left -> slides LEFT */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "-105%" }}
            transition={{ duration: 1.1, delay: 0.18, ease }}
            className="absolute bottom-0 left-0 h-[48%] w-[48%] bg-[#f6c4d5]"
          />

          {/* Bottom-Right -> slides DOWN */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "105%" }}
            transition={{ duration: 1.2, delay: 0.08, ease }}
            className="absolute bottom-0 right-0 h-[54%] w-[56%] bg-[#f9d7e3]"
          />

          {/* Center Standalone Logo + Rotating Twinkling Stars */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.75, ease }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="relative flex items-center justify-center">
              {/* Rotating Orbit of Twinkling Stars */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                className="absolute inset-0"
              >
                {TWINKLE_STARS.map((star, idx) => (
                  <motion.svg
                    key={idx}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    style={{
                      top: star.top,
                      left: star.left,
                      right: star.right,
                      bottom: star.bottom,
                      width: star.size,
                      height: star.size,
                    }}
                    animate={{
                      scale: [0.6, 1.25, 0.6],
                      opacity: [0.35, 1, 0.35],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.6,
                      delay: star.delay,
                      ease: "easeInOut",
                    }}
                    className="absolute text-[#e61e5b]"
                  >
                    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                  </motion.svg>
                ))}
              </motion.div>

              <img
                src="/logo.png"
                alt="Ɛvivi Bakery"
                className="relative z-10 h-24 w-auto sm:h-28 object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
