import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BookAppointment() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navbar fixed the 'Navbar is not defined' error */}
      <Navbar />
      
      <section className="pt-48 pb-24 px-6 max-w-3xl mx-auto text-center">
        <span className="text-brand-teal text-xs font-black uppercase tracking-[0.4em] mb-6 block">
          Reserved Care
        </span>
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-brand-dark mb-12 leading-[0.9]">
          Schedule your <br /> 
          <span className="italic font-medium text-gh-gold font-serif">Private Consultation.</span>
        </h2>

        <form className="grid grid-cols-1 gap-8 text-left">
          <div className="grid md:grid-cols-2 gap-6">
            <BookingInput label="Full Name" placeholder="Kwame Mensah" />
            <BookingInput label="Phone Number" placeholder="020 536 6213" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <label className="flex flex-col gap-3">
              <span className="text-[10px] uppercase font-black text-gray-400 tracking-widest">
                Preferred Specialty
              </span>
              <div className="relative">
                <select className="w-full bg-bg-soft p-5 rounded-2xl border-none focus:ring-2 focus:ring-brand-teal outline-none text-sm appearance-none text-brand-dark font-medium">
                  <option>Surgical Department</option>
                  <option>General Medicine</option>
                  <option>Cardiology</option>
                  <option>Diagnostics</option>
                </select>
                {/* Custom arrow for 'Rich' look */}
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none opacity-30">
                  ▼
                </div>
              </div>
            </label>
            <BookingInput label="Preferred Date" type="date" />
          </div>

          <label className="flex flex-col gap-3">
            <span className="text-[10px] uppercase font-black text-gray-400 tracking-widest">
              Additional Notes
            </span>
            <textarea 
              rows={4} 
              className="bg-bg-soft p-6 rounded-[2rem] border-none focus:ring-2 focus:ring-brand-teal outline-none text-sm resize-none text-brand-dark font-medium"
              placeholder="Briefly describe your medical concern..."
            />
          </label>

          <div className="pt-6">
            <button className="w-full bg-brand-dark text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-brand-teal transition-all duration-500 shadow-2xl shadow-brand-dark/20 active:scale-[0.98]">
              Request Reservation
            </button>
            
            <p className="text-center text-[9px] text-gray-400 uppercase tracking-widest mt-6 font-bold">
              Secure & GHS Compliant Transmission
            </p>
          </div>
        </form>
      </section>

      <Footer />
    </main>
  );
}

// Reusable Input Component with consistent styling
function BookingInput({ label, placeholder, type = "text" }: any) {
  return (
    <label className="flex flex-col gap-3 w-full">
      <span className="text-[10px] uppercase font-black text-gray-400 tracking-widest">
        {label}
      </span>
      <input 
        type={type} 
        placeholder={placeholder}
        className="bg-bg-soft p-5 rounded-2xl border-none focus:ring-2 focus:ring-brand-teal outline-none text-sm text-brand-dark font-medium placeholder:text-gray-300 transition-all"
      />
    </label>
  );
}