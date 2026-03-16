"use client";
import Navbar from "@/components/Navbar";
import Ecosystem from "@/components/Ecosystem";
import DiseaseIndex from "@/components/DiseaseIndex";
import Philosophy from "@/components/Philosophy";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import Link from "next/link"; // Import Link for navigation

export default function Home() {
  // Smooth scroll function to glide down to the clinical registry
  const scrollToSearch = () => {
    const element = document.getElementById("clinical-index");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      const input = element.querySelector("input");
      if (input) setTimeout(() => input.focus(), 800);
    }
  };

  return (
    <main className="min-h-screen bg-bg-soft selection:bg-brand-teal selection:text-white overflow-x-hidden">
      <Navbar />
      
      {/* HERO SECTION */}
      <section className="pt-32 md:pt-48 pb-24 px-6 md:px-20 max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="z-10 text-center lg:text-left order-2 lg:order-1">
          <span className="text-gh-gold text-[10px] md:text-xs font-black uppercase tracking-[0.4em] mb-6 block">
            Accra's Premier Private Health Centre
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-[100px] font-bold tracking-tighter text-brand-dark leading-[0.85] mb-8">
            Precision <br /> 
            <span className="text-brand-teal italic font-medium">Healthcare</span> <br />
            in Accra.
          </h1>
          <p className="mt-8 text-base md:text-lg text-gray-500 max-w-md mx-auto lg:mx-0 leading-relaxed mb-12">
            Find world-class specialists and surgical excellence at Passion Clinic. 
            Located in Madina, near Emmanuel Villa.
          </p>
          
          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
            <button 
              onClick={scrollToSearch}
              className="group bg-brand-dark text-white px-10 py-5 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-brand-teal transition-all duration-500 shadow-2xl shadow-brand-dark/10 flex items-center gap-3"
            >
              Search Conditions 
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            {/* MEET OUR SPECIALISTS LINK */}
            <Link 
              href="/specialists" 
              className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-dark border-b-2 border-brand-dark/10 pb-1 hover:border-brand-teal hover:text-brand-teal transition-all duration-300"
            >
              Meet Our Specialists
            </Link>
          </div>
        </div>

        {/* HERO IMAGE CONTAINER */}
        <div className="relative order-1 lg:order-2 w-full">
          <div className="relative rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-[8px] md:border-[12px] border-white transition-all duration-700">
            <img 
              src="passion.jpg"
              alt="Passion Clinic Facility"
              className="w-full h-[350px] md:h-[650px] object-cover grayscale brightness-95 hover:grayscale-0 transition-all duration-1000 ease-in-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/20 to-transparent" />
          </div>
        </div>
      </section>

      <div id="services">
        <Ecosystem />
      </div>

      <DiseaseIndex />
      <Philosophy />
      <Footer />
    </main>
  );
}