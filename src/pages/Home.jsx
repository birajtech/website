import React, { useState, useEffect } from "react";
import HeroSection from "../components/home/HeroSection";
import ContactSection from "../components/home/ContactSection";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <HeroSection scrollY={scrollY} />
      <ContactSection />
    </div>
  );
}