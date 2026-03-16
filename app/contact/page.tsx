import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <main className="min-h-screen bg-bg-soft">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          
          {/* Information Column */}
          <div className="space-y-12">
            <div>
              <span className="text-gh-gold text-xs font-black uppercase tracking-[0.4em] mb-4 block">Our Location</span>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-brand-dark leading-none">
                Passion <br /> <span className="text-brand-teal italic font-medium">Hill.</span>
              </h1>
            </div>

            <div className="grid sm:grid-cols-2 gap-10 pt-10 border-t border-gray-100">
              <div className="space-y-3">
                <MapPin className="text-brand-teal" size={24} />
                <h4 className="text-[10px] uppercase font-black tracking-widest text-gray-400">Address</h4>
                <p className="text-brand-dark font-bold leading-tight">
                  1276 Passion Hill St, Madina <br />
                  Near Emmanuel Villa
                </p>
                <p className="text-xs text-brand-teal font-bold uppercase tracking-widest">
                  GPS: GM-025
                </p>
              </div>

              <div className="space-y-3">
                <Phone className="text-brand-teal" size={24} />
                <h4 className="text-[10px] uppercase font-black tracking-widest text-gray-400">Direct Line</h4>
                <p className="text-brand-dark font-bold text-xl">020 536 6213</p>
                <p className="text-xs text-red-500 font-bold italic uppercase">Emergency 24/7</p>
              </div>

              <div className="space-y-3">
                <Clock className="text-brand-teal" size={24} />
                <h4 className="text-[10px] uppercase font-black tracking-widest text-gray-400">Consultation</h4>
                <p className="text-brand-dark font-bold">Open 24 Hours</p>
                <p className="text-xs text-gray-400">Always available for care.</p>
              </div>

              <div className="space-y-3">
                <Mail className="text-brand-teal" size={24} />
                <h4 className="text-[10px] uppercase font-black tracking-widest text-gray-400">Support</h4>
                <p className="text-brand-dark font-bold">info.passionclinic@gmail.com</p>
                <p className="text-xs text-gray-400">For general inquiries and support.</p>
              </div>
            </div>
          </div>

          {/* Styled Map Card */}
          <div className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.4357!2d-0.165!3d5.67!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwNDAnMTIuMCJOIDDCsDA5JzU0LjAiVw!5e0!3m2!1sen!2sgh!4v1620000000000!5m2!1sen!2sgh"
              className="w-full h-full grayscale"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
            <div className="absolute bottom-8 left-8 bg-brand-dark text-white p-8 rounded-3xl shadow-2xl">
              <p className="text-[10px] uppercase font-bold tracking-widest text-gh-gold mb-2">Ghana Post GPS</p>
              <p className="text-2xl font-black">GM-025</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}