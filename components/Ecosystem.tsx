import { 
  Scissors, 
  Baby, 
  Sparkles, 
  UserRound, 
  Microscope, 
  Hotel 
} from 'lucide-react';

const specialties = [
  { 
    title: "Surgical Services", 
    icon: Scissors, 
    desc: "State-of-the-art theaters for major and minor procedures with advanced recovery suites." 
  },
  { 
    title: "Maternal Health", 
    icon: Baby, 
    desc: "Comprehensive antenatal care and safe delivery in a private, supportive environment." 
  },
  { 
    title: "Fertility Support", 
    icon: Sparkles, 
    desc: "Dedicated infertility clinic providing hope and advanced solutions for aspiring parents." 
  },
  { 
    title: "Specialist Clinics", 
    icon: UserRound, 
    desc: "Direct access to expert consultants in Pediatrics, Gynaecology, and Internal Medicine." 
  },
  { 
    title: "Modern Diagnostics", 
    icon: Microscope, 
    desc: "Fully equipped laboratory for rapid, accurate clinical results and screenings." 
  },
  { 
    title: "Private In-Patient", 
    icon: Hotel, 
    desc: "Hotel-grade luxury wards designed for peaceful recovery and maximum patient privacy." 
  },
];

export default function Ecosystem() {
  return (
    <section className="py-24 px-6 md:px-20 bg-white rounded-t-[4rem]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <span className="text-gh-gold text-[10px] font-black uppercase tracking-[0.5em] mb-4 block">Our Specialties</span>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark tracking-tighter">
            An Ecosystem for <span className="text-brand-teal italic">Clinical Excellence.</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl leading-relaxed">
            Passion Clinic combines high-end infrastructure with specialized medical expertise to provide a seamless healing experience in Madina.
          </p>
        </header>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialties.map((item, i) => (
            <div 
              key={i} 
              className="p-10 rounded-[3rem] border border-gray-100 bg-[#F8FAFC] hover:bg-white hover:shadow-[0_30px_60px_-15px_rgba(20,184,166,0.1)] transition-all duration-500 group cursor-pointer"
            >
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm mb-8 flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-all duration-500">
                <item.icon size={28} strokeWidth={1.5} />
              </div>
              <h4 className="font-bold text-2xl text-brand-dark mb-4 tracking-tight group-hover:text-brand-teal transition-colors">
                {item.title}
              </h4>
              <p className="text-sm text-gray-400 leading-relaxed font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}