import React, { useEffect, useRef } from "react";
import Title from "./Title";
import { assets } from "../assets/assets";
import { motion } from "motion/react";

const Testimonial = () => {
  const testimonials = [
    {
      name: "Emma Rodriguez",
      location: "Barcelona, Spain",
      image: assets.testimonial_image_1,
      testimonial:
        "Exceptional service and attention to detail. Everything was handled professionally and efficiently from start to finish. Highly recommended!",
    },
    {
      name: "Liam Johnson",
      location: "New York, USA",
      image: assets.testimonial_image_2,
      testimonial:
        "I’m truly impressed by the quality and consistency. The entire process was smooth, and the results exceeded all expectations. Thank you!",
    },
    {
      name: "Sophia Lee",
      location: "Seoul, South Korea",
      image: assets.testimonial_image_1,
      testimonial:
        "Fantastic experience! From start to finish, the team was professional, responsive, and genuinely cared about delivering great results.",
    },
  ];

  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      el.style.setProperty("--mx", `${x}%`);
      el.style.setProperty("--my", `${y}%`);
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden"
    >
      {/* =================== FINAL DIMENSION BACKGROUND =================== */}
      <div className="absolute inset-0 -z-10">
        {/* Soft Gradient Wash */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-sky-400/10" />

        {/* Spotlight */}
        <div
          className="absolute inset-0 opacity-[0.55]"
          style={{
            background:
              "radial-gradient(circle at var(--mx,50%) var(--my,50%), rgba(95,111,255,0.22), transparent 55%)",
          }}
        />

        {/* Subtle Grid */}
        <div className="absolute inset-0 opacity-[0.10]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.25)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>

        {/* Floating Blobs */}
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-[float_9s_ease-in-out_infinite]" />
        <div className="absolute -bottom-28 -right-28 h-[420px] w-[420px] rounded-full bg-sky-400/10 blur-3xl animate-[float_11s_ease-in-out_infinite]" />

        {/* Noise */}
        <div className="absolute inset-0 opacity-[0.10] mix-blend-overlay pointer-events-none">
          <div className="h-full w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
      </div>

      {/* =================== TITLE =================== */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.35 }}
        className="relative"
      >
        <Title
          title="What Our Customers Say"
          subTitle="Discover why smart travelers choose CarRental for premium rides and smooth experiences."
        />
      </motion.div>

      {/* =================== CARDS =================== */}
      <div className="mt-18 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.35 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group relative overflow-hidden rounded-[26px] border border-white/30 bg-white/70 backdrop-blur-2xl
            shadow-[0_40px_120px_-70px_rgba(0,0,0,0.45)] transition-all duration-500"
          >
            {/* Glow ring */}
            <div className="pointer-events-none absolute -inset-[3px] rounded-[28px] bg-gradient-to-r from-primary/20 via-transparent to-sky-400/20 blur-xl opacity-70" />

            {/* Hover Shine */}
            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-full transition-all duration-700" />

            <div className="relative p-6">
              {/* Top Row */}
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="relative">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary/40 to-sky-400/40 blur-lg opacity-70" />
                  <img
                    className="relative w-12 h-12 rounded-full object-cover border border-white/50"
                    src={t.image}
                    alt={t.name}
                  />
                </div>

                <div>
                  <p className="text-lg font-black text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.location}</p>
                </div>

                {/* Verified badge */}
                <div className="ml-auto">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-700">
                    ✅ Verified
                  </span>
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mt-5">
                {Array(5)
                  .fill(0)
                  .map((_, idx) => (
                    <img
                      key={idx}
                      src={assets.star_icon}
                      alt="star"
                      className="w-4 h-4"
                    />
                  ))}
                <span className="ml-2 text-xs font-bold text-gray-500">
                  5.0
                </span>
              </div>

              {/* Quote */}
              <p className="mt-4 text-gray-600 text-sm leading-relaxed font-medium">
                “{t.testimonial}”
              </p>

              {/* Bottom highlight */}
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  Premium Experience
                </div>

                <button className="text-xs font-black text-primary hover:text-primary-dull transition">
                  Read More →
                </button>
              </div>
            </div>
          </motion.div>
        ))}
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
    </section>
  );
};

export default Testimonial;
