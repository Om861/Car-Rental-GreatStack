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
    <section className="px-3 md:px-0 py-16 mb-24 relative isolate overflow-hidden">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative overflow-hidden max-w-6xl mx-auto min-h-[520px]
        rounded-[34px] border border-gray-200/70 bg-white/60 backdrop-blur-2xl
        shadow-[0_55px_140px_-75px_rgba(15,23,42,0.35)]"
      >
        {/* ================= PREMIUM FINAL DIMENSION BACKGROUND ================= */}
        <div className="absolute inset-0 -z-10">
          {/* Pastel base gradient (newsletter vibe) */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#EEF2FF] via-[#ECFEFF] to-[#F8FAFC]" />

          {/* Soft tint */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-sky-400/10" />

          {/* Spotlight glow (moves with mouse) */}
          <div
            className="absolute inset-0 opacity-[0.55] pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${50 + parallax.dx * 18}% ${
                45 + parallax.dy * 18
              }%, rgba(37,99,235,0.18), transparent 55%)`,
            }}
          />

          {/* Premium dotted grid */}
          <div className="absolute inset-0 opacity-[0.10]">
            <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(15,23,42,0.20)_1px,transparent_0)] [background-size:18px_18px]" />
          </div>

          {/* Floating blurred blobs */}
          <div className="pointer-events-none absolute -top-28 -left-28 h-96 w-96 rounded-full bg-primary/15 blur-3xl animate-[float_9s_ease-in-out_infinite]" />
          <div className="pointer-events-none absolute -bottom-32 -right-32 h-[520px] w-[520px] rounded-full bg-sky-400/15 blur-3xl animate-[float_11s_ease-in-out_infinite]" />

          {/* Glow ring border */}
          <div className="pointer-events-none absolute -inset-[3px] rounded-[36px] bg-gradient-to-r from-primary/15 via-transparent to-sky-400/15 blur-xl opacity-80" />

          {/* Mini particles */}
          <div className="pointer-events-none absolute inset-0 opacity-55">
            <span className="absolute left-[12%] top-[24%] h-2 w-2 rounded-full bg-slate-400/40 animate-ping" />
            <span className="absolute left-[26%] top-[12%] h-1.5 w-1.5 rounded-full bg-slate-400/35 animate-ping" />
            <span className="absolute right-[18%] top-[22%] h-2 w-2 rounded-full bg-slate-400/35 animate-ping" />
            <span className="absolute right-[25%] bottom-[18%] h-1.5 w-1.5 rounded-full bg-slate-400/35 animate-ping" />
            <span className="absolute left-[56%] bottom-[14%] h-1.5 w-1.5 rounded-full bg-slate-400/35 animate-ping" />
          </div>

          {/* Soft overlay */}
          <div className="absolute inset-0 bg-white/35" />
        </div>

        {/* ================= CONTENT ================= */}
        <div className="relative flex flex-col md:flex-row md:items-center items-center justify-between gap-12 px-7 sm:px-10 md:px-12 lg:px-14 py-12">
          {/* LEFT CONTENT */}
          <div
            className="w-full md:max-w-[55%]"
            style={{
              transform: `translate(${parallax.dx * 7}px, ${parallax.dy * 7}px)`,
              transition: "transform 0.12s linear",
            }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-gray-200/70 px-6 py-2 backdrop-blur-xl shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-xs sm:text-sm font-black tracking-widest text-gray-700 uppercase">
                Exclusive Hosting • Premium Partner Program
              </p>
            </div>

            {/* Title */}
            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-slate-900">
              Own a{" "}
              <span className="text-primary drop-shadow-[0_18px_50px_rgba(37,99,235,0.35)]">
                Luxury
              </span>{" "}
              Car?
            </h2>

            {/* Description */}
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Monetize your vehicle effortlessly by listing it on{" "}
              <span className="font-black text-slate-900">CarRental</span>.
            </p>

            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              We handle{" "}
              <span className="font-bold text-slate-800">insurance</span>,{" "}
              <span className="font-bold text-slate-800">
                driver verification
              </span>{" "}
              and{" "}
              <span className="font-bold text-slate-800">secure payments</span>{" "}
              — so you earn passive income, stress-free.
            </p>

            {/* Trust chips */}
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/70 border border-gray-200/70 px-4 py-2 text-xs font-bold text-slate-700 shadow-sm">
                ✅ Verified Drivers
              </span>
              <span className="rounded-full bg-white/70 border border-gray-200/70 px-4 py-2 text-xs font-bold text-slate-700 shadow-sm">
                🔒 Secure Payments
              </span>
              <span className="rounded-full bg-white/70 border border-gray-200/70 px-4 py-2 text-xs font-bold text-slate-700 shadow-sm">
                🛡 Insurance Included
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="group relative overflow-hidden rounded-full bg-primary px-7 py-3 text-sm sm:text-base font-black text-white
                shadow-[0_40px_90px_-55px_rgba(37,99,235,0.55)] cursor-pointer"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative z-10 flex items-center gap-2">
                  List your car <span className="opacity-80">→</span>
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full border border-gray-200/70 bg-white/60 px-7 py-3 text-sm sm:text-base font-black text-slate-700
                backdrop-blur-xl transition-all duration-300 hover:bg-white cursor-pointer"
              >
                Explore marketplace
              </motion.button>
            </div>

            {/* Mini stats */}
            <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl">
              <div className="rounded-2xl bg-white/70 border border-gray-200/70 backdrop-blur-xl px-4 py-3 shadow-sm">
                <p className="text-xl font-black text-slate-900">4.9★</p>
                <p className="text-xs text-slate-500 font-semibold">
                  Host Rating
                </p>
              </div>
              <div className="rounded-2xl bg-white/70 border border-gray-200/70 backdrop-blur-xl px-4 py-3 shadow-sm">
                <p className="text-xl font-black text-slate-900">Fast</p>
                <p className="text-xs text-slate-500 font-semibold">
                  Approval
                </p>
              </div>
              <div className="rounded-2xl bg-white/70 border border-gray-200/70 backdrop-blur-xl px-4 py-3 shadow-sm">
                <p className="text-xl font-black text-slate-900">24/7</p>
                <p className="text-xs text-slate-500 font-semibold">Support</p>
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
              className="w-full max-w-[440px] max-h-[260px] object-contain
              drop-shadow-[0_70px_110px_rgba(15,23,42,0.45)]"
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
