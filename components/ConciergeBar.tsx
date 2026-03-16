"use client";
import { MessageSquare } from "lucide-react";

export default function ConciergeBar() {
  return (
    <section className="py-24 px-6 md:px-20 bg-white">
      <div className="max-w-7xl mx-auto bg-bg-soft rounded-[4rem] p-10 md:p-20 flex flex-col md:flex-row items-center justify-between border border-brand-teal/5 relative overflow-hidden group">
        
        {/* Decorative background element */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-brand-teal/5 rounded-full blur-3xl group-hover:bg-brand-teal/10 transition-colors duration-700" />

        <div className="flex gap-8 items-center flex-col md:flex-row text-center md:text-left relative z-10">
          <div className="w-24 h-24 rounded-[2rem] bg-white flex items-center justify-center shadow-xl shadow-brand-dark/5">
            <div className="relative">
              <MessageSquare className="text-brand-teal" size={32} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse" />
            </div>
          </div>
          
          <div className="max-w-md">
            <span className="text-gh-gold text-[10px] font-black uppercase tracking-[0.4em] mb-2 block">Available Now</span>
            <h3 className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tighter">
              Talk to our <span className="text-brand-teal italic">Health Concierge.</span>
            </h3>
            <p className="text-gray-400 text-sm mt-4 leading-relaxed">
              Skip the paperwork. Send a message on WhatsApp for instant specialist bookings and lab results.
            </p>
          </div>
        </div>
        
        <a 
          href="https://wa.me/233205366213?text=Hello%20Passion%20Clinic%2C%20I%20need%20assistance%20with..."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 md:mt-0 relative z-10 bg-brand-dark text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-[11px] hover:bg-brand-teal transition-all duration-500 shadow-2xl shadow-brand-dark/20 flex items-center gap-4 group/btn"
        >
          Open WhatsApp
          <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
        </a>
      </div>
    </section>
  );
}