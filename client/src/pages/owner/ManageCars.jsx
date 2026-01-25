import React, { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import Title from "../../components/Title";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ManageCars = () => {
  const { isOwner, axios, currency } = useAppContext();
  const [cars, setCars] = useState([]);

  const fetchOwnerCars = async () => {
    try {
      const { data } = await axios.get("/api/owner/cars");
      if (data.success) {
        setCars(data.cars);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const toggleAvailability = async (carId) => {
    try {
      const { data } = await axios.post("/api/owner/toggle-car", { carId });
      if (data.success) {
        toast.success(data.message);
        fetchOwnerCars();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const deleteCar = async (carId) => {
    try {
      const confirm = window.confirm("Are you sure you want to delete this?");
      if (!confirm) return null;

      const { data } = await axios.post("/api/owner/delete-car", { carId });
      if (data.success) {
        toast.success(data.message);
        fetchOwnerCars();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    isOwner && fetchOwnerCars();
  }, [isOwner]);

  return (
    <div className="px-4 pt-10 md:px-10 w-full">
      <Title
        title="Manage Cars"
        subTitle="View all listed cars, update their details, or remove them from the booking platform."
      />

      {/* FINAL DIMENSION Table Card */}
      <div className="relative mt-7 max-w-5xl w-full">
        {/* Glow */}
        <div className="pointer-events-none absolute -inset-[2px] rounded-[22px] bg-gradient-to-r from-primary/15 via-transparent to-blue-400/15 blur-xl opacity-70" />

        <div className="relative overflow-hidden rounded-[20px] border border-borderColor/60 bg-white/75 backdrop-blur-xl shadow-[0_30px_90px_-30px_rgba(0,0,0,0.25)]">
          {/* Header strip */}
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-borderColor/60">
            <div>
              <p className="text-sm font-black text-gray-800 tracking-wide">
                Listed Cars
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                Total:{" "}
                <span className="font-semibold text-gray-700">
                  {cars.length}
                </span>
              </p>
            </div>

            {/* Mini status pill */}
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-borderColor bg-white/60 px-3 py-1.5 text-xs text-gray-600">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Inventory
            </div>
          </div>

          {/* Table */}
          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm text-gray-600">
              <thead className="text-gray-500 bg-white/40">
                <tr>
                  <th className="p-4 font-semibold">Car</th>
                  <th className="p-4 font-semibold max-md:hidden">Category</th>
                  <th className="p-4 font-semibold">Price</th>
                  <th className="p-4 font-semibold max-md:hidden">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {cars.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-400">
                      No cars listed yet.
                    </td>
                  </tr>
                ) : (
                  cars.map((car, index) => (
                    <tr
                      key={index}
                      className="border-t border-borderColor/60 hover:bg-primary/5 transition"
                    >
                      {/* Car Info */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <img
                              src={car.image}
                              alt=""
                              className="h-12 w-12 rounded-xl object-cover border border-borderColor/60"
                            />

                            {/* Availability dot */}
                            <span
                              className={`absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-white ${
                                car.isAvailable ? "bg-emerald-400" : "bg-red-400"
                              }`}
                            />
                          </div>

                          <div className="min-w-0">
                            <p className="font-bold text-gray-800 truncate">
                              {car.brand} {car.model}
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                              {car.seating_capacity} Seats • {car.transmission}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="p-4 max-md:hidden">
                        <span className="inline-flex items-center rounded-full border border-borderColor bg-white/60 px-3 py-1 text-xs font-semibold text-gray-700">
                          {car.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="p-4">
                        <p className="font-bold text-gray-800">
                          {currency}
                          {car.pricePerDay}
                          <span className="text-xs text-gray-500 font-medium">
                            {" "}
                            / day
                          </span>
                        </p>
                      </td>

                      {/* Status */}
                      <td className="p-4 max-md:hidden">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            car.isAvailable
                              ? "bg-emerald-100 text-emerald-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {car.isAvailable ? "Available" : "Unavailable"}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          {/* Toggle */}
                          <button
                            onClick={() => toggleAvailability(car._id)}
                            className="group flex items-center gap-2 rounded-full border border-borderColor bg-white/60 px-3 py-2 text-xs font-bold text-gray-700 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                          >
                            <img
                              src={
                                car.isAvailable
                                  ? assets.eye_close_icon
                                  : assets.eye_icon
                              }
                              alt=""
                              className="w-4 opacity-80 group-hover:opacity-100"
                            />
                            <span className="hidden sm:block">
                              {car.isAvailable ? "Hide" : "Show"}
                            </span>
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => deleteCar(car._id)}
                            className="group flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-600 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-red-100 hover:shadow-md"
                          >
                            <img
                              src={assets.delete_icon}
                              alt=""
                              className="w-4 opacity-80 group-hover:opacity-100"
                            />
                            <span className="hidden sm:block">Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Bottom bar */}
          <div className="px-5 sm:px-6 py-4 border-t border-borderColor/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
            <p>
              Tip: You can toggle availability anytime without deleting the car.
            </p>
            <span className="rounded-full border border-borderColor bg-white/60 px-3 py-1.5">
              ⚡ Owner Panel
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageCars;
