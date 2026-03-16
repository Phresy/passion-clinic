"use client";
import { motion } from "framer-motion";
import { specialists } from "@/lib/specialists";

export default function SpecialistGrid() {
  return (
    <section id="specialists" className="py-24 px-6 md:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-gh-gold text-xs font-black uppercase tracking-[0.3em]">The Faculty</span>
            <h2 className="text-5xl md:text-6xl font-bold text-brand-dark tracking-tighter mt-4">
              World-class expertise, <br />
              <span className="text-brand-teal italic font-medium">locally rooted.</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-xs leading-relaxed border-l border-gray-100 pl-8">
            Our specialists bring decades of international experience to the heart of Accra.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {specialists.map((doc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-gray-100 mb-8">
                <img 
                  src={doc.image} 
                  alt={doc.name}
                  className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-brand-dark tracking-tight">{doc.name}</h3>
                <p className="text-brand-teal font-semibold text-sm uppercase tracking-widest">{doc.role}</p>
                <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-[10px] text-gray-400 font-bold uppercase">{doc.education}</span>
                  <span className="text-brand-teal text-xs font-bold group-hover:translate-x-2 transition-transform tracking-widest">
                    VIEW PROFILE →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}