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

  // FINAL DIMENSION Spotlight + Comet Trail
  const ref = useRef(null);

  // normalized (0..1) spotlight
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.25 });
  const smy = useSpring(my, { stiffness: 120, damping: 18, mass: 0.25 });

  const spotlight = useMotionTemplate`
    radial-gradient(circle at ${smx * 100}% ${smy * 100}%,
    rgba(255,255,255,0.24),
    transparent 55%)
  `;

  // absolute cursor comet glow
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const scx = useSpring(cx, { stiffness: 180, damping: 20, mass: 0.25 });
  const scy = useSpring(cy, { stiffness: 180, damping: 20, mass: 0.25 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();

      // spotlight (0..1)
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;
      mx.set(rx);
      my.set(ry);

      // comet glow (absolute px inside section)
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
      {/* ================== FINAL DIMENSION BACKGROUND ================== */}
      <div className="absolute inset-0 -z-10">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0B3DBF] to-[#A9CFFF]" />

        {/* Dynamic spotlight */}
        <motion.div
          className="absolute inset-0 opacity-[0.50]"
          style={{ background: spotlight }}
        />

        {/* Aurora mesh */}
        <div className="absolute inset-0 opacity-[0.33] bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.18)_0%,transparent_55%),radial-gradient(circle_at_82%_28%,rgba(255,255,255,0.16)_0%,transparent_60%),radial-gradient(circle_at_28%_88%,rgba(255,255,255,0.14)_0%,transparent_60%)] animate-[meshMove_10s_ease-in-out_infinite]" />

        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.12]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>

        {/* Floating blobs */}
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-[float_9s_ease-in-out_infinite]" />
        <div className="absolute -bottom-28 -right-28 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl animate-[float_11s_ease-in-out_infinite]" />

        {/* Noise */}
        <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay pointer-events-none">
          <div className="h-full w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>

        {/* Spark Particles */}
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <span className="absolute left-[12%] top-[22%] h-2 w-2 rounded-full bg-white/70 animate-ping" />
          <span className="absolute left-[28%] top-[14%] h-1.5 w-1.5 rounded-full bg-white/60 animate-ping" />
          <span className="absolute right-[18%] top-[26%] h-2 w-2 rounded-full bg-white/60 animate-ping" />
          <span className="absolute right-[25%] bottom-[18%] h-1.5 w-1.5 rounded-full bg-white/60 animate-ping" />
          <span className="absolute left-[56%] bottom-[14%] h-1.5 w-1.5 rounded-full bg-white/60 animate-ping" />
          <span className="absolute left-[72%] bottom-[22%] h-2 w-2 rounded-full bg-white/60 animate-ping" />
        </div>

        {/* Cursor Comet Glow Trail */}
        <motion.div
          className="pointer-events-none absolute rounded-full blur-3xl opacity-50"
          style={{
            width: 260,
            height: 260,
            left: scx,
            top: scy,
            translateX: "-50%",
            translateY: "-50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.35), rgba(255,255,255,0.0) 70%)",
          }}
        />
      </div>

      {/* ================== CONTENT ================== */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="relative flex flex-col items-center gap-10 max-w-5xl w-full"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-5 py-2 backdrop-blur-xl"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300"></span>
          </span>
          <p className="text-xs sm:text-sm font-black tracking-widest text-white/85 uppercase">
            Final Dimension • Premium Car Rental
          </p>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 22, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-black leading-tight text-white drop-shadow-[0_30px_80px_rgba(0,0,0,0.7)]"
        >
          Luxury Cars{" "}
          <span className="text-yellow-200 drop-shadow-[0_25px_60px_rgba(0,0,0,0.55)]">
            On Rent
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="max-w-2xl text-white/80 text-sm sm:text-base leading-relaxed"
        >
          Choose location, set dates, and drive your dream car with secure
          payments and verified rentals. Smooth booking experience at cinematic
          speed.
        </motion.p>

        {/* Search Capsule */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.35, ease: "easeOut" }}
          className="relative w-full max-w-4xl overflow-hidden rounded-[26px] border border-white/15 bg-white/10 backdrop-blur-2xl
          shadow-[0_45px_120px_-60px_rgba(0,0,0,0.75)]"
        >
          {/* Glow ring */}
          <div className="pointer-events-none absolute -inset-[2px] rounded-[28px] bg-gradient-to-r from-white/20 via-transparent to-white/15 blur-xl opacity-70" />

          <div className="relative flex flex-col md:flex-row items-stretch md:items-center gap-4 p-5 sm:p-6">
            {/* Inputs */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-left">
                <p className="text-xs font-black tracking-widest text-white/70 uppercase">
                  Pickup Location
                </p>
                <select
                  required
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 text-white px-4 py-3 text-sm font-semibold outline-none focus:border-white/30"
                >
                  <option value="" className="text-black">
                    Select Location
                  </option>
                  {cityList.map((city) => (
                    <option key={city} value={city} className="text-black">
                      {city}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-white/65">
                  {pickupLocation ? pickupLocation : "Please select a city"}
                </p>
              </div>

              <div className="text-left">
                <p className="text-xs font-black tracking-widest text-white/70 uppercase">
                  Pick-up Date
                </p>
                <input
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 text-white px-4 py-3 text-sm font-semibold outline-none focus:border-white/30"
                  required
                />
              </div>

              <div className="text-left">
                <p className="text-xs font-black tracking-widest text-white/70 uppercase">
                  Return Date
                </p>
                <input
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  type="date"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 text-white px-4 py-3 text-sm font-semibold outline-none focus:border-white/30"
                  required
                />
              </div>
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm sm:text-base
              font-black text-[#0B3DBF] shadow-[0_30px_90px_-45px_rgba(0,0,0,0.8)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-slate-200/90 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <img
                src={assets.search_icon}
                alt="search"
                className="relative z-10 w-5 opacity-80"
              />
              <span className="relative z-10">Search</span>
            </motion.button>
          </div>
        </motion.form>

        {/* Car Image */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 blur-3xl opacity-30 bg-white/30 rounded-full -z-10" />
          <motion.img
            whileHover={{ scale: 1.04, rotate: -1 }}
            transition={{ duration: 0.35 }}
            src={assets.main_car}
            alt="car"
            className="max-h-[320px] sm:max-h-[380px] drop-shadow-[0_55px_120px_rgba(0,0,0,0.85)]"
          />
        </motion.div>

        {/* Trust Stats */}
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          {[
            { t: "Verified Hosts", d: "Trusted listings only" },
            { t: "Secure Payments", d: "Safe transactions" },
            { t: "24/7 Support", d: "Always here for you" },
          ].map((x, i) => (
            <div
              key={i}
              className="rounded-full bg-white/10 border border-white/15 px-5 py-2 text-xs sm:text-sm text-white/85 backdrop-blur-xl"
            >
              <span className="font-black text-white">{x.t}</span>{" "}
              <span className="text-white/65">• {x.d}</span>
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
