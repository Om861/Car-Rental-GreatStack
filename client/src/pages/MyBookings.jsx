import React, { useEffect, useState, useRef, useMemo } from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion, useMotionValue, useSpring } from "framer-motion";

const MyBookings = () => {
  const { axios, user, currency } = useAppContext();
  const [bookings, setBookings] = useState([]);

  const fetchMyBookings = async () => {
    try {
      const { data } = await axios.get("/api/booking/user");
      if (data.success) setBookings(data.bookings || []);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    user && fetchMyBookings();
  }, [user]);

  // ✅ Spotlight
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

  const totalBookings = bookings.length;

  const statusCount = useMemo(() => {
    const obj = { confirmed: 0, pending: 0, cancelled: 0 };
    bookings.forEach((b) => {
      const s = (b.status || "").toLowerCase();
      if (s === "confirmed") obj.confirmed++;
      else if (s === "pending") obj.pending++;
      else if (s === "cancelled") obj.cancelled++;
    });
    return obj;
  }, [bookings]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 pb-20"
    >
      {/* ===================== WHITISH PREMIUM BACKDROP ===================== */}
      <div className="absolute inset-0 -z-10">
        {/* Base soft gradient (WHITISH) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#F8FAFF] via-[#EEF6FF] to-[#EAF9FF]" />

        {/* Dots Pattern like newsletter */}
        <div className="absolute inset-0 opacity-[0.18]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(30,64,175,0.22)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>

        {/* Soft spotlight */}
        <motion.div
          className="absolute inset-0 opacity-[0.55]"
          style={{
            background: `radial-gradient(circle at ${smx.get() * 100}% ${
              smy.get() * 100
            }%, rgba(37,99,235,0.20), transparent 55%)`,
          }}
        />

        {/* Premium blur blobs */}
        <div className="absolute -top-28 -left-28 h-[420px] w-[420px] rounded-full bg-blue-400/15 blur-3xl animate-[float_9s_ease-in-out_infinite]" />
        <div className="absolute -bottom-32 -right-32 h-[460px] w-[460px] rounded-full bg-cyan-300/18 blur-3xl animate-[float_11s_ease-in-out_infinite]" />

        {/* Subtle noise */}
        <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay pointer-events-none">
          <div className="h-full w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
      </div>

      {/* ===================== HEADER PANEL ===================== */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative max-w-7xl mx-auto"
      >
        <div className="rounded-[28px] border border-black/5 bg-white/55 backdrop-blur-2xl shadow-[0_55px_140px_-80px_rgba(0,0,0,0.18)] p-6 md:p-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-black/5 px-5 py-2 backdrop-blur-xl shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-35"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
            </span>
            <p className="text-xs sm:text-sm font-black tracking-widest text-gray-700 uppercase">
              My Bookings • Dashboard
            </p>
          </div>

          {/* Title */}
          <h1 className="mt-6 text-3xl md:text-5xl font-black text-gray-900">
            Your{" "}
            <span className="text-primary drop-shadow-[0_25px_60px_rgba(0,0,0,0.12)]">
              Rentals
            </span>
          </h1>

          <p className="mt-3 text-gray-600 text-sm md:text-base max-w-2xl">
            View all your bookings, track status, and manage your luxury trips in
            a clean premium layout.
          </p>

          {/* Mini Stats */}
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/70 border border-black/5 px-5 py-2 text-xs font-black text-gray-700 backdrop-blur-xl shadow-sm">
              Total: <span className="text-gray-900">{totalBookings}</span>
            </span>

            <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-5 py-2 text-xs font-black text-emerald-700 backdrop-blur-xl">
              Confirmed: {statusCount.confirmed}
            </span>

            <span className="rounded-full bg-yellow-400/15 border border-yellow-400/25 px-5 py-2 text-xs font-black text-yellow-700 backdrop-blur-xl">
              Pending: {statusCount.pending}
            </span>

            <span className="rounded-full bg-red-500/10 border border-red-500/20 px-5 py-2 text-xs font-black text-red-600 backdrop-blur-xl">
              Cancelled: {statusCount.cancelled}
            </span>
          </div>
        </div>
      </motion.div>

      {/* ===================== BOOKINGS LIST ===================== */}
      <div className="relative max-w-7xl mx-auto">
        {bookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-14 rounded-3xl border border-black/5 bg-white/60 backdrop-blur-2xl shadow-[0_45px_120px_-60px_rgba(0,0,0,0.18)] p-10 text-center"
          >
            <p className="text-gray-900 font-black text-xl">
              No bookings yet 🚗✨
            </p>
            <p className="text-gray-600 mt-2 text-sm">
              Book your first ride and it will appear here.
            </p>
          </motion.div>
        ) : (
          <div className="mt-12 space-y-6">
            {bookings.map((booking, index) => {
              const status = (booking.status || "").toLowerCase();
              const isConfirmed = status === "confirmed";

              const pickup = booking?.pickupDate?.split("T")[0] || "N/A";
              const ret = booking?.returnDate?.split("T")[0] || "N/A";

              const car = booking?.car;
              const carName = car ? `${car.brand} ${car.model}` : "Unknown Car";
              const carMeta = car
                ? `${car.year} • ${car.category} • ${car.location}`
                : "Car details not available";

              return (
                <motion.div
                  key={booking._id}
                  initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-[28px] border border-black/5 bg-white/55 backdrop-blur-2xl
                  shadow-[0_55px_140px_-70px_rgba(0,0,0,0.18)] hover:-translate-y-1 transition-all duration-500"
                >
                  {/* Glow ring */}
                  <div className="pointer-events-none absolute -inset-[2px] rounded-[30px] bg-gradient-to-r from-blue-500/15 via-transparent to-cyan-400/15 blur-xl opacity-40 group-hover:opacity-70 transition duration-500" />

                  {/* Shine */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
                    <div className="absolute -left-[60%] top-0 h-full w-[60%] rotate-12 bg-gradient-to-r from-transparent via-white/40 to-transparent blur-xl animate-[shine_1.6s_ease-in-out]" />
                  </div>

                  <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6 p-6 md:p-7">
                    {/* Car */}
                    <div className="md:col-span-1">
                      <div className="relative rounded-2xl overflow-hidden border border-black/5">
                        <img
                          src={
                            car?.image ||
                            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200"
                          }
                          alt=""
                          className="w-full h-auto aspect-video object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                        <div className="absolute bottom-3 left-3 rounded-full bg-white/70 border border-black/5 backdrop-blur-xl px-4 py-1.5 text-xs text-gray-800 font-black">
                          Booking #{index + 1}
                        </div>
                      </div>

                      <p className="text-lg font-black mt-4 text-gray-900">
                        {carName}
                      </p>
                      <p className="text-gray-600 text-sm">{carMeta}</p>
                    </div>

                    {/* Info */}
                    <div className="md:col-span-2 flex flex-col justify-between">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-black tracking-wide border backdrop-blur-xl
                          ${
                            isConfirmed
                              ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/20"
                              : "bg-red-500/10 text-red-600 border-red-500/20"
                          }`}
                        >
                          {booking.status}
                        </span>

                        <span className="px-3 py-1.5 rounded-full text-xs font-black bg-white/70 text-gray-700 border border-black/5">
                          📍 {car?.location || "Unknown Location"}
                        </span>
                      </div>

                      <div className="mt-5 space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="h-10 w-10 rounded-2xl bg-white/70 border border-black/5 flex items-center justify-center shadow-sm">
                            <img
                              src={assets.calendar_icon_colored}
                              alt=""
                              className="w-5 h-5"
                            />
                          </div>

                          <div>
                            <p className="text-gray-500 text-xs font-black tracking-widest uppercase">
                              Rental Period
                            </p>
                            <p className="text-gray-900 font-semibold">
                              {pickup}{" "}
                              <span className="text-gray-500">→</span> {ret}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="h-10 w-10 rounded-2xl bg-white/70 border border-black/5 flex items-center justify-center shadow-sm">
                            <img
                              src={assets.location_icon_colored}
                              alt=""
                              className="w-5 h-5"
                            />
                          </div>

                          <div>
                            <p className="text-gray-500 text-xs font-black tracking-widest uppercase">
                              Pick-up Location
                            </p>
                            <p className="text-gray-900 font-semibold">
                              {car?.location || "N/A"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="md:col-span-1 flex flex-col justify-between gap-6">
                      <div className="rounded-3xl bg-white/70 border border-black/5 backdrop-blur-xl p-5 text-right shadow-sm">
                        <p className="text-gray-500 text-xs font-black tracking-widest uppercase">
                          Total Price
                        </p>

                        <motion.h1
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.4 }}
                          className="text-3xl font-black text-primary drop-shadow-[0_20px_60px_rgba(0,0,0,0.12)] mt-2"
                        >
                          {currency} {booking.price}
                        </motion.h1>

                        <p className="text-gray-500 text-xs mt-2">
                          Booked on {booking.createdAt?.split("T")[0] || "N/A"}
                        </p>
                      </div>

                      <div className="flex justify-end">
                        <span className="px-4 py-2 rounded-full bg-white/70 border border-black/5 text-gray-700 text-xs font-black backdrop-blur-xl shadow-sm">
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
