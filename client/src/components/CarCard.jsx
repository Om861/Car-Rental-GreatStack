import React, { useRef, useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const CarCard = ({ car }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e) => {
    const el = cardRef.current;
    if (!el) return;

    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width; // 0..1
    const y = (e.clientY - r.top) / r.height; // 0..1
    const ry = (x - 0.5) * 10; // rotateY
    const rx = -(y - 0.5) * 10; // rotateX
    setTilt({ rx, ry });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => {
        navigate(`/car-details/${car._id}`);
        scrollTo(0, 0);
      }}
      className="group relative cursor-pointer"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 160ms ease",
      }}
    >
      {/* Glow Ring */}
      <div className="pointer-events-none absolute -inset-[2px] rounded-[22px] bg-gradient-to-r from-primary/20 via-transparent to-purple-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

      {/* Main Card */}
      <div
        className="relative overflow-hidden rounded-[20px] border border-gray-200/70 bg-white/70 backdrop-blur-xl
        shadow-[0_28px_85px_-45px_rgba(0,0,0,0.35)] transition-all duration-500
        group-hover:-translate-y-1 group-hover:shadow-[0_40px_110px_-55px_rgba(0,0,0,0.45)]"
      >
        {/* Top Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={car.image}
            alt="Car"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
          />

          {/* Cinematic Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent opacity-90" />

          {/* Availability Badge */}
          {car.isAvaliable && (
            <div className="absolute top-4 left-4">
              <span
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-black text-white
                shadow-[0_20px_60px_-35px_rgba(0,0,0,0.9)]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70 opacity-70"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white"></span>
                </span>
                Available Now
              </span>
            </div>
          )}

          {/* Premium Price Badge */}
          <div className="absolute bottom-4 right-4">
            <div
              className="relative overflow-hidden rounded-2xl border border-white/20 bg-black/55 px-4 py-2 text-white backdrop-blur-md
              shadow-[0_25px_70px_-35px_rgba(0,0,0,0.9)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>

              <p className="relative z-10 text-sm">
                <span className="text-lg font-black">
                  {currency}
                  {car.pricePerDay}
                </span>{" "}
                <span className="text-white/70 font-semibold">/ day</span>
              </p>
            </div>
          </div>

          {/* Corner Shine */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-white/10 blur-3xl opacity-0 group-hover:opacity-100 transition duration-700" />
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-black text-gray-900 tracking-tight">
                {car.brand} <span className="text-primary">{car.model}</span>
              </h3>
              <p className="mt-1 text-sm text-gray-500 font-semibold">
                {car.category} • {car.year}
              </p>
            </div>

            {/* Mini badge */}
            <span className="hidden sm:inline-flex rounded-full border border-gray-200 bg-white/60 px-3 py-1 text-xs font-black text-gray-700">
              Premium
            </span>
          </div>

          {/* Specs Grid */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white/60 px-3 py-2 backdrop-blur-md">
              <img src={assets.users_icon} alt="" className="h-4 w-4" />
              <p className="text-xs sm:text-sm font-bold text-gray-700">
                {car.seating_capacity} Seats
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white/60 px-3 py-2 backdrop-blur-md">
              <img src={assets.fuel_icon} alt="" className="h-4 w-4" />
              <p className="text-xs sm:text-sm font-bold text-gray-700">
                {car.fuel_type}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white/60 px-3 py-2 backdrop-blur-md">
              <img src={assets.car_icon} alt="" className="h-4 w-4" />
              <p className="text-xs sm:text-sm font-bold text-gray-700">
                {car.transmission}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white/60 px-3 py-2 backdrop-blur-md">
              <img src={assets.location_icon} alt="" className="h-4 w-4" />
              <p className="text-xs sm:text-sm font-bold text-gray-700 truncate">
                {car.location}
              </p>
            </div>
          </div>

          {/* Bottom Hover CTA */}
          <div className="mt-4 flex items-center justify-between">
            <p className="text-xs text-gray-500 font-semibold">
              Tap to view details
            </p>

            <span
              className="inline-flex items-center gap-2 text-xs font-black text-primary opacity-0 translate-x-2
              group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400"
            >
              View →{" "}
              <span className="h-2 w-2 rounded-full bg-primary/40"></span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
