import React, { useEffect, useRef, useState } from "react";
import { assets, cityList } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";

const Hero = () => {
  const [pickupLocation, setPickupLocation] = useState("");

  const { pickupDate, setPickupDate, returnDate, setReturnDate, navigate } =
    useAppContext();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(
      "/cars?pickupLocation=" +
        pickupLocation +
        "&pickupDate=" +
        pickupDate +
        "&returnDate=" +
        returnDate
    );
  };

  // ✅ Premium Spotlight + Comet Trail
  const ref = useRef(null);

  // spotlight normalized (0..1)
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.25 });
  const smy = useSpring(my, { stiffness: 120, damping: 18, mass: 0.25 });

  const spotlight = useMotionTemplate`
    radial-gradient(circle at ${smx * 100}% ${smy * 100}%,
    rgba(255,255,255,0.35),
    transparent 55%)
  `;

  // comet glow absolute cursor position
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const scx = useSpring(cx, { stiffness: 180, damping: 20, mass: 0.25 });
  const scy = useSpring(cy, { stiffness: 180, damping: 20, mass: 0.25 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();

      // spotlight
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;
      mx.set(rx);
      my.set(ry);

      // comet
      cx.set(e.clientX - rect.left);
      cy.set(e.clientY - rect.top);
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mx, my, cx, cy]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100vh] w-full overflow-hidden flex flex-col items-center justify-center text-center px-5"
    >
      {/* ================== PREMIUM PASTEL FINAL DIMENSION BACKGROUND ================== */}
      <div className="absolute inset-0 -z-10">
        {/* Base pastel gradient like screenshot */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#EEF2FF] via-[#ECFEFF] to-[#F8FAFC]" />

        {/* Soft tint layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-sky-400/10" />

        {/* Dynamic spotlight */}
        <motion.div
          className="absolute inset-0 opacity-[0.65]"
          style={{ background: spotlight }}
        />

        {/* Aurora mesh */}
        <div className="absolute inset-0 opacity-[0.38] bg-[radial-gradient(circle_at_18%_18%,rgba(37,99,235,0.20)_0%,transparent_55%),radial-gradient(circle_at_82%_28%,rgba(14,165,233,0.18)_0%,transparent_60%),radial-gradient(circle_at_28%_88%,rgba(99,102,241,0.16)_0%,transparent_60%)] animate-[meshMove_12s_ease-in-out_infinite]" />

        {/* Subtle dotted grid */}
        <div className="absolute inset-0 opacity-[0.12]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(15,23,42,0.22)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>

        {/* Floating blobs */}
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl animate-[float_9s_ease-in-out_infinite]" />
        <div className="absolute -bottom-28 -right-28 h-[420px] w-[420px] rounded-full bg-sky-400/20 blur-3xl animate-[float_11s_ease-in-out_infinite]" />

        {/* Premium noise */}
        <div className="absolute inset-0 opacity-[0.10] mix-blend-overlay pointer-events-none">
          <div className="h-full w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>

        {/* Cursor comet glow */}
        <motion.div
          className="pointer-events-none absolute rounded-full blur-3xl opacity-40"
          style={{
            width: 260,
            height: 260,
            left: scx,
            top: scy,
            translateX: "-50%",
            translateY: "-50%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.28), rgba(14,165,233,0.0) 70%)",
          }}
        />
      </div>

      {/* ================== CONTENT ================== */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="relative flex flex-col items-center gap-10 max-w-6xl w-full"
      >
        {/* EXCLUSIVE ALERTS badge like screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.05 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-gray-200/60 px-6 py-2 backdrop-blur-xl shadow-sm"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <p className="text-xs sm:text-sm font-black tracking-widest text-gray-700 uppercase">
            Exclusive Alerts • Premium Deals
          </p>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 22, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, delay: 0.12, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-black leading-tight text-slate-900"
        >
          Never Miss a{" "}
          <span className="text-primary drop-shadow-[0_18px_50px_rgba(37,99,235,0.35)]">
            Deal
          </span>
          !
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22 }}
          className="max-w-2xl text-slate-600 text-sm sm:text-base leading-relaxed"
        >
          Select your city, set rental dates, and book instantly. Verified owners,
          secure rentals, and premium cars — straight to your drive.
        </motion.p>

        {/* Search Capsule (Glass + Premium) */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.35, ease: "easeOut" }}
          className="relative w-full max-w-5xl overflow-hidden rounded-[28px] border border-gray-200/60 bg-white/70 backdrop-blur-2xl
          shadow-[0_45px_120px_-65px_rgba(15,23,42,0.25)]"
        >
          {/* Glow ring */}
          <div className="pointer-events-none absolute -inset-[2px] rounded-[30px] bg-gradient-to-r from-primary/15 via-transparent to-sky-400/15 blur-xl opacity-70" />

          <div className="relative flex flex-col md:flex-row items-stretch md:items-center gap-4 p-5 sm:p-6">
            {/* Inputs */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Location */}
              <div className="text-left">
                <p className="text-[11px] font-black tracking-widest text-slate-500 uppercase">
                  Pickup Location
                </p>
                <select
                  required
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-gray-200/70 bg-white/70 text-slate-800 px-4 py-3 text-sm font-semibold outline-none
                  focus:border-primary/40 focus:ring-2 focus:ring-primary/15 transition"
                >
                  <option value="">Select Location</option>
                  {cityList.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-slate-500">
                  {pickupLocation ? pickupLocation : "Please select a city"}
                </p>
              </div>

              {/* Pickup */}
              <div className="text-left">
                <p className="text-[11px] font-black tracking-widest text-slate-500 uppercase">
                  Pick-up Date
                </p>
                <input
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  className="mt-2 w-full rounded-2xl border border-gray-200/70 bg-white/70 text-slate-800 px-4 py-3 text-sm font-semibold outline-none
                  focus:border-primary/40 focus:ring-2 focus:ring-primary/15 transition"
                  required
                />
              </div>

              {/* Return */}
              <div className="text-left">
                <p className="text-[11px] font-black tracking-widest text-slate-500 uppercase">
                  Return Date
                </p>
                <input
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  type="date"
                  className="mt-2 w-full rounded-2xl border border-gray-200/70 bg-white/70 text-slate-800 px-4 py-3 text-sm font-semibold outline-none
                  focus:border-primary/40 focus:ring-2 focus:ring-primary/15 transition"
                  required
                />
              </div>
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-4 text-sm sm:text-base
              font-black text-white shadow-[0_35px_90px_-55px_rgba(37,99,235,0.55)] cursor-pointer"
            >
              {/* Shine */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <img
                src={assets.search_icon}
                alt="search"
                className="relative z-10 w-5 brightness-200"
              />
              <span className="relative z-10">Search</span>
            </motion.button>
          </div>
        </motion.form>

        {/* Mini Trust note like screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.55 }}
          className="flex items-center gap-2 text-xs text-slate-500"
        >
          <span className="h-8 w-8 rounded-full bg-white/70 border border-gray-200/60 flex items-center justify-center shadow-sm">
            🔒
          </span>
          <p className="font-semibold">
            No spam. Only premium updates. Cancel anytime.
          </p>
        </motion.div>

        {/* Car Image */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 blur-3xl opacity-30 bg-primary/20 rounded-full -z-10" />
          <motion.img
            whileHover={{ scale: 1.04, rotate: -1 }}
            transition={{ duration: 0.35 }}
            src={assets.main_car}
            alt="car"
            className="max-h-[320px] sm:max-h-[390px] drop-shadow-[0_55px_120px_rgba(15,23,42,0.45)]"
          />
        </motion.div>

        {/* Trust Stats */}
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          {[
            { t: "Verified Owners", d: "Trusted listings only" },
            { t: "Secure Payments", d: "Safe transactions" },
            { t: "24/7 Support", d: "Always here for you" },
          ].map((x, i) => (
            <div
              key={i}
              className="rounded-full bg-white/70 border border-gray-200/60 px-5 py-2 text-xs sm:text-sm text-slate-700 backdrop-blur-xl shadow-sm"
            >
              <span className="font-black text-slate-900">{x.t}</span>{" "}
              <span className="text-slate-500">• {x.d}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Keyframes */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-16px); }
          }
          @keyframes meshMove {
            0%, 100% { transform: translate(0px, 0px) scale(1); }
            50% { transform: translate(-25px, 16px) scale(1.03); }
          }
        `}
      </style>
    </section>
  );
};

export default Hero;
