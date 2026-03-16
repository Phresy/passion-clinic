import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-24 pb-12 px-6 md:px-20 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 border-b border-white/5 pb-20">
        
        {/* Brand & Address */}
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-8">
            <Image src="/plogo.png" alt="Logo" width={40} height={40} className="brightness-0 invert" />
            <span className="font-black text-xl tracking-tighter uppercase">Passion</span>
          </div>
          <div className="text-sm text-white/40 leading-relaxed space-y-4">
            <p>
              1276 Passion Hill St, Madina <br />
              Near Emmanuel Villa, Accra
            </p>
            <p className="text-gh-gold font-bold tracking-widest text-xs uppercase">
              GPS: GM-025
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-gh-gold text-xs uppercase tracking-widest mb-8">Navigation</h4>
          <ul className="space-y-4 text-sm text-white/60 font-medium">
            <li><Link href="/specialists" className="hover:text-white transition">Our Specialists</Link></li>
            <li><Link href="/#services" className="hover:text-white transition">Services</Link></li>
            <li><Link href="/facilities" className="hover:text-white transition">The Facility</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact Us</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-bold text-gh-gold text-xs uppercase tracking-widest mb-8">Support</h4>
          <ul className="space-y-4 text-sm text-white/60 font-medium">
            <li className="hover:text-white cursor-pointer transition">Patient Rights</li>
            <li className="hover:text-white cursor-pointer transition">GHS Compliance</li>
            <li className="hover:text-white cursor-pointer transition">Privacy Policy</li>
            <li className="text-brand-teal font-bold uppercase text-[10px] tracking-widest pt-2">Open 24 Hours</li>
          </ul>
        </div>

        {/* Immediate Contact Box */}
        <div className="bg-white/5 p-8 rounded-[2rem] border border-white/5">
          <h4 className="font-bold text-white text-sm mb-2">Emergency Hub</h4>
          <p className="text-xs text-white/40 mb-6 font-medium">Immediate clinical response 24/7.</p>
          <div className="space-y-4">
            <a href="tel:0205366213" className="block text-2xl font-black text-brand-teal hover:scale-105 transition-transform origin-left">
              020 536 6213
            </a>
            <Link href="/book" className="block text-center bg-white text-brand-dark py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-teal hover:text-white transition-all">
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.3em] font-bold text-white/20">
        <p>© 2026 Passion Clinic Ghana. All rights reserved.</p>
        <div className="flex gap-8">
          <p>Madina - Accra</p>
          <p>Design by Prospixel Digital Agency</p>
        </div>
      </div>
    </footer>
  );
}