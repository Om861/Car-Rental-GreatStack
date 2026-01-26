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
      const y = (e.clientX - rect.left) / rect.height; // ✅ fix is below
      bx.set(x);
      by.set((e.clientY - rect.top) / rect.height);
    };

    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, [bx, by]);

  // ✅ CAR STAGE (3D)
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
    setCar(cars.find((c) => c._id === id));
  }, [cars, id]);

  // ✅ FEATURES LIST (STATIC FOR ALL CARS)
  const features = [
    { name: "360° Camera", icon: assets.check_icon },
    { name: "Bluetooth Audio", icon: assets.check_icon },
    { name: "GPS Navigation", icon: assets.check_icon },
    { name: "Premium AC", icon: assets.check_icon },
    { name: "USB Fast Charging", icon: assets.check_icon },
    { name: "Rear View Assist", icon: assets.check_icon },
  ];

  return car ? (
    <section
      ref={pageRef}
      className="relative px-6 md:px-16 lg:px-24 xl:px-32 mt-14 overflow-hidden pb-16"
    >
      {/* =================== PREMIUM PASTEL BACKGROUND =================== */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#EEF2FF] via-[#ECFEFF] to-[#F8FAFC]" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-sky-400/10" />

        {/* spotlight follow */}
        <motion.div
          className="absolute inset-0 opacity-[0.55]"
          style={{
            background: `radial-gradient(circle at ${smx.get() * 100}% ${
              smy.get() * 100
            }%, rgba(37,99,235,0.18), transparent 60%)`,
          }}
        />

        {/* mesh */}
        <div className="absolute inset-0 opacity-[0.22] bg-[radial-gradient(circle_at_22%_18%,rgba(37,99,235,0.14)_0%,transparent_60%),radial-gradient(circle_at_82%_38%,rgba(14,165,233,0.13)_0%,transparent_60%),radial-gradient(circle_at_30%_88%,rgba(37,99,235,0.10)_0%,transparent_60%)] animate-[meshMove_10s_ease-in-out_infinite]" />

        {/* dotted grid */}
        <div className="absolute inset-0 opacity-[0.10]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(15,23,42,0.20)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>

        {/* noise */}
        <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none">
          <div className="h-full w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
      </div>

      {/* =================== BACK BUTTON =================== */}
      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        onClick={() => navigate(-1)}
        className="group inline-flex items-center gap-2 mb-7 text-slate-600 font-semibold cursor-pointer"
      >
        <span className="flex items-center justify-center h-10 w-10 rounded-full border border-gray-200/70 bg-white/70 backdrop-blur-xl shadow-sm transition-all duration-300 group-hover:-translate-y-1">
          <img
            src={assets.arrow_icon}
            alt="back"
            className="w-4 rotate-180 opacity-80"
          />
        </span>
        <span className="group-hover:text-primary transition">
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
          {/* =================== CAR STAGE =================== */}
          <motion.div
            ref={stageRef}
            whileHover={{
              rotateX: (0.5 - scy.get()) * 10,
              rotateY: (scx.get() - 0.5) * 10,
              scale: 1.01,
              y: -6,
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative overflow-hidden rounded-[34px] border border-gray-200/70 bg-white/70 backdrop-blur-2xl shadow-[0_70px_160px_-120px_rgba(15,23,42,0.30)]"
          >
            <motion.div
              className="pointer-events-none absolute inset-0 opacity-[0.50]"
              style={{
                background: `radial-gradient(circle at ${scx.get() * 100}% ${
                  scy.get() * 100
                }%, rgba(37,99,235,0.16), transparent 62%)`,
              }}
            />

            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -inset-[6px] rounded-[38px] bg-gradient-to-r from-primary/20 via-transparent to-sky-400/15 blur-xl opacity-75 animate-[spinSlow_12s_linear_infinite]" />
            </div>

            <div style={{ transform: "translateZ(50px)" }} className="relative">
              <img
                src={car.image}
                alt="car"
                className="w-full h-auto md:max-h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

              <div className="absolute bottom-6 right-6 rounded-2xl bg-white/75 text-slate-900 px-5 py-3 backdrop-blur-xl shadow-md border border-gray-200/60">
                <p className="text-lg font-black">
                  {currency}
                  {car.pricePerDay}
                  <span className="text-sm text-slate-500 font-semibold">
                    {" "}
                    / day
                  </span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <div>
            <h1 className="text-3xl md:text-5xl font-black text-slate-900">
              {car.brand}{" "}
              <span className="text-primary drop-shadow-[0_18px_50px_rgba(37,99,235,0.25)]">
                {car.model}
              </span>
            </h1>
            <p className="text-slate-600 font-semibold mt-3">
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
                className="relative overflow-hidden rounded-2xl border border-gray-200/70 bg-white/70 backdrop-blur-xl shadow-sm p-4 text-center"
              >
                <img src={icon} alt="" className="h-5 mx-auto mb-2 opacity-80" />
                <p className="text-sm font-black text-slate-700">{text}</p>
              </motion.div>
            ))}
          </div>

          {/* ✅ FEATURES SECTION FIXED ✅ */}
          <div className="rounded-[28px] border border-gray-200/70 bg-white/70 backdrop-blur-xl p-6 shadow-sm">
            <h2 className="text-xl font-black text-slate-900 mb-4">
              Car Features ✨
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((f) => (
                <motion.div
                  key={f.name}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="flex items-center gap-3 rounded-2xl border border-gray-200/60 bg-white/60 px-4 py-3"
                >
                  <span className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <img src={f.icon} alt="" className="h-4 opacity-90" />
                  </span>
                  <p className="text-slate-700 font-semibold text-sm">
                    {f.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="rounded-[28px] border border-gray-200/70 bg-white/70 backdrop-blur-xl p-6 shadow-sm">
            <h2 className="text-xl font-black text-slate-900 mb-3">
              Description
            </h2>
            <p className="text-slate-600 leading-relaxed">{car.description}</p>
          </div>
        </motion.div>

        {/* RIGHT SIDE: BOOKING SUMMARY */}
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
          className="relative h-max sticky top-20 overflow-hidden rounded-[34px] border border-gray-200/70 bg-white/75 backdrop-blur-2xl shadow-[0_70px_160px_-120px_rgba(15,23,42,0.35)] p-6 space-y-6"
        >
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-[0.55]"
            style={{
              background: `radial-gradient(circle at ${sbx.get() * 100}% ${
                sby.get() * 100
              }%, rgba(37,99,235,0.18), transparent 65%)`,
            }}
          />

          <div className="relative" style={{ transform: "translateZ(45px)" }}>
            <h2 className="text-slate-900 font-black text-2xl">
              Booking Summary ⚡
            </h2>

            {/* Total */}
            <div className="mt-4 rounded-2xl border border-gray-200/70 bg-white/70 px-4 py-3 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-black tracking-widest text-slate-500 uppercase">
                  Total ({totalDays || 0} Days)
                </p>
                <p className="text-lg font-black text-primary">
                  {currency}
                  {totalPrice || 0}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-5">
              <label className="text-slate-600 font-black text-sm">
                Pickup Date
              </label>
              <input
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                type="date"
                min={new Date().toISOString().split("T")[0]}
                className="w-full rounded-2xl border border-gray-200/70 bg-white/70 px-4 py-3 text-slate-700 font-semibold outline-none focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>

            <div className="flex flex-col gap-2 mt-4">
              <label className="text-slate-600 font-black text-sm">
                Return Date
              </label>
              <input
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                type="date"
                min={pickupDate || undefined}
                className="w-full rounded-2xl border border-gray-200/70 bg-white/70 px-4 py-3 text-slate-700 font-semibold outline-none focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative w-full overflow-hidden rounded-2xl bg-primary py-3.5 font-black text-white shadow-[0_35px_110px_-70px_rgba(37,99,235,0.55)] cursor-pointer mt-6"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative z-10">Book Now 🚀</span>
            </motion.button>
          </div>
        </motion.form>
      </div>

      {/* KEYFRAMES */}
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
