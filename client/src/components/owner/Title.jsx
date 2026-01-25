import React from "react";
import { motion } from "framer-motion";

const Title = ({ title, subTitle, align = "center" }) => {
  return (
    <div
      className={`w-full ${
        align === "left"
          ? "text-left items-start"
          : "text-center items-center"
      } flex flex-col`}
    >
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 12, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="font-black text-3xl md:text-5xl tracking-tight text-gray-900"
      >
        {title}
      </motion.h1>

      {/* Glow Line */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: align === "left" ? "120px" : "150px", opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-3 h-[4px] rounded-full bg-gradient-to-r from-primary via-blue-500 to-purple-500 shadow-[0_12px_30px_-8px_rgba(37,99,235,0.7)]"
      />

      {/* Subtitle */}
      {subTitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-sm md:text-base text-gray-500/90 mt-4 max-w-2xl leading-relaxed"
        >
          {subTitle}
        </motion.p>
      )}
    </div>
  );
};

export default Title;
