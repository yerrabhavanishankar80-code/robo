"use client";
import { useState } from "react";
import Link from "next/link";

export default function PostWork() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    budget: "",
    category: "Development",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create job object
    const newJob = {
      ...formData,
    };

    // Save to Database
    await fetch('/api/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newJob)
    });
    
    setSubmitted(true);
    setFormData({ title: "", description: "", budget: "", category: "Development" }); // Reset form
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background aesthetic blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600/30 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="z-10 w-full max-w-2xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-[0_0_50px_rgba(255,255,255,0.05)]">
        <div className="mb-8 relative flex items-center justify-between">
          <Link 
            href="/"
            className="text-white/50 hover:text-white transition-colors text-sm uppercase tracking-widest flex items-center gap-2"
          >
            ← Back
          </Link>
          <h1 className="text-2xl md:text-3xl font-black tracking-[0.1em] uppercase text-center flex-1">
            Post Work
          </h1>
          <div className="w-16"> {/* Spacer to balance flex */} </div>
        </div>

        {submitted ? (
          <div className="text-center py-16 animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30 shadow-[0_0_30px_rgba(74,222,128,0.2)]">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold tracking-widest mb-2">Job Posted!</h2>
            <p className="text-white/60">Freelancers will be able to see your listing soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="space-y-2">
              <label htmlFor="title" className="text-xs uppercase tracking-widest text-white/70 font-semibold ml-1">
                Project Title
              </label>
              <input
                id="title"
                type="text"
                required
                placeholder="e.g. Build a Modern Landing Page"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/50 transition-all font-medium"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="category" className="text-xs uppercase tracking-widest text-white/70 font-semibold ml-1">
                  Category
                </label>
                <select
                  id="category"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/50 transition-all font-medium appearance-none"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="Development">Development</option>
                  <option value="Design">Design</option>
                  <option value="Writing">Writing</option>
                  <option value="Video Editing">Video Editing</option>
                  <option value="Marketing">Marketing</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="budget" className="text-xs uppercase tracking-widest text-white/70 font-semibold ml-1">
                  Budget (USD)
                </label>
                <input
                  id="budget"
                  type="text"
                  required
                  placeholder="$500 - $1000"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/50 transition-all font-medium"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="description" className="text-xs uppercase tracking-widest text-white/70 font-semibold ml-1">
                Project Description
              </label>
              <textarea
                id="description"
                required
                rows={5}
                placeholder="Describe the work, requirements, and deliverables..."
                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/50 transition-all font-medium resize-none"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              ></textarea>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full relative px-8 py-5 bg-white text-black font-bold tracking-widest uppercase text-sm rounded-xl hover:bg-white/90 hover:scale-[1.02] transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                Post Job Opening
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
