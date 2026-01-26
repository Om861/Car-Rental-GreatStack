import React, { useEffect, useRef, useState } from "react";
import { assets } from "../assets/assets";
import CarCard from "../components/CarCard";
import { useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion, useMotionValue, useSpring } from "framer-motion";

const Cars = () => {
  const [searchParams] = useSearchParams();

  const pickupLocation = searchParams.get("pickupLocation");
  const pickupDate = searchParams.get("pickupDate");
  const returnDate = searchParams.get("returnDate");

  const { cars, axios } = useAppContext();

  const [input, setInput] = useState("");
  const isSearchData = pickupLocation && pickupDate && returnDate;

  const [filteredCars, setFilteredCars] = useState([]);

  // ✅ Spotlight Follow (Final Dimension)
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
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;
      mx.set(rx);
      my.set(ry);
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const applyFilter = async () => {
    if (input === "") {
      setFilteredCars(cars);
      return null;
    }

    const filtered = cars.slice().filter((car) => {
      return (
        car.brand.toLowerCase().includes(input.toLowerCase()) ||
        car.model.toLowerCase().includes(input.toLowerCase()) ||
        car.category.toLowerCase().includes(input.toLowerCase()) ||
        car.transmission.toLowerCase().includes(input.toLowerCase())
      );
    });
    setFilteredCars(filtered);
  };

  const searchCarAvailability = async () => {
    try {
      const { data } = await axios.post("/api/booking/check-availability", {
        location: pickupLocation,
        pickupDate,
        returnDate,
      });

      if (data.success) {
        setFilteredCars(data.availableCars);
        if (data.availableCars.length === 0) toast("No Cars Available 😢");
      } else {
        toast.error(data.message || "Error fetching availability");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error connecting to server");
    }
  };

  useEffect(() => {
    if (isSearchData) {
      searchCarAvailability();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    cars.length > 0 && !isSearchData && applyFilter();
  }, [input, cars]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      {/* =================== PREMIUM GLASS HEADER =================== */}
      <div className="relative">
        {/* Background Layer */}
        <div className="absolute inset-0 -z-10">
          {/* Pastel Base Gradient (Screenshot vibe) */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#EEF2FF] via-[#ECFEFF] to-[#F8FAFC]" />

          {/* Soft tint */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-sky-400/10" />

          {/* Spotlight follow */}
          <motion.div
            className="absolute inset-0 opacity-[0.55]"
            style={{
              background: `radial-gradient(circle at ${smx.get() * 100}% ${
                smy.get() * 100
              }%, rgba(37,99,235,0.18), transparent 55%)`,
            }}
          />

          {/* Aurora mesh */}
          <div className="absolute inset-0 opacity-[0.25] bg-[radial-gradient(circle_at_18%_18%,rgba(37,99,235,0.14)_0%,transparent_55%),radial-gradient(circle_at_82%_28%,rgba(14,165,233,0.13)_0%,transparent_60%),radial-gradient(circle_at_28%_88%,rgba(37,99,235,0.10)_0%,transparent_60%)] animate-[meshMove_10s_ease-in-out_infinite]" />

          {/* Premium dotted grid */}
          <div className="absolute inset-0 opacity-[0.10]">
            <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(15,23,42,0.20)_1px,transparent_0)] [background-size:18px_18px]" />
          </div>

          {/* Noise */}
          <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay pointer-events-none">
            <div className="h-full w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
          </div>

          {/* Floating blobs */}
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl animate-[float_9s_ease-in-out_infinite]" />
          <div className="absolute -bottom-28 -right-28 h-[420px] w-[420px] rounded-full bg-sky-400/15 blur-3xl animate-[float_11s_ease-in-out_infinite]" />
        </div>

        {/* Header Content */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center py-20 text-center px-5"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-gray-200/70 px-6 py-2 backdrop-blur-xl shadow-sm"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <p className="text-xs sm:text-sm font-black tracking-widest text-gray-700 uppercase">
              Exclusive Alerts • Premium Deals
            </p>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
            className="mt-6 text-4xl md:text-6xl font-black leading-tight text-slate-900"
          >
            Available{" "}
            <span className="text-primary drop-shadow-[0_18px_50px_rgba(37,99,235,0.30)]">
              Cars
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-4 max-w-2xl text-slate-600 text-sm sm:text-base leading-relaxed"
          >
            Browse premium vehicles for your next trip. Verified listings, secure
            payments, and instant booking — all in one place.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            className="mt-10 w-full max-w-2xl"
          >
            <div className="relative overflow-hidden rounded-[20px] border border-gray-200/70 bg-white/70 backdrop-blur-2xl shadow-[0_45px_120px_-80px_rgba(15,23,42,0.25)]">
              {/* Glow ring */}
              <div className="pointer-events-none absolute -inset-[2px] rounded-[22px] bg-gradient-to-r from-primary/15 via-transparent to-sky-400/15 blur-xl opacity-80" />

              <div className="relative flex items-center gap-3 px-5 py-4">
                <img
                  src={assets.search_icon}
                  alt="Search"
                  className="w-5 opacity-70"
                />
                <input
                  onChange={(e) => setInput(e.target.value)}
                  value={input}
                  type="text"
                  placeholder="Search by brand, model, category, transmission..."
                  className="w-full bg-transparent outline-none text-slate-700 placeholder:text-slate-400 font-semibold"
                />
                <img
                  src={assets.filter_icon}
                  alt="Filter"
                  className="w-5 opacity-70"
                />
              </div>
            </div>

            {/* Search Info Pills */}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {isSearchData ? (
                <>
                  <div className="rounded-full bg-white/70 border border-gray-200/70 px-4 py-2 text-xs sm:text-sm text-gray-700 backdrop-blur-xl shadow-sm">
                    📍 <span className="font-black">{pickupLocation}</span>
                  </div>
                  <div className="rounded-full bg-white/70 border border-gray-200/70 px-4 py-2 text-xs sm:text-sm text-gray-700 backdrop-blur-xl shadow-sm">
                    🗓 Pickup:{" "}
                    <span className="font-black">{pickupDate}</span>
                  </div>
                  <div className="rounded-full bg-white/70 border border-gray-200/70 px-4 py-2 text-xs sm:text-sm text-gray-700 backdrop-blur-xl shadow-sm">
                    ✅ Return:{" "}
                    <span className="font-black">{returnDate}</span>
                  </div>
                </>
              ) : (
                <div className="rounded-full bg-white/70 border border-gray-200/70 px-4 py-2 text-xs sm:text-sm text-gray-700 backdrop-blur-xl shadow-sm">
                  ⚡ Showing all cars. Use search to filter instantly.
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* =================== CAR LIST =================== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 bg-white"
      >
        {/* Top Info Bar */}
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-gray-600 font-semibold">
            Showing{" "}
            <span className="text-gray-900 font-black">{filteredCars.length}</span>{" "}
            cars
          </p>

          <div className="flex items-center gap-3 flex-wrap">
            <span className="rounded-full border border-gray-200 bg-white/70 px-4 py-2 text-xs font-bold text-gray-700 backdrop-blur-xl shadow-sm">
              ✅ Verified Listings
            </span>
            <span className="rounded-full border border-gray-200 bg-white/70 px-4 py-2 text-xs font-bold text-gray-700 backdrop-blur-xl shadow-sm">
              🔒 Secure Payment
            </span>
            <span className="rounded-full border border-gray-200 bg-white/70 px-4 py-2 text-xs font-bold text-gray-700 backdrop-blur-xl shadow-sm">
              ⚡ Instant Booking
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 max-w-7xl mx-auto">
          {filteredCars.map((car, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.06 * index }}
            >
              <CarCard car={car} />
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCars.length === 0 && (
          <div className="max-w-2xl mx-auto mt-16 text-center">
            <div className="rounded-[28px] border border-gray-200 bg-white shadow-[0_30px_80px_-35px_rgba(0,0,0,0.18)] p-10">
              <p className="text-2xl font-black text-gray-900">
                No cars found 😢
              </p>
              <p className="text-gray-600 mt-2">
                Try changing your search terms or explore other categories.
              </p>
            </div>
          </div>
        )}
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

export default Cars;
