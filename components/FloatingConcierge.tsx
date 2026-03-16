"use client";
import { MessageCircle } from "lucide-react";

export default function FloatingConcierge() {
  return (
    <a 
      href="https://wa.me/233205366213?text=Hello%20Passion%20Clinic%20Concierge..."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[90] group flex items-center gap-4"
    >
      {/* Tooltip that appears on hover */}
      <span className="bg-brand-dark text-white text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 shadow-2xl">
        Chat with Passion Clinic
      </span>
      
      {/* The Button */}
      <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-[0_20px_50px_rgba(37,211,102,0.3)] transition-transform duration-500 hover:scale-110 active:scale-95">
        <MessageCircle size={30} fill="currentColor" className="text-white" />
        {/* Online Indicator */}
        <span className="absolute top-0 right-0 w-4 h-4 bg-white rounded-full flex items-center justify-center">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
        </span>
      </div>
    </a>
  );
}