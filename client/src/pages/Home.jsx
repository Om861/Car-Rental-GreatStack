import React from "react";
import Hero from "../components/Hero";
import FeaturedSection from "../components/FeaturedSection";
import Banner from "../components/Banner";
import Testimonial from "../components/Testimonial";
import Newsletter from "../components/Newsletter";

const Home = () => {
  return (
    <main className="relative overflow-hidden">
      {/* ===================== GLOBAL CINEMATIC BACKDROP ===================== */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Soft gradient glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#ffffff] to-[#ffffff]" />

        {/* Ultra subtle grid */}
        <div className="absolute inset-0 opacity-[0.06]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.35)_1px,transparent_0)] [background-size:18px_18px]" />
        </div>

        {/* Top glow aura */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full bg-blue-500/10 blur-3xl" />

        {/* Bottom glow aura */}
        <div className="absolute -bottom-40 right-1/2 translate-x-1/2 h-[560px] w-[560px] rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      {/* ===================== HERO ===================== */}
      <Hero />

      {/* ===================== FEATURED SECTION ===================== */}
      <section className="relative">
        {/* Section Divider Glow */}
        <div className="pointer-events-none absolute -top-10 left-0 right-0 h-20 bg-gradient-to-b from-white via-transparent to-transparent" />
        <FeaturedSection />
      </section>

      {/* ===================== BANNER ===================== */}
      <section className="relative">
        <div className="pointer-events-none absolute -top-12 left-0 right-0 h-24 bg-gradient-to-b from-white via-transparent to-transparent" />
        <Banner />
      </section>

      {/* ===================== TESTIMONIAL ===================== */}
      <section className="relative">
        <div className="pointer-events-none absolute -top-14 left-0 right-0 h-28 bg-gradient-to-b from-white via-transparent to-transparent" />
        <Testimonial />
      </section>

      {/* ===================== NEWSLETTER ===================== */}
      <section className="relative">
        <div className="pointer-events-none absolute -top-14 left-0 right-0 h-28 bg-gradient-to-b from-white via-transparent to-transparent" />
        <Newsletter />
      </section>
    </main>
  );
};

export default Home;
