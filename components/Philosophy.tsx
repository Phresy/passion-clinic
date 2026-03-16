import React from 'react';

export default function Philosophy() {
  return (
    <section className="bg-bg-soft py-20"> {/* Light buffer to separate from Ecosystem above */}
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="bg-brand-dark text-white rounded-[3rem] p-12 md:p-24 relative overflow-hidden shadow-2xl">
          {/* Subtle Background Accent to prevent flat look */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gh-gold text-xs font-black uppercase tracking-[0.4em]">Our Philosophy</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mt-8 leading-[0.9]">
                Medicine is an <br /> 
                <span className="text-brand-teal italic font-medium">Art of Precision.</span>
              </h2>
            </div>

            <div className="space-y-12">
              <p className="text-xl text-white/70 leading-relaxed font-light">
                At Passion Clinic, we reject the assembly-line approach to healthcare. 
                Rooted in the heart of Accra, we combine the warmth of Ghanaian 
                hospitality with the rigorous standards of global surgical excellence.
              </p>
              
              <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
                <div>
                  <h4 className="text-gh-gold font-bold text-sm uppercase tracking-widest">Bespoke Care</h4>
                  <p className="text-xs text-white/50 mt-2 leading-relaxed">
                    Tailored treatment plans for the discerning patient.
                  </p>
                </div>
                <div>
                  <h4 className="text-gh-gold font-bold text-sm uppercase tracking-widest">Elite Tech</h4>
                  <p className="text-xs text-white/50 mt-2 leading-relaxed">
                    The only facility in Ghana with Advanced Technology.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}