import React from "react";
import Title from "./Title";
import { assets } from "../assets/assets";
import CarCard from "./CarCard";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { motion } from "motion/react";

const FeaturedSection = () => {
  const navigate = useNavigate();
  const { cars } = useAppContext();

  return (
    <section className="relative w-full overflow-hidden">
      {/* FINAL DIMENSION Background */}
      <div className="absolute inset-0 -z-10">
        {/* Soft gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-white to-purple-500/8" />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.10]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.22)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>
        {/* Blobs */}
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -bottom-28 -right-28 h-[420px] w-[420px] rounded-full bg-purple-500/15 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: true }}
        className="flex flex-col items-center py-24 px-6 md:px-16 lg:px-24 xl:px-32"
      >
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative w-full max-w-3xl text-center"
        >
          {/* Glow ring behind title */}
          <div className="pointer-events-none absolute -inset-6 rounded-[28px] bg-gradient-to-r from-primary/10 via-transparent to-purple-500/10 blur-xl opacity-70" />

          <div className="relative rounded-[26px] border border-gray-200/70 bg-white/60 backdrop-blur-xl px-6 sm:px-10 py-8 shadow-[0_30px_90px_-45px_rgba(0,0,0,0.18)]">
            {/* Badge */}
            <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-primary/5 border border-primary/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <p className="text-xs font-black tracking-widest text-gray-600 uppercase">
                Premium Selection
              </p>
            </div>

            <div className="mt-4">
              <Title
                title="Featured Vehicles"
                subTitle="Explore a premium selection of luxury vehicles ready for your next adventure."
              />
            </div>
          </div>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-14 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {cars.slice(0, 6).map((car, idx) => (
            <motion.div
              key={car._id}
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.05 }}
              viewport={{ once: true }}
            >
              <CarCard car={car} />
            </motion.div>
          ))}
        </motion.div>

        {/* Button */}
        <motion.button
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          viewport={{ once: true }}
          onClick={() => {
            navigate("/cars");
            scrollTo(0, 0);
          }}
          className="group relative mt-14 flex items-center justify-center gap-2 overflow-hidden rounded-full
          border border-gray-200 bg-white/70 backdrop-blur-xl px-8 py-4 text-sm font-black text-gray-800
          shadow-[0_25px_70px_-40px_rgba(0,0,0,0.20)]
          transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_35px_90px_-45px_rgba(0,0,0,0.30)]"
        >
          {/* shine */}
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

          {/* glow */}
          <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary/20 via-transparent to-purple-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

          <span className="relative z-10">Explore all cars</span>
          <img
            src={assets.arrow_icon}
            alt="arrow"
            className="relative z-10 w-4 opacity-80 group-hover:translate-x-1 transition"
          />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default FeaturedSection;
