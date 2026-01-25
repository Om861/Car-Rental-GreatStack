import React, { useState } from "react";
import { assets, ownerMenuLinks } from "../../assets/assets";
import { NavLink, useLocation } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const Sidebar = () => {
  const { user, axios, fetchUser } = useAppContext();
  const location = useLocation();
  const [image, setImage] = useState("");

  const updateImage = async () => {
    try {
      const formData = new FormData();
      formData.append("image", image);

      const { data } = await axios.post("/api/owner/update-image", formData);

      if (data.success) {
        fetchUser();
        toast.success(data.message);
        setImage("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const isActivePath = (path) => location.pathname === path;
  const initial = (user?.name || "Owner").trim().charAt(0).toUpperCase();

  return (
    <aside className="relative min-h-screen w-[70px] md:w-[270px] px-3 md:px-4 pt-6 pb-6">
      {/* FINAL DIMENSION Sidebar Card */}
      <motion.div
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative h-full overflow-hidden rounded-[22px] border border-gray-200/60 bg-white/70 backdrop-blur-xl
        shadow-[0_35px_90px_-40px_rgba(0,0,0,0.25)]"
      >
        {/* Glow ring */}
        <div className="pointer-events-none absolute -inset-[3px] rounded-[24px] bg-gradient-to-b from-primary/12 via-transparent to-blue-500/10 blur-xl opacity-70" />

        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.28)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>

        {/* Content */}
        <div className="relative flex flex-col items-center pt-6">
          {/* Profile */}
          <div className="relative group">
            <label htmlFor="image" className="cursor-pointer">
              <div className="relative">
                <img
                  src={
                    image
                      ? URL.createObjectURL(image)
                      : user?.image ||
                        "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=300"
                  }
                  alt="profile"
                  className="h-11 w-11 md:h-[70px] md:w-[70px] rounded-full object-cover ring-2 ring-white/70 shadow-md"
                />

                {/* Edit overlay */}
                <div
                  className="absolute inset-0 hidden rounded-full bg-black/25 backdrop-blur-[1px]
                  group-hover:flex items-center justify-center"
                >
                  <img src={assets.edit_icon} alt="edit" className="w-5" />
                </div>

                {/* Online Pulse */}
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-white" />
              </div>

              <input
                type="file"
                id="image"
                accept="image/*"
                hidden
                onChange={(e) => setImage(e.target.files[0])}
              />
            </label>

            {/* Save floating button */}
            {image && (
              <button
                onClick={updateImage}
                className="absolute -top-3 -right-3 flex items-center gap-1.5 rounded-full border border-primary/20 bg-white/90
                px-3 py-1.5 text-xs font-black text-primary shadow-md hover:-translate-y-0.5 transition-all"
              >
                Save
                <img src={assets.check_icon} width={13} alt="check" />
              </button>
            )}
          </div>

          {/* Name */}
          <div className="mt-3 hidden md:flex flex-col items-center">
            <p className="text-base font-black text-gray-800">
              {user?.name || "Owner"}
            </p>
            <p className="text-xs text-gray-500">Owner Dashboard</p>
          </div>

          {/* Mini Avatar letter (mobile) */}
          <div className="mt-3 md:hidden flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary font-black">
            {initial}
          </div>

          {/* Divider */}
          <div className="mt-6 w-full px-4">
            <div className="h-[1px] w-full bg-gray-200/70" />
          </div>

          {/* Links */}
          <nav className="w-full mt-4">
            <div className="flex flex-col gap-2 px-2 md:px-3">
              {ownerMenuLinks.map((link, index) => {
                const active = isActivePath(link.path);

                return (
                  <NavLink
                    key={index}
                    to={link.path}
                    className={`relative flex items-center gap-3 rounded-2xl px-3 py-3 md:px-4
                    transition-all duration-300 group
                    ${
                      active
                        ? "bg-primary/10 text-primary shadow-[0_12px_30px_-20px_rgba(37,99,235,0.8)]"
                        : "text-gray-600 hover:bg-white/70 hover:text-gray-900"
                    }`}
                  >
                    {/* Left glow bar */}
                    <span
                      className={`absolute left-0 top-1/2 -translate-y-1/2 h-8 w-[5px] rounded-r-full transition-all
                      ${active ? "bg-primary" : "bg-transparent"}`}
                    />

                    {/* Icon */}
                    <div
                      className={`h-10 w-10 flex items-center justify-center rounded-xl border transition-all
                      ${
                        active
                          ? "border-primary/25 bg-primary/10"
                          : "border-gray-200 bg-white/50 group-hover:bg-white"
                      }`}
                    >
                      <img
                        src={active ? link.coloredIcon : link.icon}
                        alt="icon"
                        className="w-5 h-5"
                      />
                    </div>

                    {/* Text */}
                    <span className="hidden md:block font-semibold">
                      {link.name}
                    </span>

                    {/* Right indicator */}
                    <span
                      className={`ml-auto hidden md:block h-2 w-2 rounded-full transition-all
                      ${active ? "bg-primary" : "bg-gray-300 group-hover:bg-gray-400"}`}
                    />
                  </NavLink>
                );
              })}
            </div>
          </nav>

          {/* Bottom Badge */}
          <div className="mt-auto w-full px-3 md:px-4 pb-4 pt-6">
            <div className="rounded-2xl border border-gray-200/70 bg-white/60 backdrop-blur-md px-4 py-3">
              <p className="text-[11px] font-black tracking-widest text-gray-600 uppercase">
                Final Dimension Mode
              </p>
              <p className="text-xs text-gray-500 mt-1 hidden md:block">
                Smooth. Premium. Cinematic UI ✨
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </aside>
  );
};

export default Sidebar;
