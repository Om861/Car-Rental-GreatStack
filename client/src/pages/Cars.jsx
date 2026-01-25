import React, { useEffect, useRef, useState } from "react";
import Title from "../components/Title";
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

  // ✅ FINAL DIMENSION Spotlight Follow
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
      {/* =================== FINAL DIMENSION HEADER =================== */}
      <div className="relative">
        {/* Background Layer */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0B3DBF] to-[#A9CFFF]" />

          {/* Spotlight */}
          <motion.div
            className="absolute inset-0 opacity-[0.45]"
            style={{
              background: `radial-gradient(circle at ${smx.get() * 100}% ${
                smy.get() * 100
              }%, rgba(255,255,255,0.18), transparent 55%)`,
            }}
          />

          {/* Aurora mesh */}
          <div className="absolute inset-0 opacity-[0.30] bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.18)_0%,transparent_55%),radial-gradient(circle_at_82%_28%,rgba(255,255,255,0.16)_0%,transparent_60%),radial-gradient(circle_at_28%_88%,rgba(255,255,255,0.14)_0%,transparent_60%)] animate-[meshMove_10s_ease-in-out_infinite]" />

          {/* Grid */}
          <div className="absolute inset-0 opacity-[0.12]">
            <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] [background-size:18px_18px]" />
          </div>

          {/* Noise */}
          <div className="absolute inset-0 opacity-[0.10] mix-blend-overlay pointer-events-none">
            <div className="h-full w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
          </div>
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
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-5 py-2 backdrop-blur-xl"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300"></span>
            </span>
            <p className="text-xs sm:text-sm font-black tracking-widest text-white/85 uppercase">
              Marketplace
            </p>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
            className="mt-6 text-4xl md:text-6xl font-black leading-tight text-white drop-shadow-[0_30px_80px_rgba(0,0,0,0.7)]"
          >
            Available{" "}
            <span className="text-yellow-200 drop-shadow-[0_25px_60px_rgba(0,0,0,0.55)]">
              Cars
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-4 max-w-2xl text-white/80 text-sm sm:text-base leading-relaxed"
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
            <div className="relative overflow-hidden rounded-full border border-white/15 bg-white/10 backdrop-blur-2xl shadow-[0_45px_120px_-70px_rgba(0,0,0,0.75)]">
              {/* Glow */}
              <div className="pointer-events-none absolute -inset-[2px] rounded-full bg-gradient-to-r from-white/20 via-transparent to-white/15 blur-xl opacity-70" />

              <div className="relative flex items-center gap-3 px-5 py-3">
                <img
                  src={assets.search_icon}
                  alt="Search"
                  className="w-5 opacity-80"
                />
                <input
                  onChange={(e) => setInput(e.target.value)}
                  value={input}
                  type="text"
                  placeholder="Search by brand, model, category, transmission..."
                  className="w-full bg-transparent outline-none text-white placeholder:text-white/50 font-semibold"
                />
                <img
                  src={assets.filter_icon}
                  alt="Filter"
                  className="w-5 opacity-80"
                />
              </div>
            </div>

            {/* Search Info Pills */}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {isSearchData ? (
                <>
                  <div className="rounded-full bg-white/10 border border-white/15 px-4 py-2 text-xs sm:text-sm text-white/85 backdrop-blur-xl">
                    📍 <span className="font-black text-white">{pickupLocation}</span>
                  </div>
                  <div className="rounded-full bg-white/10 border border-white/15 px-4 py-2 text-xs sm:text-sm text-white/85 backdrop-blur-xl">
                    🗓 Pickup:{" "}
                    <span className="font-black text-white">{pickupDate}</span>
                  </div>
                  <div className="rounded-full bg-white/10 border border-white/15 px-4 py-2 text-xs sm:text-sm text-white/85 backdrop-blur-xl">
                    ✅ Return:{" "}
                    <span className="font-black text-white">{returnDate}</span>
                  </div>
                </>
              ) : (
                <div className="rounded-full bg-white/10 border border-white/15 px-4 py-2 text-xs sm:text-sm text-white/85 backdrop-blur-xl">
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
        transition={{ duration: 0.7, delay: 0.4 }}
        className="px-6 md:px-16 lg:px-24 xl:px-32 py-16"
      >
        {/* Top Info Bar */}
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-gray-600 font-semibold">
            Showing{" "}
            <span className="text-gray-900 font-black">{filteredCars.length}</span>{" "}
            cars
          </p>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-gray-200 bg-white/70 px-4 py-2 text-xs font-bold text-gray-700 backdrop-blur-xl">
              ✅ Verified Listings
            </span>
            <span className="rounded-full border border-gray-200 bg-white/70 px-4 py-2 text-xs font-bold text-gray-700 backdrop-blur-xl">
              🔒 Secure Payment
            </span>
            <span className="rounded-full border border-gray-200 bg-white/70 px-4 py-2 text-xs font-bold text-gray-700 backdrop-blur-xl">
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
            <div className="rounded-[28px] border border-gray-200 bg-white/70 backdrop-blur-xl shadow-[0_30px_80px_-35px_rgba(0,0,0,0.18)] p-10">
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
