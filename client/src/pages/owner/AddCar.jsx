import React, { useState } from "react";
import Title from "../../components/owner/Title";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const AddCar = () => {
  const { axios, currency } = useAppContext();

  const [image, setImage] = useState(null);
  const [car, setCar] = useState({
    brand: "",
    model: "",
    year: 0,
    pricePerDay: 0,
    category: "",
    transmission: "",
    fuel_type: "",
    seating_capacity: 0,
    location: "",
    description: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (isLoading) return null;

    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("carData", JSON.stringify(car));

      const { data } = await axios.post("/api/owner/add-car", formData);

      if (data.success) {
        toast.success(data.message);
        setImage(null);
        setCar({
          brand: "",
          model: "",
          year: 0,
          pricePerDay: 0,
          category: "",
          transmission: "",
          fuel_type: "",
          seating_capacity: 0,
          location: "",
          description: "",
        });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex-1 px-4 py-10 md:px-10 overflow-hidden">
      {/* FINAL DIMENSION Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-white to-purple-500/10" />
        <div className="absolute inset-0 opacity-[0.10]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.28)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>
        <div className="absolute -top-20 -left-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-[420px] w-[420px] rounded-full bg-purple-500/15 blur-3xl" />
      </div>

      <Title
        title="Add New Car"
        subTitle="Fill in details to list a new car for booking, including pricing, availability, and car specifications."
      />

      {/* MAIN FORM CARD */}
      <motion.form
        onSubmit={onSubmitHandler}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mt-8 max-w-3xl"
      >
        <div className="relative overflow-hidden rounded-[24px] border border-borderColor/60 bg-white/70 backdrop-blur-xl shadow-[0_30px_90px_-30px_rgba(0,0,0,0.25)]">
          {/* Glow ring */}
          <div className="pointer-events-none absolute -inset-[3px] rounded-[26px] bg-gradient-to-r from-primary/15 via-transparent to-purple-500/15 blur-xl opacity-70" />

          <div className="relative p-6 sm:p-8 flex flex-col gap-6 text-sm text-gray-600">
            {/* Upload */}
            <div className="flex items-center gap-4">
              <label
                htmlFor="car-image"
                className="group relative cursor-pointer"
              >
                <div className="h-16 w-16 rounded-2xl overflow-hidden border border-borderColor bg-light flex items-center justify-center">
                  <img
                    src={
                      image
                        ? URL.createObjectURL(image)
                        : assets.upload_icon
                    }
                    alt="upload"
                    className={`h-10 ${
                      image ? "h-16 w-16 object-cover" : "opacity-80"
                    }`}
                  />
                </div>

                <input
                  type="file"
                  id="car-image"
                  accept="image/*"
                  hidden
                  onChange={(e) => setImage(e.target.files[0])}
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 rounded-2xl bg-black/10 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-xs font-bold text-white">
                  Change
                </div>
              </label>

              <div>
                <p className="font-black text-gray-800 tracking-wide">
                  Upload Car Photo
                </p>
                <p className="text-gray-500 text-xs">
                  High quality image increases booking chance ✅
                </p>
              </div>
            </div>

            {/* Brand + Model */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500">
                  Brand
                </label>
                <input
                  type="text"
                  placeholder="e.g. BMW, Mercedes, Audi..."
                  required
                  className="px-4 py-3 rounded-2xl border border-borderColor bg-white/80 outline-none focus:border-primary transition"
                  value={car.brand}
                  onChange={(e) =>
                    setCar({ ...car, brand: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500">
                  Model
                </label>
                <input
                  type="text"
                  placeholder="e.g. E-Class, X5, M4..."
                  required
                  className="px-4 py-3 rounded-2xl border border-borderColor bg-white/80 outline-none focus:border-primary transition"
                  value={car.model}
                  onChange={(e) =>
                    setCar({ ...car, model: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Year / Price / Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500">
                  Year
                </label>
                <input
                  type="number"
                  placeholder="2025"
                  required
                  className="px-4 py-3 rounded-2xl border border-borderColor bg-white/80 outline-none focus:border-primary transition"
                  value={car.year}
                  onChange={(e) =>
                    setCar({ ...car, year: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500">
                  Daily Price ({currency})
                </label>
                <input
                  type="number"
                  placeholder="100"
                  required
                  className="px-4 py-3 rounded-2xl border border-borderColor bg-white/80 outline-none focus:border-primary transition"
                  value={car.pricePerDay}
                  onChange={(e) =>
                    setCar({ ...car, pricePerDay: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500">
                  Category
                </label>
                <select
                  onChange={(e) =>
                    setCar({ ...car, category: e.target.value })
                  }
                  value={car.category}
                  className="px-4 py-3 rounded-2xl border border-borderColor bg-white/80 outline-none focus:border-primary transition"
                  required
                >
                  <option value="">Select category</option>
                  <option value="Sedan">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="Van">Van</option>
                </select>
              </div>
            </div>

            {/* Transmission / Fuel / Seats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500">
                  Transmission
                </label>
                <select
                  onChange={(e) =>
                    setCar({ ...car, transmission: e.target.value })
                  }
                  value={car.transmission}
                  className="px-4 py-3 rounded-2xl border border-borderColor bg-white/80 outline-none focus:border-primary transition"
                  required
                >
                  <option value="">Select</option>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                  <option value="Semi-Automatic">Semi-Automatic</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500">
                  Fuel Type
                </label>
                <select
                  onChange={(e) =>
                    setCar({ ...car, fuel_type: e.target.value })
                  }
                  value={car.fuel_type}
                  className="px-4 py-3 rounded-2xl border border-borderColor bg-white/80 outline-none focus:border-primary transition"
                  required
                >
                  <option value="">Select</option>
                  <option value="Gas">Gas</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500">
                  Seats
                </label>
                <input
                  type="number"
                  placeholder="4"
                  required
                  className="px-4 py-3 rounded-2xl border border-borderColor bg-white/80 outline-none focus:border-primary transition"
                  value={car.seating_capacity}
                  onChange={(e) =>
                    setCar({
                      ...car,
                      seating_capacity: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            {/* Location */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-black uppercase tracking-widest text-gray-500">
                Location
              </label>
              <select
                onChange={(e) =>
                  setCar({ ...car, location: e.target.value })
                }
                value={car.location}
                className="px-4 py-3 rounded-2xl border border-borderColor bg-white/80 outline-none focus:border-primary transition"
                required
              >
                <option value="">Select location</option>
                <option value="New York">New York</option>
                <option value="Los Angeles">Los Angeles</option>
                <option value="Houston">Houston</option>
                <option value="Chicago">Chicago</option>
              </select>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-black uppercase tracking-widest text-gray-500">
                Description
              </label>
              <textarea
                rows={5}
                placeholder="eg. A luxurious SUV with a powerful engine..."
                required
                className="px-4 py-3 rounded-2xl border border-borderColor bg-white/80 outline-none focus:border-primary transition resize-none"
                value={car.description}
                onChange={(e) =>
                  setCar({ ...car, description: e.target.value })
                }
              />
            </div>

            {/* Button */}
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              disabled={isLoading}
              className={`group relative flex items-center gap-2 px-6 py-3 rounded-2xl font-black w-max cursor-pointer
              shadow-[0_25px_70px_-25px_rgba(37,99,235,0.55)]
              ${
                isLoading
                  ? "bg-primary/70"
                  : "bg-primary hover:bg-primary-dull"
              } text-white transition-all`}
            >
              {/* shine */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <img
                src={assets.tick_icon}
                alt="tick"
                className="relative z-10"
              />
              <span className="relative z-10">
                {isLoading ? "Listing..." : "List Your Car"}
              </span>
            </motion.button>
          </div>
        </div>
      </motion.form>
    </div>
  );
};

export default AddCar;
