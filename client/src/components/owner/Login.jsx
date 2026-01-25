import React, { useEffect, useRef, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

const Login = () => {
  const { setShowLogin, axios, setToken, navigate } = useAppContext();

  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();

      const { data } = await axios.post(`/api/user/${state}`, {
        name,
        email,
        password,
      });

      if (data.success) {
        navigate("/");
        setToken(data.token);
        localStorage.setItem("token", data.token);
        setShowLogin(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ================= FINAL DIMENSION: Spotlight =================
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

  // ESC close
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setShowLogin(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setShowLogin]);

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        onClick={() => setShowLogin(false)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center px-4 bg-black/60 backdrop-blur-md"
      >
        {/* Dynamic Spotlight */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-[0.45]"
          style={{
            background: `radial-gradient(circle at ${smx.get() * 100}% ${
              smy.get() * 100
            }%, rgba(255,255,255,0.18), transparent 60%)`,
          }}
        />

        {/* Floating Glow Blobs */}
        <div className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl animate-[float_10s_ease-in-out_infinite]" />
        <div className="absolute -bottom-32 -right-32 h-[480px] w-[480px] rounded-full bg-white/10 blur-3xl animate-[float_12s_ease-in-out_infinite]" />

        {/* Noise Layer */}
        <div className="absolute inset-0 opacity-[0.10] mix-blend-overlay pointer-events-none">
          <div className="h-full w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>

        {/* ================= LOGIN CARD ================= */}
        <motion.form
          onSubmit={onSubmitHandler}
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 25, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative w-full max-w-[420px] overflow-hidden rounded-[28px] border border-white/15 bg-white/10 backdrop-blur-2xl
          shadow-[0_60px_140px_-60px_rgba(0,0,0,0.85)]"
        >
          {/* Glow ring */}
          <div className="pointer-events-none absolute -inset-[3px] rounded-[30px] bg-gradient-to-r from-white/25 via-transparent to-white/15 blur-xl opacity-60" />

          {/* Card Inner */}
          <div className="relative p-7 sm:p-8">
            {/* Top Row */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 backdrop-blur-xl">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60"></span>
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300"></span>
                  </span>
                  <p className="text-xs font-black tracking-widest text-white/85 uppercase">
                    Final Dimension Login
                  </p>
                </div>

                <h2 className="mt-4 text-2xl sm:text-3xl font-black text-white drop-shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
                  <span className="text-yellow-200">User</span>{" "}
                  {state === "login" ? "Login" : "Sign Up"}
                </h2>

                <p className="mt-2 text-sm text-white/70">
                  {state === "login"
                    ? "Login to book luxury cars instantly ⚡"
                    : "Create your account in seconds 🚀"}
                </p>
              </div>

              {/* Close button */}
              <button
                type="button"
                onClick={() => setShowLogin(false)}
                className="h-10 w-10 rounded-full border border-white/15 bg-white/10 text-white/80
                backdrop-blur-xl hover:bg-white/20 transition flex items-center justify-center"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Inputs */}
            <div className="mt-7 space-y-4">
              {/* Name (only register) */}
              {state === "register" && (
                <div>
                  <p className="text-xs font-black tracking-widest text-white/70 uppercase">
                    Full Name
                  </p>
                  <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    placeholder="Enter your name"
                    className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold
                    text-white placeholder:text-white/45 outline-none focus:border-white/30"
                    type="text"
                    required
                  />
                </div>
              )}

              {/* Email */}
              <div>
                <p className="text-xs font-black tracking-widest text-white/70 uppercase">
                  Email Address
                </p>
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  placeholder="Enter your email"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold
                  text-white placeholder:text-white/45 outline-none focus:border-white/30"
                  type="email"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <p className="text-xs font-black tracking-widest text-white/70 uppercase">
                  Password
                </p>
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  placeholder="Enter your password"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold
                  text-white placeholder:text-white/45 outline-none focus:border-white/30"
                  type="password"
                  required
                />
              </div>
            </div>

            {/* Switch state */}
            <div className="mt-5 text-sm text-white/75">
              {state === "register" ? (
                <p>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setState("login")}
                    className="text-yellow-200 font-bold hover:underline"
                  >
                    Login here
                  </button>
                </p>
              ) : (
                <p>
                  New user?{" "}
                  <button
                    type="button"
                    onClick={() => setState("register")}
                    className="text-yellow-200 font-bold hover:underline"
                  >
                    Create account
                  </button>
                </p>
              )}
            </div>

            {/* Button */}
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative mt-6 w-full overflow-hidden rounded-2xl bg-white py-3.5 text-sm sm:text-base font-black text-[#0B3DBF]
              shadow-[0_30px_90px_-45px_rgba(0,0,0,0.9)]"
              type="submit"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-slate-200/90 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative z-10">
                {state === "register" ? "Create Account" : "Login"}
              </span>
            </motion.button>

            {/* Bottom small trust */}
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {["Secure Login", "Fast Access", "Verified Users"].map((x) => (
                <span
                  key={x}
                  className="rounded-full bg-white/10 border border-white/15 px-4 py-2 text-xs text-white/80 backdrop-blur-xl"
                >
                  ✅ <span className="font-bold text-white">{x}</span>
                </span>
              ))}
            </div>

            <p className="mt-4 text-center text-xs text-white/50">
              Press <span className="font-bold text-white/70">ESC</span> to close
            </p>
          </div>

          {/* Keyframes */}
          <style>
            {`
              @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-16px); }
              }
            `}
          </style>
        </motion.form>
      </motion.div>
    </AnimatePresence>
  );
};

export default Login;
