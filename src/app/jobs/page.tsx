"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

// Mock data to simulate posted jobs
const initialJobs: any[] = [
  {
    id: 1,
    title: "Build a Modern Landing Page",
    category: "Development",
    budget: "$500 - $1000",
    description: "Looking for an experienced React/Next.js developer to build a modern, high-converting landing page with 3D elements.",
    posted: "2 hours ago",
  },
  {
    id: 2,
    title: "Logo Design for GreenTech Startup",
    category: "Design",
    budget: "$300",
    description: "Need a minimalist, eco-friendly logo design for my sustainable agriculture startup. Source files required.",
    posted: "5 hours ago",
  },
  {
    id: 3,
    title: "SEO Article Writer Needed",
    category: "Writing",
    budget: "$150",
    description: "Require a technical writer for 3 long-form SEO optimized articles about artificial intelligence in healthcare.",
    posted: "1 day ago",
  },
  {
    id: 4,
    title: "Full Stack Dashboard App",
    category: "Development",
    budget: "$3000+",
    description: "Building an analytics dashboard for e-commerce. Must know TypeScript, Tailwind, and Node.js.",
    posted: "2 days ago",
  }
];

export default function JobsPage() {
  const [jobs, setJobs] = useState(initialJobs);
  const [filter, setFilter] = useState("All");
  const [biddingJobs, setBiddingJobs] = useState<Set<number>>(new Set());
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [bidForm, setBidForm] = useState({ amount: "", proposal: "" });
  const [viewJobDetails, setViewJobDetails] = useState<any>(null);
  const [jobBids, setJobBids] = useState<any[]>([]);

  useEffect(() => {
    // Fetch production DB jobs
    fetch('/api/jobs')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setJobs([...data, ...initialJobs]);
        }
      })
      .catch(err => console.error("Error fetching jobs", err));
  }, []);

  const categories = ["All", "Development", "Design", "Writing", "Video Editing", "Marketing"];

  const filteredJobs = filter === "All" ? jobs : jobs.filter(job => job.category === filter);

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col p-4 md:p-12">
      {/* Background aesthetic blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[40%] right-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="z-10 w-full max-w-6xl mx-auto flex flex-col h-full mt-4 md:mt-8">
        <div className="mb-10 relative flex items-center justify-between">
          <Link 
            href="/"
            className="text-white/50 hover:text-white transition-colors text-sm uppercase tracking-widest flex items-center gap-2 group"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform">←</span> Home
          </Link>
          <h1 className="text-2xl md:text-4xl font-black tracking-[0.1em] uppercase text-center absolute left-1/2 -translate-x-1/2 w-full pointer-events-none mb-4 md:mb-0">
            Find Work
          </h1>
          <Link 
            href="/my-bids"
            className="px-5 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white text-xs uppercase tracking-widest font-semibold transition-all"
          >
            View Bids
          </Link>
        </div>

        {/* Filters */}
        <div className="flex gap-4 overflow-x-auto pb-4 mb-8 scrollbar-hide animate-in fade-in slide-in-from-bottom-4 duration-700">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-semibold tracking-widest uppercase transition-all duration-300 ${
                filter === cat 
                  ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]" 
                  : "bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 pb-12">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div 
                key={job.id}
                onClick={() => {
                  setViewJobDetails(job);
                  fetch('/api/bids')
                    .then(res => res.json())
                    .then(data => {
                      const matchId = job._id || job.id;
                      setJobBids(data.filter((b: any) => b.jobId === String(matchId)));
                    })
                    .catch(e => console.error("Error fetching job bids", e));
                }}
                className="group p-6 md:p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col hover:bg-white/10 hover:scale-[1.02] hover:border-white/20 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] transition-all duration-500 cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold tracking-widest uppercase px-3 py-1 bg-white/10 rounded-full text-white/80">
                    {job.category}
                  </span>
                  <span className="text-xs text-white/40 tracking-wider">
                    {job.posted}
                  </span>
                </div>
                
                <h2 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/50 transition-all duration-300">
                  {job.title}
                </h2>
                
                <p className="text-white/60 mb-6 flex-grow leading-relaxed text-sm md:text-base">
                  {job.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-auto">
                  <div className="text-lg font-black tracking-wider text-green-400">
                    {job.budget}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-white/50 uppercase tracking-widest text-sm">
              No jobs found in this category. Check back later!
            </div>
          )}
        </div>
      </div>

      {/* Bid Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 md:p-8 w-full max-w-lg shadow-2xl">
            <h2 className="text-2xl font-bold mb-2">Place Bid</h2>
            <p className="text-white/50 text-sm mb-6 uppercase tracking-wider">
              {selectedJob.title}
            </p>
            
            <form onSubmit={async (e) => {
              e.preventDefault();
              const newBid = {
                jobId: String(selectedJob._id || selectedJob.id),
                jobTitle: selectedJob.title,
                jobBudget: selectedJob.budget,
                ...bidForm,
                date: new Date().toLocaleDateString()
              };
              
              await fetch('/api/bids', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newBid)
              });
              
              setSelectedJob(null);
              setBidForm({ amount: "", proposal: "" });
              
              // Reset the apply button
              setBiddingJobs(prev => {
                const next = new Set(prev);
                next.delete(selectedJob.id);
                return next;
              });
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Bid Amount (USD)</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. $400"
                    className="w-full bg-black/50 border border-white/10 px-4 py-3 rounded-xl outline-none focus:border-white/30 text-white"
                    value={bidForm.amount}
                    onChange={e => setBidForm({...bidForm, amount: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Proposal Details</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Why are you the best fit for this job?"
                    className="w-full bg-black/50 border border-white/10 px-4 py-3 rounded-xl outline-none focus:border-white/30 text-white resize-none"
                    value={bidForm.proposal}
                    onChange={e => setBidForm({...bidForm, proposal: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <button 
                  type="button" 
                  onClick={() => setSelectedJob(null)}
                  className="flex-1 py-3 border border-white/20 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-white/5 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-3 bg-white text-black rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-gray-200 transition-all"
                >
                  Submit Bid
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Job Details & Bids Modal */}
      {viewJobDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setViewJobDetails(null)}>
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 md:p-8 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase px-3 py-1 bg-white/10 rounded-full text-white/80 mb-4 inline-block">
                  {viewJobDetails.category}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">{viewJobDetails.title}</h2>
                <div className="text-lg font-black tracking-wider text-green-400">
                  {viewJobDetails.budget}
                </div>
              </div>
              <button 
                onClick={() => setViewJobDetails(null)}
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="mb-8">
              <h3 className="text-xs uppercase tracking-widest text-white/50 mb-2">Project Description</h3>
              <p className="text-white/80 leading-relaxed bg-white/5 p-5 rounded-xl border border-white/10">
                {viewJobDetails.description}
              </p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest text-white/50 mb-4">
                Current Bids ({jobBids.length})
              </h3>
              
              {jobBids.length > 0 ? (
                <div className="space-y-4">
                  {jobBids.map((bid, i) => (
                    <div key={i} className="bg-black/50 border border-white/10 p-5 rounded-xl">
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 font-bold">
                            F
                          </div>
                          <span className="font-semibold">Freelancer {bid.id.toString().slice(-4)}</span>
                        </div>
                        <div className="text-green-400 font-black">${bid.amount}</div>
                      </div>
                      <p className="text-sm text-white/60 pl-11">{bid.proposal}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-white/5 rounded-xl border border-dashed border-white/20">
                  <p className="text-white/40 uppercase tracking-widest text-xs">No bids placed yet.</p>
                </div>
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 flex justify-end">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedJob(viewJobDetails);
                  setViewJobDetails(null); // Close details modal when opening bid modal
                }}
                className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                Bid Now
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
