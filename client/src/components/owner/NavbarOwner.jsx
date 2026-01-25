import React, { useEffect, useRef } from "react";
import { assets } from "../../assets/assets";
import { Link, useLocation } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import { motion, useMotionValue, useSpring } from "framer-motion";

const NavbarOwner = () => {
  const { user } = useAppContext();
  const location = useLocation();

  // FINAL DIMENSION spotlight hover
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

  const initial = (user?.name || "Owner").trim().charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="px-4 md:px-8 pt-4"
      >
        <div className="relative overflow-hidden rounded-[22px] border border-gray-200/60 bg-white/70 backdrop-blur-xl shadow-[0_25px_70px_-25px_rgba(0,0,0,0.20)]">
          {/* Glow ring */}
          <div className="pointer-events-none absolute -inset-[3px] rounded-[24px] bg-gradient-to-r from-primary/15 via-transparent to-blue-500/15 blur-xl opacity-70" />

          {/* Spotlight */}
          <motion.div
            className="absolute inset-0 opacity-[0.35] pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${smx.get() * 100}% ${
                smy.get() * 100
              }%, rgba(255,255,255,0.20), transparent 60%)`,
            }}
          />

          {/* Subtle Grid */}
          <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
            <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.28)_1px,transparent_0)] [background-size:18px_18px]" />
          </div>

          <div className="relative flex items-center justify-between px-5 sm:px-7 py-3">
            {/* Left Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src={assets.logo}
                alt="logo"
                className="h-7 sm:h-8 drop-shadow-sm"
              />

              <div className="hidden md:flex items-center gap-2 rounded-full bg-primary/5 border border-primary/10 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <p className="text-xs font-black tracking-wide text-gray-700">
                  OWNER MODE
                </p>
              </div>
            </Link>

            {/* Center Text */}
            <div className="hidden sm:flex flex-col items-center">
              <p className="text-sm font-black text-gray-800">
                Welcome,{" "}
                <span className="text-primary">
                  {user?.name || "Owner"}
                </span>
              </p>
              <p className="text-xs text-gray-500">
                Manage your cars & bookings smoothly 🚗⚡
              </p>
            </div>

            {/* Right Profile Chip */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 rounded-full border border-gray-200 bg-white/60 px-3 py-1.5 backdrop-blur-md shadow-sm">
                <div className="h-8 w-8 rounded-full bg-primary/10 text-primary font-black flex items-center justify-center">
                  {initial}
                </div>
                <div className="flex flex-col leading-tight">
                  <p className="text-xs font-black text-gray-800">
                    {user?.name || "Owner"}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    {location.pathname === "/owner"
                      ? "Dashboard"
                      : "Owner Panel"}
                  </p>
                </div>
              </div>

              {/* Mobile Welcome */}
              <p className="sm:hidden text-xs font-bold text-gray-700">
                Hi, <span className="text-primary">{user?.name || "Owner"}</span>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </header>
  );
};

export default NavbarOwner;
