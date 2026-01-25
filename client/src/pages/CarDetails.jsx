import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import Loader from "../components/Loader";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CarDetails = () => {
  const { id } = useParams();
  const { cars, axios, pickupDate, setPickupDate, returnDate, setReturnDate } =
    useAppContext();

  const navigate = useNavigate();
  const [car, setCar] = useState(null);

  const currency = import.meta.env.VITE_CURRENCY;

  // ✅ PAGE SPOTLIGHT
  const pageRef = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.25 });
  const smy = useSpring(my, { stiffness: 120, damping: 18, mass: 0.25 });

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;
      mx.set(rx);
      my.set(ry);
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  // ✅ BOOKING CARD (MAGNETIC + TILT)
  const bookingRef = useRef(null);
  const bx = useMotionValue(0.5);
  const by = useMotionValue(0.5);
  const sbx = useSpring(bx, { stiffness: 140, damping: 18, mass: 0.25 });
  const sby = useSpring(by, { stiffness: 140, damping: 18, mass: 0.25 });

  useEffect(() => {
    const el = bookingRef.current;
    if (!el) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      bx.set(x);
      by.set(y);
    };

    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, [bx, by]);

  // ✅ CAR HOLOGRAM STAGE (3D)
  const stageRef = useRef(null);
  const cx = useMotionValue(0.5);
  const cy = useMotionValue(0.5);
  const scx = useSpring(cx, { stiffness: 120, damping: 18, mass: 0.25 });
  const scy = useSpring(cy, { stiffness: 120, damping: 18, mass: 0.25 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      cx.set(x);
      cy.set(y);
    };

    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, [cx, cy]);

  // ✅ TOTAL DAYS + PRICE
  const totalDays = useMemo(() => {
    if (!pickupDate || !returnDate) return 0;
    const start = new Date(pickupDate);
    const end = new Date(returnDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;
    const diff = end.getTime() - start.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  }, [pickupDate, returnDate]);

  const totalPrice = useMemo(() => {
    if (!car) return 0;
    if (!totalDays) return 0;
    return Number(car.pricePerDay) * Number(totalDays);
  }, [car, totalDays]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!pickupDate || !returnDate) {
      toast.error("Please select pickup & return dates");
      return;
    }

    if (totalDays <= 0) {
      toast.error("Return date must be after pickup date");
      return;
    }

    try {
      const { data } = await axios.post("/api/booking/create", {
        car: id,
        pickupDate,
        returnDate,
      });

      if (data.success) {
        toast.success(data.message);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    setCar(cars.find((car) => car._id === id));
  }, [cars, id]);

  return car ? (
    <section
      ref={pageRef}
      className="relative px-6 md:px-16 lg:px-24 xl:px-32 mt-14 overflow-hidden"
    >
      {/* =================== UNIQUE CINEMATIC BACKGROUND =================== */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0b3dbf] to-[#A9CFFF]" />

        {/* Spotlight */}
        <motion.div
          className="absolute inset-0 opacity-[0.40]"
          style={{
            background: `radial-gradient(circle at ${smx.get() * 100}% ${
              smy.get() * 100
            }%, rgba(255,255,255,0.20), transparent 60%)`,
          }}
        />

        {/* Aurora */}
        <div className="absolute inset-0 opacity-[0.28] bg-[radial-gradient(circle_at_22%_18%,rgba(255,255,255,0.18)_0%,transparent_60%),radial-gradient(circle_at_82%_38%,rgba(255,255,255,0.14)_0%,transparent_60%),radial-gradient(circle_at_30%_88%,rgba(255,255,255,0.12)_0%,transparent_60%)] animate-[meshMove_10s_ease-in-out_infinite]" />

        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.12]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>

        {/* Noise */}
        <div className="absolute inset-0 opacity-[0.10] mix-blend-overlay pointer-events-none">
          <div className="h-full w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
      </div>

      {/* =================== BACK BUTTON =================== */}
      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        onClick={() => navigate(-1)}
        className="group inline-flex items-center gap-2 mb-6 text-white/80 font-semibold cursor-pointer"
      >
        <span className="flex items-center justify-center h-10 w-10 rounded-full border border-white/15 bg-white/10 backdrop-blur-xl shadow-sm transition-all duration-300 group-hover:-translate-y-1">
          <img
            src={assets.arrow_icon}
            alt="back"
            className="w-4 rotate-180 opacity-90 brightness-200"
          />
        </span>
        <span className="group-hover:text-yellow-200 transition">
          Back to all cars
        </span>
      </motion.button>

      {/* =================== MAIN GRID =================== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="lg:col-span-2 space-y-10"
        >
          {/* =================== HOLOGRAM CAR STAGE =================== */}
          <motion.div
            ref={stageRef}
            whileHover={{
              rotateX: (0.5 - scy.get()) * 10,
              rotateY: (scx.get() - 0.5) * 10,
              scale: 1.01,
              y: -6,
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative overflow-hidden rounded-[34px] border border-white/15 bg-white/10 backdrop-blur-2xl shadow-[0_80px_180px_-120px_rgba(0,0,0,0.95)]"
          >
            {/* Cursor glow */}
            <motion.div
              className="pointer-events-none absolute inset-0 opacity-[0.65]"
              style={{
                background: `radial-gradient(circle at ${scx.get() * 100}% ${
                  scy.get() * 100
                }%, rgba(255,255,255,0.22), transparent 62%)`,
              }}
            />

            {/* Rotating neon ring */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -inset-[6px] rounded-[38px] bg-gradient-to-r from-white/20 via-transparent to-white/10 blur-xl opacity-70 animate-[spinSlow_12s_linear_infinite]" />
            </div>

            {/* Car Image */}
            <div style={{ transform: "translateZ(50px)" }} className="relative">
              <img
                src={car.image}
                alt="car"
                className="w-full h-auto md:max-h-[480px] object-cover"
              />

              {/* Cinematic overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Scanline effect */}
              <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:100%_6px]" />

              {/* Floating Badge */}
              <div className="absolute top-6 left-6 flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 backdrop-blur-xl">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300"></span>
                </span>
                <p className="text-xs font-black tracking-widest text-white/90 uppercase">
                  Hologram Ride Mode
                </p>
              </div>

              {/* Price Capsule */}
              <div className="absolute bottom-6 right-6 rounded-2xl bg-black/65 text-white px-5 py-3 backdrop-blur-xl shadow-lg">
                <p className="text-lg font-black">
                  {currency}
                  {car.pricePerDay}
                  <span className="text-sm text-white/70 font-semibold">
                    {" "}
                    / day
                  </span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <div>
            <h1 className="text-3xl md:text-5xl font-black text-white drop-shadow-[0_40px_80px_rgba(0,0,0,0.85)]">
              {car.brand}{" "}
              <span className="text-yellow-200">{car.model}</span>
            </h1>
            <p className="text-white/70 font-semibold mt-3">
              {car.category} • {car.year} • {car.location}
            </p>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: assets.users_icon, text: `${car.seating_capacity} Seats` },
              { icon: assets.fuel_icon, text: car.fuel_type },
              { icon: assets.car_icon, text: car.transmission },
              { icon: assets.location_icon, text: car.location },
            ].map(({ icon, text }) => (
              <motion.div
                key={text}
                whileHover={{ y: -6, scale: 1.02 }}
                className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl
                shadow-[0_35px_90px_-55px_rgba(0,0,0,0.75)] p-4 text-center"
              >
                <img
                  src={icon}
                  alt=""
                  className="h-5 mx-auto mb-2 opacity-90 brightness-200"
                />
                <p className="text-sm font-black text-white/90">{text}</p>
              </motion.div>
            ))}
          </div>

          {/* Description */}
          <div className="rounded-[28px] border border-white/15 bg-white/10 backdrop-blur-xl p-6 shadow-[0_45px_110px_-70px_rgba(0,0,0,0.75)]">
            <h2 className="text-xl font-black text-white mb-3">Description</h2>
            <p className="text-white/75 leading-relaxed">{car.description}</p>
          </div>
        </motion.div>

        {/* RIGHT SIDE: ✅ UNIQUE HUD BOOKING CARD */}
        <motion.form
          ref={bookingRef}
          onSubmit={handleSubmit}
          whileHover={{
            scale: 1.03,
            rotateX: (0.5 - sby.get()) * 10,
            rotateY: (sbx.get() - 0.5) * 10,
            y: -8,
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-max sticky top-20 overflow-hidden rounded-[34px] border border-white/15 bg-white/10 backdrop-blur-2xl
          shadow-[0_90px_220px_-140px_rgba(0,0,0,0.95)] p-6 space-y-6"
        >
          {/* Cursor glow */}
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-[0.70]"
            style={{
              background: `radial-gradient(circle at ${sbx.get() * 100}% ${
                sby.get() * 100
              }%, rgba(255,255,255,0.22), transparent 65%)`,
            }}
          />

          <div
            className="relative"
            style={{
              transform: "translateZ(45px)",
            }}
          >
            <h2 className="text-white font-black text-2xl">
              Booking HUD ⚡
            </h2>

            <p className="text-white/60 text-sm mt-1">
              Cinematic checkout experience
            </p>

            {/* Live Price */}
            <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 px-4 py-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-black tracking-widest text-white/60 uppercase">
                  Total ({totalDays || 0} days)
                </p>
                <p className="text-lg font-black text-yellow-200">
                  {currency}
                  {totalPrice || 0}
                </p>
              </div>

              {/* Progress bar */}
              <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: totalDays > 0 ? "100%" : "25%" }}
                  transition={{ duration: 0.7 }}
                  className="h-full bg-gradient-to-r from-yellow-200 via-white to-sky-200"
                />
              </div>
            </div>

            <hr className="border-white/10 my-6" />

            {/* Pickup Date */}
            <div className="flex flex-col gap-2">
              <label className="text-white/70 font-black text-sm">
                Pickup Date
              </label>
              <input
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                type="date"
                min={new Date().toISOString().split("T")[0]}
                className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white font-semibold outline-none"
                required
              />
            </div>

            {/* Return Date */}
            <div className="flex flex-col gap-2">
              <label className="text-white/70 font-black text-sm">
                Return Date
              </label>
              <input
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                type="date"
                min={pickupDate || undefined}
                className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white font-semibold outline-none"
                required
              />
            </div>

            {/* Book Button */}
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-full overflow-hidden rounded-2xl bg-white py-3.5 font-black text-[#0b3dbf]
              shadow-[0_55px_150px_-90px_rgba(0,0,0,0.95)] cursor-pointer mt-6"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-slate-200/90 to-transparent transition-transform duration-700 hover:translate-x-full" />
              <span className="relative z-10">Book Now ⚡</span>
            </motion.button>

            <p className="text-center text-xs text-white/60 font-semibold mt-2">
              Premium Secure Checkout ✅
            </p>
          </div>
        </motion.form>
      </div>

      {/* KEYFRAMES */}
      <style>
        {`
          @keyframes meshMove {
            0%, 100% { transform: translate(0px, 0px) scale(1); }
            50% { transform: translate(-25px, 16px) scale(1.03); }
          }
          @keyframes spinSlow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </section>
  ) : (
    <Loader />
  );
};

export default CarDetails;
