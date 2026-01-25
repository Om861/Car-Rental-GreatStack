import React, { useEffect, useState } from "react";
import Title from "../../components/owner/Title";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ManageBookings = () => {
  const { currency, axios } = useAppContext();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOwnerBookings = async () => {
    try {
      const { data } = await axios.get("/api/booking/owner");
      if (data.success) {
        setBookings(data.bookings || []);
      } else {
        toast.error(data.message || "Failed to fetch bookings");
      }
    } catch (error) {
      toast.error(error.message || "Error fetching bookings");
    } finally {
      setLoading(false);
    }
  };

  const changeBookingStatus = async (bookingId, status) => {
    try {
      const { data } = await axios.post("/api/booking/change-status", {
        bookingId,
        status,
      });

      if (data.success) {
        toast.success(data.message || "Status updated");
        fetchOwnerBookings();
      } else {
        toast.error(data.message || "Failed to update status");
      }
    } catch (error) {
      toast.error(error.message || "Error updating status");
    }
  };

  useEffect(() => {
    fetchOwnerBookings();
  }, []);

  const badgeClass = (status) => {
    if (status === "confirmed")
      return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
    if (status === "cancelled")
      return "bg-red-500/10 text-red-600 border-red-500/20";
    return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
  };

  return (
    <div className="px-4 pt-10 md:px-10 w-full">
      <Title
        title="Manage Bookings"
        subTitle="Track all customer bookings, approve or cancel requests, and manage booking statuses."
      />

      {/* FINAL DIMENSION Container */}
      <div className="mt-6 w-full max-w-5xl">
        <div className="relative overflow-hidden rounded-2xl border border-borderColor bg-white/70 backdrop-blur-xl shadow-[0_25px_70px_-25px_rgba(0,0,0,0.20)]">
          {/* Glow Layer */}
          <div className="pointer-events-none absolute -inset-[3px] rounded-[22px] bg-gradient-to-r from-primary/10 via-transparent to-purple-500/10 blur-xl opacity-70" />

          {/* Header Row */}
          <div className="relative flex items-center justify-between px-5 sm:px-6 py-4 border-b border-borderColor">
            <div>
              <p className="text-sm font-black text-gray-800 tracking-wide">
                Bookings List
              </p>
              <p className="text-xs text-gray-500">
                Total bookings:{" "}
                <span className="font-bold text-gray-700">{bookings.length}</span>
              </p>
            </div>

            {/* Mini status chips */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold">
              <span className="px-3 py-1 rounded-full border border-borderColor bg-white/60">
                ✅ Confirmed
              </span>
              <span className="px-3 py-1 rounded-full border border-borderColor bg-white/60">
                ⏳ Pending
              </span>
              <span className="px-3 py-1 rounded-full border border-borderColor bg-white/60">
                ❌ Cancelled
              </span>
            </div>
          </div>

          {/* Table Wrapper */}
          <div className="relative overflow-x-auto">
            <table className="min-w-full text-left text-sm text-gray-600">
              <thead className="text-gray-500 bg-white/50">
                <tr>
                  <th className="p-4 font-black">Car</th>
                  <th className="p-4 font-black max-md:hidden">Date Range</th>
                  <th className="p-4 font-black">Total</th>
                  <th className="p-4 font-black max-md:hidden">Payment</th>
                  <th className="p-4 font-black text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="p-8">
                      <div className="flex items-center justify-center gap-3 text-gray-500">
                        <span className="h-5 w-5 rounded-full border-2 border-borderColor border-t-primary animate-spin" />
                        Loading bookings...
                      </div>
                    </td>
                  </tr>
                ) : bookings.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-10 text-center text-gray-400">
                      No bookings available.
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking, index) => (
                    <tr
                      key={index}
                      className="border-t border-borderColor hover:bg-white/60 transition"
                    >
                      {/* Car */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={booking.car?.image}
                            alt="car"
                            className="h-12 w-12 rounded-xl object-cover border border-borderColor"
                          />
                          <div className="flex flex-col">
                            <p className="font-bold text-gray-800 leading-tight">
                              {booking.car?.brand} {booking.car?.model}
                            </p>
                            <p className="text-xs text-gray-500">
                              Booking #{index + 1}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Dates */}
                      <td className="p-4 max-md:hidden">
                        <p className="text-gray-700 font-semibold">
                          {booking.pickupDate?.split("T")[0]}{" "}
                          <span className="text-gray-400">→</span>{" "}
                          {booking.returnDate?.split("T")[0]}
                        </p>
                        <p className="text-xs text-gray-500">
                          Rental duration: calculated by system
                        </p>
                      </td>

                      {/* Total */}
                      <td className="p-4">
                        <p className="font-black text-primary">
                          {currency}
                          {booking.price}
                        </p>
                        <p className="text-xs text-gray-500">Total Amount</p>
                      </td>

                      {/* Payment */}
                      <td className="p-4 max-md:hidden">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border border-borderColor bg-white/60">
                          💵 Offline
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-4 text-right">
                        {booking.status === "pending" ? (
                          <select
                            onChange={(e) =>
                              changeBookingStatus(booking._id, e.target.value)
                            }
                            value={booking.status}
                            className="px-3 py-2 text-sm font-semibold text-gray-700 border border-borderColor rounded-xl bg-white/70 outline-none
                            hover:bg-white transition"
                          >
                            <option value="pending">Pending</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="confirmed">Confirmed</option>
                          </select>
                        ) : (
                          <span
                            className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs font-black border ${badgeClass(
                              booking.status
                            )}`}
                          >
                            {booking.status.toUpperCase()}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Bottom Bar */}
          <div className="relative px-5 sm:px-6 py-4 border-t border-borderColor text-xs text-gray-500 flex items-center justify-between">
            <p>
              Tip: Pending bookings can be updated to <b>Confirmed</b> or{" "}
              <b>Cancelled</b>.
            </p>
            <p className="hidden sm:block">
             Owner Panel ⚡
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageBookings;
