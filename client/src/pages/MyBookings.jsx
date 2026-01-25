import React, { useEffect, useState, useRef } from "react";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion, useMotionValue, useSpring } from "framer-motion";

const MyBookings = () => {
  const { axios, user, currency } = useAppContext();
  const [bookings, setBookings] = useState([]);

  const fetchMyBookings = async () => {
    try {
      const { data } = await axios.get("/api/booking/user");
      if (data.success) {
        setBookings(data.bookings);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    user && fetchMyBookings();
  }, [user]);

  // FINAL DIMENSION mouse spotlight
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.25 });
  const smy = useSpring(my, { stiffness: 120, damping: 18, mass: 0.25 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      mx.set((e.clientX - rect.left) / rect.width);
      my.set((e.clientY - rect.top) / rect.height);
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16"
    >
      {/* ===================== FINAL DIMENSION BACKDROP ===================== */}
      <div className="absolute inset-0 -z-10">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0B3DBF] to-[#A9CFFF]" />

        {/* Spotlight */}
        <motion.div
          className="absolute inset-0 opacity-[0.50]"
          style={{
            background: `radial-gradient(circle at ${smx.get() * 100}% ${
              smy.get() * 100
            }%, rgba(255,255,255,0.20), transparent 55%)`,
          }}
        />

        {/* Aurora mesh */}
        <div className="absolute inset-0 opacity-[0.32] bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.18)_0%,transparent_55%),radial-gradient(circle_at_82%_28%,rgba(255,255,255,0.16)_0%,transparent_60%),radial-gradient(circle_at_28%_88%,rgba(255,255,255,0.14)_0%,transparent_60%)] animate-[meshMove_10s_ease-in-out_infinite]" />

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
      </div>

      {/* ===================== HEADER ===================== */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative max-w-7xl mx-auto"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-5 py-2 backdrop-blur-xl">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300"></span>
          </span>
          <p className="text-xs sm:text-sm font-black tracking-widest text-white/85 uppercase">
           My Bookings
          </p>
        </div>

        <div className="mt-6">
          <Title
            title="My Bookings"
            subTitle="View and manage all your luxury rentals in one place."
            align="left"
          />
        </div>

        <p className="mt-3 text-white/70 text-sm max-w-2xl">
          Your rentals, dates, and booking status are displayed in a premium
          dashboard style for a cinematic experience.
        </p>
      </motion.div>

      {/* ===================== BOOKINGS LIST ===================== */}
      <div className="relative max-w-7xl mx-auto pb-20">
        {bookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-14 rounded-3xl border border-white/15 bg-white/10 backdrop-blur-2xl shadow-[0_45px_120px_-60px_rgba(0,0,0,0.75)] p-10 text-center"
          >
            <p className="text-white font-black text-xl">No bookings yet 🚗✨</p>
            <p className="text-white/70 mt-2 text-sm">
              Book your first ride and it will appear here.
            </p>
          </motion.div>
        ) : (
          <div className="mt-12 space-y-6">
            {bookings.map((booking, index) => {
              const status = booking.status?.toLowerCase();
              const isConfirmed = status === "confirmed";

              return (
                <motion.div
                  key={booking._id}
                  initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-[28px] border border-white/15 bg-white/10 backdrop-blur-2xl
                  shadow-[0_55px_140px_-70px_rgba(0,0,0,0.85)] hover:-translate-y-1 transition-all duration-500"
                >
                  {/* Glow ring */}
                  <div className="pointer-events-none absolute -inset-[2px] rounded-[30px] bg-gradient-to-r from-white/20 via-transparent to-white/15 blur-xl opacity-60 group-hover:opacity-90 transition duration-500" />

                  {/* Shine effect */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
                    <div className="absolute -left-[60%] top-0 h-full w-[60%] rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-xl animate-[shine_1.6s_ease-in-out]" />
                  </div>

                  <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6 p-6 md:p-7">
                    {/* ============ CAR IMAGE + INFO ============ */}
                    <div className="md:col-span-1">
                      <div className="relative rounded-2xl overflow-hidden border border-white/10">
                        <img
                          src={booking.car.image}
                          alt=""
                          className="w-full h-auto aspect-video object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                        <div className="absolute bottom-3 left-3 rounded-full bg-white/10 border border-white/15 backdrop-blur-xl px-4 py-1.5 text-xs text-white/90 font-bold">
                          #{index + 1} Booking
                        </div>
                      </div>

                      <p className="text-lg font-black mt-4 text-white">
                        {booking.car.brand} {booking.car.model}
                      </p>
                      <p className="text-white/70 text-sm">
                        {booking.car.year} • {booking.car.category} •{" "}
                        {booking.car.location}
                      </p>
                    </div>

                    {/* ============ BOOKING INFO ============ */}
                    <div className="md:col-span-2 flex flex-col justify-between">
                      {/* Top row pills */}
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-black tracking-wide border backdrop-blur-xl
                          ${
                            isConfirmed
                              ? "bg-emerald-400/15 text-emerald-100 border-emerald-300/20"
                              : "bg-red-400/15 text-red-100 border-red-300/20"
                          }`}
                        >
                          {booking.status}
                        </span>

                        <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-white/10 text-white/80 border border-white/15">
                          Pick-up: {booking.car.location}
                        </span>
                      </div>

                      <div className="mt-5 space-y-4">
                        {/* Rental Period */}
                        <div className="flex items-start gap-3">
                          <div className="h-10 w-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                            <img
                              src={assets.calendar_icon_colored}
                              alt=""
                              className="w-5 h-5"
                            />
                          </div>

                          <div>
                            <p className="text-white/70 text-xs font-black tracking-widest uppercase">
                              Rental Period
                            </p>
                            <p className="text-white font-semibold">
                              {booking.pickupDate.split("T")[0]}{" "}
                              <span className="text-white/60">→</span>{" "}
                              {booking.returnDate.split("T")[0]}
                            </p>
                          </div>
                        </div>

                        {/* Location */}
                        <div className="flex items-start gap-3">
                          <div className="h-10 w-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                            <img
                              src={assets.location_icon_colored}
                              alt=""
                              className="w-5 h-5"
                            />
                          </div>

                          <div>
                            <p className="text-white/70 text-xs font-black tracking-widest uppercase">
                              Pick-up Location
                            </p>
                            <p className="text-white font-semibold">
                              {booking.car.location}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ============ PRICE ============ */}
                    <div className="md:col-span-1 flex flex-col justify-between gap-6">
                      <div className="rounded-3xl bg-white/10 border border-white/15 backdrop-blur-xl p-5 text-right">
                        <p className="text-white/65 text-xs font-black tracking-widest uppercase">
                          Total Price
                        </p>

                        <h1 className="text-3xl font-black text-yellow-200 drop-shadow-[0_20px_60px_rgba(0,0,0,0.7)] mt-2">
                          {currency} {booking.price}
                        </h1>

                        <p className="text-white/60 text-xs mt-2">
                          Booked on {booking.createdAt.split("T")[0]}
                        </p>
                      </div>

                      {/* Small bottom badge */}
                      <div className="flex justify-end">
                        <span className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs font-bold backdrop-blur-xl">
                          Secure Booking ✅
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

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
          @keyframes shine {
            0% { transform: translateX(-20%); opacity: 0.0; }
            20% { opacity: 1; }
            100% { transform: translateX(220%); opacity: 0.0; }
          }
        `}
      </style>
    </section>
  );
};

export default MyBookings;
