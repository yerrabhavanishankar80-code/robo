"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function MyBidsPage() {
  const [bids, setBids] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/bids')
      .then(res => res.json())
      .then(data => {
        setBids(data);
      })
      .catch(err => console.error("Error fetching bids:", err));
  }, []);

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col p-4 md:p-12">
      {/* Background aesthetic blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-green-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[40%] right-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="z-10 w-full max-w-4xl mx-auto flex flex-col h-full mt-4 md:mt-8">
        <div className="mb-10 relative flex items-center justify-between">
          <Link 
            href="/jobs"
            className="text-white/50 hover:text-white transition-colors text-sm uppercase tracking-widest flex items-center gap-2 group w-24"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform">←</span> Jobs
          </Link>
          <h1 className="text-2xl md:text-4xl font-black tracking-[0.1em] uppercase text-center flex-1 pointer-events-none">
            My Bids
          </h1>
          <div className="w-24"></div>
        </div>

        {/* Bids List */}
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 pb-12">
          {bids.length > 0 ? (
            bids.map((bid) => (
              <div 
                key={bid.id}
                className="group p-6 md:p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col hover:bg-white/10 hover:border-white/20 transition-all duration-500"
              >
                <div className="flex flex-col md:flex-row justify-between md:items-start mb-4 gap-4">
                  <div>
                    <span className="text-xs font-bold tracking-widest text-white/40 block mb-2">
                      Job Target
                    </span>
                    <h2 className="text-xl md:text-2xl font-bold">
                      {bid.jobTitle}
                    </h2>
                  </div>
                  <div className="flex flex-col md:items-end">
                    <span className="text-xs font-bold tracking-widest text-white/40 block mb-2">
                      My Bid Amount
                    </span>
                    <div className="text-xl font-black tracking-wider text-green-400 bg-green-400/10 px-4 py-2 rounded-lg border border-green-500/20 inline-block">
                      ${bid.amount}
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-white/10">
                  <span className="text-xs font-bold tracking-widest text-white/40 block mb-2">
                    Proposal Details
                  </span>
                  <p className="text-white/70 leading-relaxed bg-black/40 p-4 rounded-xl border border-white/5 font-medium whitespace-pre-wrap">
                    {bid.proposal}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                  <span className="text-xs text-white/40 tracking-wider">
                    Placed on: {bid.date}
                  </span>
                  <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-lg">
                    In Review
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center flex flex-col items-center justify-center">
              <div className="w-20 h-20 border-2 border-dashed border-white/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-white/20 text-2xl">📝</span>
              </div>
              <p className="text-white/50 uppercase tracking-widest text-sm mb-4">
                You haven't placed any bids yet.
              </p>
              <Link 
                href="/jobs"
                className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full hover:scale-105 transition-transform"
              >
                Browse Jobs
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
