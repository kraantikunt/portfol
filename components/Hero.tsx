'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToGrid = () => {
    document.getElementById('artifacts')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 relative">
      <div
        className={`text-center transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-wider mb-6">
          I Design AI-Native
          <br />
          Product Systems.
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 tracking-wide">
          Strategy. Automation. Execution.
        </p>
      </div>

      <button
        onClick={scrollToGrid}
        className="absolute bottom-12 animate-bounce cursor-pointer bg-transparent border-none"
        aria-label="Scroll to artifacts"
      >
        <svg
          className="w-8 h-8 text-accent-blue"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </button>
    </section>
  );
}
