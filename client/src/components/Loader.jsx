import React from "react";

const Loader = () => {
  return (
    <div className="relative flex items-center justify-center h-[80vh] w-full overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#020617] via-[#0B3DBF] to-[#A9CFFF]" />

      {/* Aurora Mesh */}
      <div className="absolute inset-0 -z-10 opacity-[0.35] bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.18)_0%,transparent_55%),radial-gradient(circle_at_82%_28%,rgba(255,255,255,0.16)_0%,transparent_60%),radial-gradient(circle_at_28%_88%,rgba(255,255,255,0.14)_0%,transparent_60%)] animate-[meshMove_10s_ease-in-out_infinite]" />

      {/* Subtle Grid */}
      <div className="absolute inset-0 -z-10 opacity-[0.12]">
        <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] [background-size:18px_18px]" />
      </div>

      {/* Floating Blobs */}
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-[float_8s_ease-in-out_infinite]" />
      <div className="absolute -bottom-28 -right-28 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl animate-[float_11s_ease-in-out_infinite]" />

      {/* Spark Particles */}
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <span className="absolute left-[12%] top-[22%] h-2 w-2 rounded-full bg-white/70 animate-ping" />
        <span className="absolute left-[28%] top-[14%] h-1.5 w-1.5 rounded-full bg-white/60 animate-ping" />
        <span className="absolute right-[18%] top-[26%] h-2 w-2 rounded-full bg-white/60 animate-ping" />
        <span className="absolute right-[25%] bottom-[18%] h-1.5 w-1.5 rounded-full bg-white/60 animate-ping" />
        <span className="absolute left-[56%] bottom-[14%] h-1.5 w-1.5 rounded-full bg-white/60 animate-ping" />
      </div>

      {/* Loader Core */}
      <div className="relative flex flex-col items-center gap-6">
        {/* Outer Neon Ring */}
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-4 border-white/25"></div>

          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-yellow-200 animate-spin shadow-[0_0_35px_rgba(255,255,255,0.25)]"></div>

          {/* Inner Pulse Core */}
          <div className="absolute inset-3 rounded-full bg-white/20 backdrop-blur-md animate-pulse shadow-[0_0_40px_rgba(255,255,255,0.25)]"></div>
        </div>

        {/* Loading Text */}
        <p className="text-sm sm:text-base font-black tracking-widest uppercase text-white/85 drop-shadow-[0_10px_35px_rgba(0,0,0,0.7)]">
          Loading{" "}
          <span className="inline-block animate-bounce">.</span>
          <span className="inline-block animate-bounce [animation-delay:0.12s]">
            .
          </span>
          <span className="inline-block animate-bounce [animation-delay:0.24s]">
            .
          </span>
        </p>
      </div>

      {/* Keyframes */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-18px); }
          }
          @keyframes meshMove {
            0%, 100% { transform: translate(0px, 0px) scale(1); }
            50% { transform: translate(-25px, 16px) scale(1.03); }
          }
        `}
      </style>
    </div>
  );
};

export default Loader;
