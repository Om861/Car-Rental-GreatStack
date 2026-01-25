import React from "react";
import { motion } from "motion/react";

const Title = ({ title, subTitle, align }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.4 }}
      className={`relative flex flex-col justify-center items-center text-center
      ${align === "left" ? "md:items-start md:text-left" : ""}`}
    >
      {/* Premium Badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        viewport={{ once: true }}
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-5 py-2 backdrop-blur-xl"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-40"></span>
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary"></span>
        </span>
        <p className="text-[11px] sm:text-xs font-black tracking-widest uppercase text-gray-700">
          Final Dimension Section
        </p>
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.12 }}
        viewport={{ once: true }}
        className="relative font-black text-3xl sm:text-4xl md:text-[44px] leading-tight text-gray-900"
      >
        {/* Glow */}
        <span className="absolute inset-0 blur-2xl opacity-25 bg-gradient-to-r from-primary/30 via-sky-400/30 to-purple-500/30 -z-10" />
        {title}
      </motion.h1>

      {/* Animated underline */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: "120px", opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.22, ease: "easeOut" }}
        viewport={{ once: true }}
        className="mt-4 h-[4px] rounded-full bg-gradient-to-r from-primary via-sky-400 to-purple-500 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.35)]"
      />

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.28 }}
        viewport={{ once: true }}
        className="mt-4 text-sm md:text-base text-gray-600 leading-relaxed max-w-2xl"
      >
        {subTitle}
      </motion.p>
    </motion.div>
  );
};

export default Title;
