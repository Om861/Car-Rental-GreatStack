import React, { useEffect, useRef, useState } from "react";
import { assets, menuLinks } from "../assets/assets";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { setShowLogin, user, logout, isOwner, axios, setIsOwner } =
    useAppContext();

  const location = useLocation();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const dropdownRef = useRef(null);

  const changeRole = async () => {
    try {
      const { data } = await axios.post("/api/owner/change-role");
      if (data.success) {
        setIsOwner(true);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const activeLink = (path) =>
    location.pathname === path ||
    (path !== "/" && location.pathname.startsWith(path));

  return (
    <>
      {/* ================= FINAL DIMENSION NAVBAR ================= */}
      <header className="sticky top-0 z-[999]">
        <motion.div
          initial={{ y: -22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className={`relative mx-3 md:mx-10 mt-3`}
        >
          {/* Outer Glow Ring */}
          <div className="pointer-events-none absolute -inset-[3px] rounded-[26px] bg-gradient-to-r from-[#0B3DBF]/25 via-transparent to-[#A9CFFF]/25 blur-xl opacity-70" />

          {/* Glass Card */}
          <div
            className={`relative overflow-hidden rounded-[24px] border border-white/15 bg-white/70 backdrop-blur-2xl 
            shadow-[0_25px_75px_-25px_rgba(0,0,0,0.25)]`}
          >
            {/* Soft cinematic background inside navbar */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.15] bg-[radial-gradient(circle_at_20%_10%,rgba(11,61,191,0.35)_0%,transparent_55%),radial-gradient(circle_at_85%_40%,rgba(169,207,255,0.45)_0%,transparent_60%)]" />

            {/* Subtle grid */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.10]">
              <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.25)_1px,transparent_0)] [background-size:18px_18px]" />
            </div>

            <div className="relative flex items-center justify-between px-4 sm:px-6 py-3">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-3">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.25 }}
                  src={assets.logo}
                  alt="logo"
                  className="h-8 sm:h-9 drop-shadow-sm"
                />
                <div className="hidden lg:flex items-center gap-2 rounded-full bg-white/50 border border-white/40 px-3 py-1 backdrop-blur-xl">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <p className="text-[11px] font-black tracking-widest text-gray-700 uppercase">
                    Final Dimension
                  </p>
                </div>
              </Link>

              {/* Desktop Menu */}
              <nav className="hidden md:flex items-center gap-2 text-sm font-semibold text-gray-700">
                {menuLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.path}
                    className={`relative px-4 py-2 rounded-full transition-all duration-300
                    ${
                      activeLink(link.path)
                        ? "text-[#0B3DBF] bg-[#0B3DBF]/10"
                        : "hover:bg-black/5 hover:text-[#0B3DBF]"
                    }`}
                  >
                    {link.name}

                    {/* Animated underline */}
                    {activeLink(link.path) && (
                      <span className="absolute left-1/2 -bottom-[6px] h-[2px] w-10 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#0B3DBF] to-[#A9CFFF]" />
                    )}
                  </Link>
                ))}
              </nav>

              {/* Right Side Actions */}
              <div className="hidden md:flex items-center gap-3">
                {/* Search */}
                <div
                  className="hidden lg:flex items-center gap-2 rounded-full border border-white/30 bg-white/40 px-4 py-2 backdrop-blur-xl
                  shadow-sm hover:bg-white/55 transition"
                >
                  <img
                    src={assets.search_icon}
                    alt="search"
                    className="w-4 opacity-70"
                  />
                  <input
                    type="text"
                    className="w-44 bg-transparent outline-none placeholder:text-gray-500 text-sm font-medium"
                    placeholder="Search cars..."
                  />
                </div>

                {/* Role Button */}
                <button
                  onClick={() => (isOwner ? navigate("/owner") : changeRole())}
                  className="group relative overflow-hidden rounded-full border border-white/30 bg-white/40 px-5 py-2 text-sm font-bold text-gray-800 backdrop-blur-xl shadow-sm
                  hover:bg-white/60 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative z-10">
                    {isOwner ? "Dashboard" : "List Cars"}
                  </span>
                </button>

                {/* Login / Logout */}
                <button
                  onClick={() => {
                    user ? logout() : setShowLogin(true);
                  }}
                  className="group relative overflow-hidden rounded-full bg-[#0B3DBF] px-6 py-2 text-sm font-black text-white
                  shadow-[0_20px_50px_-20px_rgba(0,0,0,0.40)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative z-10">
                    {user ? "Logout" : "Login"}
                  </span>
                </button>
              </div>

              {/* Mobile Button */}
              <button
                className="md:hidden h-10 w-10 rounded-full border border-white/30 bg-white/60 backdrop-blur-xl shadow-sm flex items-center justify-center"
                aria-label="Menu"
                onClick={() => setOpen(!open)}
              >
                <img
                  src={open ? assets.close_icon : assets.menu_icon}
                  alt="menu"
                  className="w-5 opacity-80"
                />
              </button>
            </div>
          </div>
        </motion.div>
      </header>

      {/* ================= MOBILE DRAWER (FINAL DIMENSION) ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-[9999]"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute right-0 top-0 h-full w-[85%] max-w-[360px] overflow-hidden
              bg-white/75 backdrop-blur-2xl border-l border-white/25 shadow-[0_40px_120px_-55px_rgba(0,0,0,0.7)]"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 py-5 border-b border-white/20">
                <img src={assets.logo} alt="logo" className="h-8" />
                <button
                  onClick={() => setOpen(false)}
                  className="h-10 w-10 rounded-full border border-white/30 bg-white/60 backdrop-blur-xl shadow-sm flex items-center justify-center"
                >
                  <img src={assets.close_icon} alt="close" className="w-4" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="px-5 py-6">
                <p className="text-xs font-black tracking-widest text-gray-500 uppercase">
                  Navigation
                </p>

                <div className="mt-4 flex flex-col gap-2 text-base font-bold text-gray-800">
                  {menuLinks.map((link, index) => (
                    <Link
                      key={index}
                      to={link.path}
                      className={`px-4 py-3 rounded-2xl transition-all duration-300
                      ${
                        activeLink(link.path)
                          ? "bg-[#0B3DBF]/10 text-[#0B3DBF]"
                          : "hover:bg-black/5"
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>

                {/* Search */}
                <div className="mt-6 rounded-2xl border border-white/30 bg-white/60 backdrop-blur-xl px-4 py-3 shadow-sm">
                  <div className="flex items-center gap-2">
                    <img
                      src={assets.search_icon}
                      alt="search"
                      className="w-4 opacity-70"
                    />
                    <input
                      type="text"
                      className="w-full bg-transparent outline-none placeholder:text-gray-500 text-sm font-semibold"
                      placeholder="Search cars..."
                    />
                  </div>
                </div>

                {/* Buttons */}
                <div className="mt-6 flex flex-col gap-3">
                  <button
                    onClick={() => (isOwner ? navigate("/owner") : changeRole())}
                    className="w-full rounded-2xl border border-white/30 bg-white/60 backdrop-blur-xl py-3 font-black text-gray-800 shadow-sm
                    hover:bg-white/80 transition-all"
                  >
                    {isOwner ? "Dashboard" : "List Cars"}
                  </button>

                  <button
                    onClick={() => {
                      user ? logout() : setShowLogin(true);
                    }}
                    className="group relative overflow-hidden w-full rounded-2xl bg-[#0B3DBF] py-3 font-black text-white
                    shadow-[0_25px_70px_-30px_rgba(0,0,0,0.55)] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    <span className="relative z-10">
                      {user ? "Logout" : "Login"}
                    </span>
                  </button>
                </div>

                {/* Footer note */}
                <p className="mt-8 text-xs text-gray-500">
                  Premium Rental Experience • Final Dimension UI
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacing below sticky navbar */}
      <div className="h-3" />
    </>
  );
};

export default Navbar;
