import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";

const Newsletter = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      el.style.setProperty("--mx", `${x}%`);
      el.style.setProperty("--my", `${y}%`);
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="relative px-4 md:px-10 my-16 md:my-24">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.35 }}
        className="relative max-w-5xl mx-auto overflow-hidden rounded-[34px]
        border border-white/20 bg-white/60 backdrop-blur-2xl
        shadow-[0_50px_140px_-70px_rgba(0,0,0,0.55)]"
      >
        {/* ===== Cinematic Glow Ring ===== */}
        <div className="pointer-events-none absolute -inset-[3px] rounded-[36px] bg-gradient-to-r from-primary/25 via-transparent to-sky-400/25 blur-xl opacity-70" />

        {/* ===== Aurora Background ===== */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.45] bg-[radial-gradient(circle_at_20%_20%,rgba(94,111,255,0.35)_0%,transparent_55%),radial-gradient(circle_at_80%_30%,rgba(56,189,248,0.35)_0%,transparent_60%),radial-gradient(circle_at_40%_90%,rgba(168,85,247,0.25)_0%,transparent_60%)] animate-[meshMove_10s_ease-in-out_infinite]" />

        {/* ===== Mouse Spotlight (CSS variable based) ===== */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{
            background:
              "radial-gradient(circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.35), transparent 55%)",
          }}
        />

        {/* ===== Grid Texture ===== */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.12]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.25)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>

        {/* ===== Floating Particles ===== */}
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <span className="absolute left-[10%] top-[25%] h-2 w-2 rounded-full bg-white/80 animate-ping" />
          <span className="absolute left-[28%] top-[15%] h-1.5 w-1.5 rounded-full bg-white/70 animate-ping" />
          <span className="absolute right-[18%] top-[28%] h-2 w-2 rounded-full bg-white/70 animate-ping" />
          <span className="absolute right-[25%] bottom-[22%] h-1.5 w-1.5 rounded-full bg-white/70 animate-ping" />
          <span className="absolute left-[55%] bottom-[18%] h-1.5 w-1.5 rounded-full bg-white/70 animate-ping" />
        </div>

        {/* ===== Content ===== */}
        <div className="relative px-6 sm:px-10 py-10 sm:py-14 text-center">
          {/* Premium Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/50 px-5 py-2 backdrop-blur-xl shadow-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
            </span>

            <p className="text-[11px] sm:text-xs font-black tracking-widest text-gray-700 uppercase">
              Exclusive Alerts • Premium Deals
            </p>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.12 }}
            viewport={{ once: true }}
            className="mt-5 text-2xl md:text-4xl font-black text-gray-900"
          >
            Never Miss a{" "}
            <span className="text-primary drop-shadow-[0_18px_35px_rgba(95,111,255,0.35)]">
              Deal
            </span>
            !
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-3 max-w-2xl mx-auto text-sm md:text-base text-gray-600 leading-relaxed"
          >
            Subscribe to get the latest offers, new arrivals, exclusive
            discounts, and premium car rental updates — straight to your inbox.
          </motion.p>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28 }}
            viewport={{ once: true }}
            className="mt-8 flex flex-col sm:flex-row items-stretch justify-center gap-3 sm:gap-0 max-w-2xl mx-auto"
          >
            <input
              className="w-full rounded-2xl sm:rounded-r-none border border-white/40 bg-white/60 backdrop-blur-xl px-4 py-3 text-sm sm:text-base
              text-gray-800 outline-none shadow-sm focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition"
              type="email"
              placeholder="Enter your email address"
              required
            />

            <button
              type="submit"
              className="group relative overflow-hidden rounded-2xl sm:rounded-l-none bg-primary px-8 sm:px-12 py-3 text-sm sm:text-base
              font-black text-white shadow-[0_30px_90px_-40px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 transition-all duration-300"
            >
              {/* Shine */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative z-10">Subscribe</span>
            </button>
          </motion.form>

          {/* Bottom Micro Text */}
          <p className="mt-5 text-xs text-gray-500">
            🔒 No spam. Only premium updates. Unsubscribe anytime.
          </p>
        </div>

        {/* Keyframes */}
        <style>
          {`
            @keyframes meshMove {
              0%, 100% { transform: translate(0px, 0px) scale(1); }
              50% { transform: translate(-25px, 18px) scale(1.03); }
            }
          `}
        </style>
      </motion.div>
    </section>
  );
};

export default Newsletter;
