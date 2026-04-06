"use client";
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
});

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      const hideLogo = () => {
        try {
          const splineViewer = document.querySelector('spline-viewer');
          if (splineViewer && splineViewer.shadowRoot) {
            const logo = splineViewer.shadowRoot.querySelector('#logo');
            if (logo) {
              (logo as HTMLElement).style.display = 'none';
              return true; // Successfully hidden
            }
          }
        } catch (e) {}
        return false;
      };

      // Create an interval to retry hiding it, as it might take a moment to inject
      let attempts = 0;
      const interval = setInterval(() => {
        if (hideLogo() || attempts > 50) {
          clearInterval(interval);
        }
        attempts++;
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isLoaded]);
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Spline
          scene="/scene.splinecode" 
          onLoad={() => setIsLoaded(true)}
        />
      </div>

      {/* Header Overlay */}
      <header className="absolute top-8 md:top-12 left-0 w-full z-20 flex justify-center pointer-events-none">
        <h1 className="text-white text-2xl md:text-4xl font-black tracking-[0.2em] uppercase drop-shadow-xl opacity-90">
          ONLY FREELANCE
        </h1>
      </header>

      {/* Buttons Overlay */}
      <div 
        className={`absolute z-10 w-full max-w-[120rem] px-8 md:px-24 pointer-events-none flex justify-between items-center transition-all duration-1000 ease-out delay-500 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Left Button */}
        <Link href="/jobs" className="pointer-events-auto">
          <button 
            className="group relative px-8 py-4 md:px-10 md:py-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-black/80 hover:text-black font-semibold tracking-widest uppercase text-xs sm:text-sm hover:bg-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.15)]"
          >
            Find Work
          </button>
        </Link>

        {/* Right Button */}
        <Link href="/post-work" className="pointer-events-auto">
          <button 
            className="group relative px-8 py-4 md:px-10 md:py-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-black/80 hover:text-black font-semibold tracking-widest uppercase text-xs sm:text-sm hover:bg-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.15)]"
          >
            Post Work
          </button>
        </Link>
      </div>

      {/* Optional Loading Indicator */}
      <div 
        className={`absolute z-20 text-black/40 animate-pulse tracking-widest text-sm uppercase transition-opacity duration-700 ${
          isLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Loading Experience...
      </div>
    </main>
  );
}
