"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Bento Icon Component (The dots)
  const BentoIcon = () => (
    <div className="grid grid-cols-2 gap-1 group-hover:gap-1.5 transition-all duration-300">
      <div className="w-1.5 h-1.5 bg-brand-dark rounded-full" />
      <div className="w-1.5 h-1.5 bg-brand-dark rounded-full" />
      <div className="w-1.5 h-1.5 bg-brand-dark rounded-full" />
      <div className="w-1.5 h-1.5 bg-brand-teal rounded-full" />
    </div>
  );

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-white/90 backdrop-blur-xl px-6 md:px-20 py-4 flex justify-between items-center border-b border-gray-100">
      {/* Brand Identity */}
      <Link href="/" className="flex items-center gap-4 group cursor-pointer">
        <div className="relative w-10 h-10 md:w-12 md:h-12 transition-transform group-hover:scale-105 duration-500">
          <Image 
            src="/plogo.png" 
            alt="Passion Clinic Logo" 
            fill
            className="object-contain"
            priority
          />
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-black text-lg md:text-xl tracking-tighter text-brand-dark uppercase">
            Passion
          </span>
          <span className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-gh-gold font-bold">
            Clinic Ghana
          </span>
        </div>
      </Link>

      {/* Desktop Navigation Links */}
      <div className="hidden lg:flex gap-10 text-[11px] uppercase tracking-widest font-bold text-brand-dark/50">
        {["Specialists", "Services", "Facilities", "Contact"].map((item) => (
          <Link 
            key={item} 
            href={item === "Services" ? "/#services" : `/${item.toLowerCase()}`} 
            className="hover:text-brand-teal transition-colors tracking-[0.2em]"
          >
            {item}
          </Link>
        ))}
      </div>

      {/* Action Area */}
      <div className="flex items-center gap-4 md:gap-8">
        <div className="hidden sm:flex flex-col items-end border-r border-gray-200 pr-8">
          <span className="text-[9px] uppercase font-black text-gray-400 tracking-wider">Emergency 24/7</span>
          <a href="tel:0205366213" className="text-brand-teal font-black flex items-center gap-2 hover:opacity-70 transition-opacity">
            <Phone size={14} fill="currentColor" /> 020 536 6213
          </a>
        </div>
        
        <Link href="/book" className="hidden md:block">
          <button className="bg-brand-dark text-white px-8 py-3.5 rounded-full text-[11px] font-bold uppercase tracking-widest shadow-2xl hover:bg-brand-teal transition-all duration-500">
            Book Appointment
          </button>
        </Link>

        {/* Mobile Bento Menu Trigger */}
        <button 
          onClick={() => setIsOpen(true)}
          className="lg:hidden p-4 bg-bg-soft rounded-2xl group hover:bg-white transition-colors border border-transparent hover:border-brand-teal/10"
        >
          <BentoIcon />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-brand-dark transition-all duration-700 ease-in-out ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
        >
          <X size={32} />
        </button>

        <div className="flex flex-col h-full justify-center px-12 gap-8">
          <span className="text-gh-gold text-[10px] font-black uppercase tracking-[0.5em]">Menu</span>
          {["Specialists", "Services", "Facilities", "Contact"].map((item, i) => (
            <Link 
              key={item}
              href={item === "Services" ? "/#services" : `/${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-white text-5xl md:text-7xl font-bold tracking-tighter hover:text-brand-teal transition-colors"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {item}.
            </Link>
          ))}
          
          <div className="mt-12 flex flex-col gap-4">
             <Link href="/book" onClick={() => setIsOpen(false)}>
               <button className="w-full bg-brand-teal text-white py-6 rounded-3xl font-bold uppercase tracking-widest">
                 Book Appointment
               </button>
             </Link>
             <a href="tel:0205366213" className="text-center text-white/40 text-xs font-bold tracking-widest mt-4">
               EMERGENCY: 020 536 6213
             </a>
          </div>
        </div>
      </div>
    </nav>
  );
}