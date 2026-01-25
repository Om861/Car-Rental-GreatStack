import React, { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import Title from "../../components/owner/Title";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const Dashboard = () => {
  const { axios, isOwner, currency } = useAppContext();

  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  });

  const dashboardCards = [
    { title: "Total Cars", value: data.totalCars, icon: assets.carIconColored },
    {
      title: "Total Bookings",
      value: data.totalBookings,
      icon: assets.listIconColored,
    },
    {
      title: "Pending",
      value: data.pendingBookings,
      icon: assets.cautionIconColored,
    },
    {
      title: "Confirmed",
      value: data.completedBookings,
      icon: assets.listIconColored,
    },
  ];

  const fetchDashboardData = async () => {
    try {
      const res = await axios.get("/api/owner/dashboard");
      if (res.data.success) {
        setData(res.data.dashboardData);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isOwner) {
      fetchDashboardData();
    }
  }, [isOwner]);

  return (
    <div className="relative flex-1 px-4 pt-10 md:px-10 overflow-hidden">
      {/* FINAL DIMENSION Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-white to-purple-500/10" />
        <div className="absolute inset-0 opacity-[0.10]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.25)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-[420px] w-[420px] rounded-full bg-purple-500/15 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Title
          title="Owner Dashboard"
          subTitle="Monitor overall performance including total cars, bookings, revenue, and recent activities."
        />
      </motion.div>

      {/* ===================== CARDS ===================== */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8 max-w-5xl">
        {dashboardCards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className="relative overflow-hidden rounded-[20px] border border-borderColor/60 bg-white/70 backdrop-blur-xl
            shadow-[0_25px_70px_-25px_rgba(0,0,0,0.20)] hover:-translate-y-1 transition-all duration-300"
          >
            {/* Glow */}
            <div className="pointer-events-none absolute -inset-[2px] rounded-[22px] bg-gradient-to-r from-primary/12 via-transparent to-purple-500/12 blur-xl opacity-80" />

            <div className="relative p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-black tracking-widest text-gray-500 uppercase">
                  {card.title}
                </p>
                <p className="mt-1 text-2xl font-black text-gray-800">
                  {card.value}
                </p>
              </div>

              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 border border-primary/10">
                <img src={card.icon} alt="" className="h-5 w-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ===================== PANELS ===================== */}
      <div className="flex flex-wrap items-start gap-6 mb-8 w-full">
        {/* Recent Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="relative overflow-hidden rounded-[22px] border border-borderColor/60 bg-white/70 backdrop-blur-xl
          shadow-[0_30px_90px_-30px_rgba(0,0,0,0.22)] max-w-2xl w-full"
        >
          <div className="pointer-events-none absolute -inset-[2px] rounded-[24px] bg-gradient-to-r from-primary/10 via-transparent to-purple-500/10 blur-xl opacity-70" />

          <div className="relative p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-lg sm:text-xl font-black text-gray-800">
                  Recent Bookings
                </h1>
                <p className="text-sm text-gray-500">
                  Latest customer bookings (live updates)
                </p>
              </div>

              <span className="px-3 py-1 rounded-full text-xs font-black tracking-widest uppercase bg-primary/10 text-primary border border-primary/10">
                New
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {data?.recentBookings?.length > 0 ? (
                data.recentBookings.map((booking, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-borderColor/60 bg-white/60 p-4 hover:bg-white transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 border border-primary/10">
                        <img
                          src={assets.listIconColored}
                          alt=""
                          className="h-5 w-5"
                        />
                      </div>

                      <div>
                        <p className="font-bold text-gray-800">
                          {booking?.car?.brand
                            ? `${booking.car.brand} ${booking.car.model}`
                            : "Unknown Car"}
                        </p>
                        <p className="text-xs text-gray-500">
                          {booking?.createdAt
                            ? booking.createdAt.split("T")[0]
                            : "N/A"}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <p className="text-sm font-black text-gray-800">
                        {currency}
                        {booking?.price || 0}
                      </p>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-black border
                        ${
                          booking?.status === "confirmed"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                            : booking?.status === "pending"
                            ? "bg-yellow-50 text-yellow-700 border-yellow-100"
                            : "bg-gray-50 text-gray-600 border-gray-200"
                        }`}
                      >
                        {booking?.status || "Unknown"}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 mt-2">
                  No recent bookings available
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Monthly Revenue */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="relative overflow-hidden rounded-[22px] border border-borderColor/60 bg-white/70 backdrop-blur-xl
          shadow-[0_30px_90px_-30px_rgba(0,0,0,0.22)] w-full md:max-w-sm"
        >
          <div className="pointer-events-none absolute -inset-[2px] rounded-[24px] bg-gradient-to-r from-primary/10 via-transparent to-purple-500/10 blur-xl opacity-70" />

          <div className="relative p-5 sm:p-7">
            <p className="text-xs font-black tracking-widest text-gray-500 uppercase">
              Monthly Revenue
            </p>
            <h1 className="mt-2 text-3xl font-black text-gray-900">
              {currency}
              {data?.monthlyRevenue || 0}
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Revenue for the current month
            </p>

            <div className="mt-5 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs font-semibold text-gray-500">
                Updated automatically
              </p>
            </div>

            <button
              onClick={fetchDashboardData}
              className="mt-6 w-full rounded-2xl bg-primary text-white py-3 font-black shadow-[0_25px_70px_-25px_rgba(37,99,235,0.55)]
              hover:bg-primary-dull transition cursor-pointer"
            >
              Refresh Dashboard
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
