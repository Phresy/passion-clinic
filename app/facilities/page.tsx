"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Microscope, 
  Baby, 
  Activity, 
  Pill, 
  Scissors, 
  HeartPulse, 
  ShieldCheck,
  Stethoscope,
  Users
} from "lucide-react";

const infrastructure = [
  {
    category: "Surgical & Acute",
    title: "Surgical Excellence",
    services: ["General Surgery", "Specialized Circumcision", "Post-Op Recovery"],
    icon: <Scissors className="text-brand-teal" size={28} />,
    description: "Our sterile theatre environment is designed for precision and rapid recovery."
  },
  {
    category: "Maternal Health",
    title: "Maternal & Reproductive",
    services: ["Maternal Care", "Family Planning", "Marie Stopes (Blue Star)"],
    icon: <Baby className="text-brand-teal" size={28} />,
    description: "Comprehensive care for mothers and official Marie Stopes reproductive services."
  },
  {
    category: "Specialized Care",
    title: "Infertility & Specialty",
    services: ["Infertility Specialist Care", "Hormonal Assessment", "Expert Consults"],
    icon: <HeartPulse className="text-brand-teal" size={28} />,
    description: "Dedicated protocols for couples and individuals seeking specialized fertility support."
  },
  {
    category: "Diagnostics",
    title: "On-site Pharmacy & Lab",
    services: ["Laboratory Screening", "24/7 Pharmacy", "Diagnostic Imaging"],
    icon: <Microscope className="text-brand-teal" size={28} />,
    description: "Rapid, accurate testing and immediate access to prescribed medication."
  },
  {
    category: "Primary Care",
    title: "General Medical Care",
    services: ["General Consultation", "Preventative Care", "Family Medicine"],
    icon: <Stethoscope className="text-brand-teal" size={28} />,
    description: "Holistic medical care for the Madina community and beyond."
  },
  {
    category: "Community",
    title: "Family Planning",
    services: ["Contraceptive Care", "Educational Counseling", "Blue Star Standards"],
    icon: <Users className="text-brand-teal" size={28} />,
    description: "Private and professional counseling following global Blue Star standards."
  }
];

export default function Facilities() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* HEADER SECTION */}
      <section className="pt-40 pb-20 px-6 md:px-20 max-w-7xl mx-auto">
        <span className="text-gh-gold text-[10px] font-black uppercase tracking-[0.5em] block mb-6">Infrastructure</span>
        <h1 className="text-6xl md:text-8xl font-bold text-brand-dark tracking-tighter leading-none mb-8">
          Clinical <br /> <span className="text-brand-teal italic font-medium">Infrastructure.</span>
        </h1>
        <p className="max-w-2xl text-gray-500 text-lg leading-relaxed">
          Passion Clinic combines advanced diagnostic technology with a sanctuary of healing. 
          Our facility in Madina is equipped to handle complex surgical, maternal, and specialized fertility cases.
        </p>
      </section>

      {/* SERVICE CAPABILITIES GRID */}
      <section className="pb-32 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {infrastructure.map((item, i) => (
            <div 
              key={i} 
              className="group p-12 rounded-[4rem] bg-bg-soft/50 border border-transparent hover:border-brand-teal/20 hover:bg-white hover:shadow-2xl transition-all duration-700"
            >
              <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mb-10 shadow-sm group-hover:bg-brand-teal group-hover:text-white transition-colors duration-500">
                {item.icon}
              </div>
              
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gh-gold mb-3 block">
                {item.category}
              </span>
              <h3 className="text-2xl font-bold text-brand-dark mb-4">{item.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-8 italic">"{item.description}"</p>
              
              <ul className="space-y-3">
                {item.services.map((svc, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-[11px] font-bold text-brand-dark/70 uppercase tracking-wider">
                    <ShieldCheck size={14} className="text-brand-teal" />
                    {svc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST BANNER */}
      <section className="px-6 md:px-20 pb-32">
        <div className="max-w-7xl mx-auto bg-brand-dark rounded-[5rem] p-12 md:p-24 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="text-center md:text-left">
              <h2 className="text-white text-4xl md:text-6xl font-bold tracking-tighter leading-none mb-6">
                Standard of <br /> <span className="text-brand-teal italic font-medium">Marie Stopes.</span>
              </h2>
              <p className="text-white/40 max-w-md text-sm leading-relaxed">
                As a Blue Star certified facility, we adhere to international clinical protocols for reproductive health and family planning.
              </p>
            </div>
            <div className="flex flex-col gap-4 w-full md:w-auto">
              <button className="bg-brand-teal text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-xs hover:bg-white hover:text-brand-dark transition-all duration-500">
                Inquire About Services
              </button>
              <p className="text-white/20 text-[10px] text-center uppercase tracking-[0.3em] font-bold">Registration No: PC-2024-GH</p>
            </div>
          </div>
          
          {/* Abstract decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal/10 blur-[100px] rounded-full -mr-48 -mt-48" />
        </div>
      </section>

      <Footer />
    </main>
  );
}