"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, X, Calendar } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent body scroll when pop-up is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  // Bento Icon Component (Maintained from your code)
  const BentoIcon = () => (
    <div className="grid grid-cols-2 gap-1 group-hover:gap-1.5 transition-all duration-300">
      <div className="w-1.5 h-1.5 bg-brand-dark rounded-full" />
      <div className="w-1.5 h-1.5 bg-brand-dark rounded-full" />
      <div className="w-1.5 h-1.5 bg-brand-dark rounded-full" />
      <div className="w-1.5 h-1.5 bg-brand-teal rounded-full" />
    </div>
  );

  const navLinks = [
    { name: "Specialists", href: "/specialists" },
    { name: "Services", href: "/#services" },
    { name: "Facilities", href: "/facilities" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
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
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="hover:text-brand-teal transition-colors tracking-[0.2em]"
            >
              {link.name}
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
      </nav>

      {/* SIMPLE POP-UP UI (The Menu Card) */}
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          {/* Backdrop Blur Layer */}
          <div 
            className="absolute inset-0 bg-brand-dark/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsOpen(false)}
          />

          {/* The Navigation Card */}
          <div className="relative w-full max-w-sm bg-white rounded-[3rem] p-8 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.3)] animate-in fade-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-10">
              <div className="flex flex-col">
                <span className="text-[8px] uppercase tracking-widest text-gh-gold font-bold">Passion Clinic</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-3 bg-gray-50 rounded-2xl text-brand-dark hover:bg-red-50 hover:text-red-500 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Menu Links */}
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-3xl font-bold text-brand-dark hover:text-brand-teal transition-colors tracking-tighter"
                >
                  {link.name}<span className="text-brand-teal">.</span>
                </Link>
              ))}
            </div>

            {/* Pop-up Footer Actions */}
            <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col gap-4">
              <Link href="/book" onClick={() => setIsOpen(false)}>
                <button className="w-full bg-brand-dark text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 uppercase tracking-widest text-[10px] hover:bg-brand-teal transition-colors shadow-lg">
                  <Calendar size={16} /> Book Appointment
                </button>
              </Link>
              <div className="flex flex-col items-center gap-1">
                <span className="text-[9px] uppercase font-black text-gray-400 tracking-wider">Emergency 24/7</span>
                <a href="tel:0205366213" className="text-brand-teal font-black text-lg tracking-tight">
                  020 536 6213
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}