import { MapPin, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-20 bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 relative h-[500px] rounded-[3rem] overflow-hidden grayscale brightness-75">
          {/* Placeholder for a minimalist Google Map themed in dark mode or a B&W drone shot of the clinic */}
          <img 
            src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=2000&auto=format&fit=crop" 
            alt="Airport Residential Accra"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-8 left-8 bg-white p-6 rounded-2xl shadow-2xl">
            <h4 className="font-bold text-brand-dark">Visit the Sanctuary</h4>
            <p className="text-xs text-gray-500 mt-1">N0. 45 Liberation Road, Airport Residential, Accra</p>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-10">
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 bg-bg-soft rounded-2xl flex items-center justify-center text-brand-teal">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Digital Address</p>
              <p className="font-bold text-brand-dark mt-1">GA-122-4456</p>
            </div>
          </div>
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 bg-bg-soft rounded-2xl flex items-center justify-center text-brand-teal">
              <Clock size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Consulting Hours</p>
              <p className="font-bold text-brand-dark mt-1">Mon - Sat: 08:00 - 20:00</p>
              <p className="text-xs text-red-500 font-bold mt-1 uppercase italic">Emergency 24/7</p>
            </div>
          </div>
          <button className="w-full bg-brand-teal text-white py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-brand-dark transition-all">
            Get Directions
          </button>
        </div>
      </div>
    </section>
  );
}