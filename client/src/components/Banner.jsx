import React, { useRef, useState } from "react";
import { assets } from "../assets/assets";
import { motion } from "motion/react";

const Banner = () => {
  const ref = useRef(null);
  const [parallax, setParallax] = useState({ dx: 0, dy: 0 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;

    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width; // 0..1
    const y = (e.clientY - r.top) / r.height; // 0..1

    const dx = (x - 0.5) * 2; // -1..1
    const dy = (y - 0.5) * 2; // -1..1

    setParallax({ dx, dy });
  };

  const onLeave = () => setParallax({ dx: 0, dy: 0 });

  return (
    <section className="px-3 md:px-0">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative overflow-hidden max-w-6xl mx-auto rounded-[28px] border border-white/20
        shadow-[0_45px_120px_-50px_rgba(0,0,0,0.65)]"
      >
        {/* ================= FINAL DIMENSION BACKGROUND ================= */}
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0558FE] via-[#0B3DBF] to-[#A9CFFF]" />

        {/* Spotlight Glow */}
        <div
          className="absolute inset-0 opacity-[0.55] pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${50 + parallax.dx * 18}% ${
              45 + parallax.dy * 18
            }%, rgba(255,255,255,0.30), transparent 55%)`,
          }}
        />

        {/* Neon Edge Glow */}
        <div className="pointer-events-none absolute -inset-[3px] rounded-[30px] bg-gradient-to-r from-white/25 via-transparent to-white/20 blur-xl opacity-70" />

        {/* Subtle Grid Texture */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.14]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>

        {/* Floating Blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/12 blur-3xl animate-[float_8s_ease-in-out_infinite]" />
        <div className="pointer-events-none absolute -bottom-28 -right-28 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl animate-[float_10s_ease-in-out_infinite]" />

        {/* Tiny particles */}
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <span className="absolute left-[10%] top-[22%] h-2 w-2 rounded-full bg-white/70 animate-ping" />
          <span className="absolute left-[24%] top-[12%] h-1.5 w-1.5 rounded-full bg-white/60 animate-ping" />
          <span className="absolute right-[18%] top-[22%] h-2 w-2 rounded-full bg-white/60 animate-ping" />
          <span className="absolute right-[25%] bottom-[18%] h-1.5 w-1.5 rounded-full bg-white/60 animate-ping" />
          <span className="absolute left-[56%] bottom-[14%] h-1.5 w-1.5 rounded-full bg-white/60 animate-ping" />
        </div>

        {/* Glass overlay */}
        <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]" />

        {/* ================= CONTENT ================= */}
        <div className="relative flex flex-col md:flex-row md:items-center items-center justify-between gap-10 px-7 sm:px-10 md:px-12 lg:px-14 py-10">
          {/* LEFT CONTENT */}
          <div
            className="text-white w-full md:max-w-[55%]"
            style={{
              transform: `translate(${parallax.dx * 6}px, ${parallax.dy * 6}px)`,
              transition: "transform 0.12s linear",
            }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/20 px-4 py-2 backdrop-blur-md shadow-[0_18px_45px_-25px_rgba(0,0,0,0.9)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300"></span>
              </span>
              <p className="text-xs sm:text-sm font-black tracking-wide">
                FINAL DIMENSION • PREMIUM HOSTING PROGRAM
              </p>
            </div>

            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-black leading-tight drop-shadow-[0_25px_60px_rgba(0,0,0,0.55)]">
              Do You Own a <span className="text-yellow-200">Luxury</span> Car?
            </h2>

            <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
              Monetize your vehicle effortlessly by listing it on{" "}
              <span className="font-black text-white">CarRental</span>.
            </p>

            <p className="mt-2 text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
              We handle <span className="font-semibold">insurance</span>,{" "}
              <span className="font-semibold">driver verification</span> and{" "}
              <span className="font-semibold">secure payments</span> — so you
              earn passive income, stress-free.
            </p>

            {/* Trust chips */}
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/12 border border-white/15 px-4 py-2 text-xs font-bold backdrop-blur-md">
                ✅ Verified Drivers
              </span>
              <span className="rounded-full bg-white/12 border border-white/15 px-4 py-2 text-xs font-bold backdrop-blur-md">
                🔒 Secure Payments
              </span>
              <span className="rounded-full bg-white/12 border border-white/15 px-4 py-2 text-xs font-bold backdrop-blur-md">
                🛡 Insurance Included
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="group relative overflow-hidden rounded-full bg-white px-7 py-3 text-sm sm:text-base font-black text-[#0B3DBF]
                shadow-[0_30px_90px_-45px_rgba(0,0,0,0.85)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-slate-200/90 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative z-10 flex items-center gap-2">
                  List your car <span className="opacity-70">→</span>
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full border border-white/30 bg-white/10 px-7 py-3 text-sm sm:text-base font-black text-white
                backdrop-blur-md transition-all duration-300 hover:bg-white/20"
              >
                Explore marketplace
              </motion.button>
            </div>

            {/* Mini stats */}
            <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl">
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md px-4 py-3">
                <p className="text-xl font-black">4.9★</p>
                <p className="text-xs text-white/80">Host Rating</p>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md px-4 py-3">
                <p className="text-xl font-black">Fast</p>
                <p className="text-xs text-white/80">Approval</p>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md px-4 py-3">
                <p className="text-xl font-black">24/7</p>
                <p className="text-xs text-white/80">Support</p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-full md:w-[45%] flex justify-center md:justify-end"
            style={{
              transform: `translate(${parallax.dx * 10}px, ${parallax.dy * 10}px)`,
              transition: "transform 0.12s linear",
            }}
          >
            <motion.img
              whileHover={{ scale: 1.06, rotate: -1 }}
              transition={{ duration: 0.35 }}
              src={assets.banner_car_image}
              alt="car"
              className="w-full max-w-[420px] drop-shadow-[0_55px_95px_rgba(0,0,0,0.90)]"
            />
          </motion.div>
        </div>

        {/* Keyframes */}
        <style>
          {`
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-16px); }
            }
          `}
        </style>
      </motion.div>
    </section>
  );
};

export default Banner;
