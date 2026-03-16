import SpecialistGrid from "@/components/SpecialistGrid";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SpecialistsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Persistent Navigation */}
      <Navbar />

      <div className="pt-20"> {/* Offset for the fixed navbar */}
        {/* Intro Header */}
        <section className="px-6 md:px-20 py-24 bg-bg-soft">
          <div className="max-w-7xl mx-auto">
            <span className="text-gh-gold text-xs font-black uppercase tracking-[0.4em]">Our Faculty</span>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-brand-dark mt-6 mb-8 leading-[0.9]">
              The Hands <br /> Behind the <span className="text-brand-teal italic font-medium">Excellence.</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
              Passion Clinic brings together Ghana's most distinguished medical minds. 
              Each specialist is selected for their world-class training and 
              deep commitment to the Accra community.
            </p>
          </div>
        </section>

        {/* Specialist Grid Component */}
        <div className="pb-32 bg-white">
          <SpecialistGrid />
        </div>
      </div>

      {/* Persistent Footer */}
      <Footer />
    </main>
  );
}