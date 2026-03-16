import { Heart, Stethoscope, Brain, Activity, Baby, Shell } from 'lucide-react';

const specialties = [
  { title: "Cardiac Care", icon: Heart, desc: "Specialized treatment and modern diagnostics." },
  { title: "Dental Care", icon: Stethoscope, desc: "Advanced oral health and surgical procedures." },
  { title: "Neuro Care", icon: Brain, desc: "Comprehensive neurological mapping and care." },
  { title: "Ortho Care", icon: Activity, desc: "Bone, joint, and musculoskeletal excellence." },
  { title: "Gynaeco Care", icon: Shell, desc: "Dedicated women's health and wellness suites." },
  { title: "Pediatrics Care", icon: Baby, desc: "Specialized care for our youngest patients." },
];

export default function Ecosystem() {
  return (
    <section className="py-24 px-6 md:px-20 bg-white rounded-t-[4rem]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <h2 className="text-4xl font-bold text-brand-dark tracking-tight">An Ecosystem for Clinical Excellence</h2>
          <p className="text-brand-teal/60 mt-2 italic font-medium">Specialized care across all disciplines.</p>
        </header>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((item, i) => (
            <div key={i} className="p-10 rounded-[2rem] border border-gray-50 bg-[#F8FAFC] hover:bg-white hover:shadow-2xl hover:shadow-brand-teal/5 transition-all duration-500 group cursor-pointer">
              <div className="w-12 h-12 bg-white rounded-2xl shadow-sm mb-8 flex items-center justify-center text-brand-teal group-hover:scale-110 transition-transform duration-500">
                <item.icon size={24} strokeWidth={1.5} />
              </div>
              <h4 className="font-bold text-xl text-brand-dark mb-3">{item.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}