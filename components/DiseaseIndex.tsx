"use client";
import { useState, useEffect, useMemo, useRef } from "react";
import { Search, Loader2 } from "lucide-react";

export default function DiseaseIndex() {
  const [diseases, setDiseases] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/diseases.json")
      .then(res => res.json())
      .then(data => {
        setDiseases(data);
        setLoading(false);
      });
  }, []);

  // Performance-optimized filtering
  const filteredResults = useMemo(() => {
    // Show only 6 initial items for a cleaner, high-end look
    if (!query) return diseases.slice(0, 6); 
    
    return diseases.filter((item: any) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, diseases]);

  return (
    <section id="clinical-index" className="py-32 px-6 md:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-gh-gold text-[10px] font-black uppercase tracking-[0.4em] block mb-4">Registry</span>
            <h2 className="text-5xl md:text-7xl font-bold text-brand-dark tracking-tighter leading-[0.8]">
              Clinical <br /> <span className="text-brand-teal italic font-medium">Intelligence.</span>
            </h2>
          </div>
          
          <div className="relative w-full md:w-[400px]">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
            <input 
              ref={inputRef}
              type="text"
              placeholder="Search 200+ conditions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-bg-soft py-6 pl-16 pr-8 rounded-[2rem] border-none focus:ring-2 focus:ring-brand-teal outline-none text-brand-dark font-bold"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-brand-teal" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredResults.map((disease: any) => (
              <div 
                key={disease.id} 
                className="p-10 rounded-[3rem] bg-bg-soft/50 hover:bg-white hover:shadow-2xl transition-all duration-700 border border-transparent hover:border-brand-teal/10 group"
              >
                <span className="text-[9px] font-black text-brand-teal uppercase tracking-widest">
                  {disease.category}
                </span>
                <h3 className="text-2xl font-bold text-brand-dark mt-2 mb-4 group-hover:text-brand-teal transition-colors">
                  {disease.name}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-8">
                  {disease.info}
                </p>
                <button className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-dark border-b-2 border-brand-teal pb-1 hover:text-brand-teal transition-colors">
                  View Specialist
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredResults.length === 0 && (
          <div className="text-center py-20 bg-bg-soft rounded-[3rem]">
            <p className="text-gray-400 font-medium">No conditions found. Please try a different search term.</p>
          </div>
        )}
      </div>
    </section>
  );
}