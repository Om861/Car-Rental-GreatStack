import React from "react";
import { assets } from "../assets/assets";
import { motion } from "motion/react";

const Footer = () => {
  return (
    <footer className="relative mt-28 md:mt-40">
      {/* FINAL DIMENSION Background Layer */}
      <div className="absolute inset-0 -z-10">
        {/* Soft gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-white to-purple-500/10" />
        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.10]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.22)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>
        {/* Blobs */}
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -bottom-28 -right-28 h-[420px] w-[420px] rounded-full bg-purple-500/15 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        viewport={{ once: true }}
        className="px-6 md:px-16 lg:px-24 xl:px-32"
      >
        {/* Main Footer Card */}
        <div className="relative overflow-hidden rounded-[28px] border border-gray-200/70 bg-white/70 backdrop-blur-xl shadow-[0_30px_95px_-45px_rgba(0,0,0,0.22)]">
          {/* Glow ring */}
          <div className="pointer-events-none absolute -inset-[3px] rounded-[30px] bg-gradient-to-r from-primary/15 via-transparent to-purple-500/15 blur-xl opacity-70" />

          <div className="relative px-6 sm:px-10 py-10">
            {/* Top Grid */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              viewport={{ once: true }}
              className="flex flex-wrap justify-between items-start gap-12 pb-8 border-b border-gray-200/70"
            >
              {/* Brand */}
              <div className="max-w-sm">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <img
                    src={assets.logo}
                    alt="logo"
                    className="h-8 md:h-9 drop-shadow-sm"
                  />
                  <span className="hidden sm:block h-7 w-[1px] bg-gray-200" />
                  <p className="hidden sm:block text-xs font-black tracking-widest text-gray-500 uppercase">
                    Premium Rentals
                  </p>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.28 }}
                  viewport={{ once: true }}
                  className="mt-4 text-sm text-gray-600 leading-relaxed"
                >
                  Premium car rental service with a wide selection of luxury and
                  everyday vehicles for all your driving needs.
                </motion.p>

                {/* Social Buttons */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.36 }}
                  viewport={{ once: true }}
                  className="mt-6 flex items-center gap-3"
                >
                  {[
                    { icon: assets.facebook_logo, name: "Facebook" },
                    { icon: assets.instagram_logo, name: "Instagram" },
                    { icon: assets.twitter_logo, name: "Twitter" },
                    { icon: assets.gmail_logo, name: "Gmail" },
                  ].map((s, idx) => (
                    <a
                      key={idx}
                      href="#"
                      aria-label={s.name}
                      className="group h-10 w-10 rounded-full border border-gray-200 bg-white/70 backdrop-blur-md
                      shadow-sm flex items-center justify-center transition-all duration-300
                      hover:-translate-y-1 hover:bg-white hover:shadow-md"
                    >
                      <img
                        src={s.icon}
                        className="w-5 h-5 opacity-80 group-hover:opacity-100 transition"
                        alt=""
                      />
                    </a>
                  ))}
                </motion.div>
              </div>

              {/* Links Columns */}
              {[
                {
                  title: "Quick Links",
                  links: ["Home", "Browse Cars", "List Your Car", "About Us"],
                },
                {
                  title: "Resources",
                  links: [
                    "Help Center",
                    "Terms of Service",
                    "Privacy Policy",
                    "Insurance",
                  ],
                },
                {
                  title: "Contact",
                  links: [
                    "Manipal University",
                    "Jaipur, Rajasthan",
                    "+91 9341756503",
                    "nishantsinha233@gmail.com",
                  ],
                },
              ].map((col, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.28 + i * 0.12 }}
                  viewport={{ once: true }}
                  className="min-w-[180px]"
                >
                  <h2 className="text-sm font-black tracking-widest text-gray-800 uppercase">
                    {col.title}
                  </h2>

                  <ul className="mt-4 flex flex-col gap-2 text-sm text-gray-600">
                    {col.links.map((l, idx) => (
                      <li key={idx}>
                        <a
                          href="#"
                          className="group relative w-fit inline-block hover:text-primary transition"
                        >
                          {l}
                          <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>

            {/* Bottom Bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              viewport={{ once: true }}
              className="mt-6 flex flex-col md:flex-row gap-3 items-center justify-between text-sm text-gray-500"
            >
              <p className="text-center md:text-left">
                © {new Date().getFullYear()}{" "}
                <span className="font-bold text-gray-700">Brand</span>. All
                rights reserved.
              </p>

              <ul className="flex items-center gap-3 text-sm">
                {["Privacy", "Terms", "Cookies"].map((x, idx) => (
                  <React.Fragment key={idx}>
                    <li>
                      <a
                        href="#"
                        className="font-semibold hover:text-primary transition"
                      >
                        {x}
                      </a>
                    </li>
                    {idx !== 2 && <li className="text-gray-300">|</li>}
                  </React.Fragment>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
