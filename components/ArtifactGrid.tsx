'use client';

import { Artifact } from '@/types/artifact';
import { useEffect, useState } from 'react';

interface ArtifactGridProps {
  artifacts: Artifact[];
}

export default function ArtifactGrid({ artifacts }: ArtifactGridProps) {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    artifacts.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards((prev) => [...prev, index]);
      }, index * 100);
    });
  }, [artifacts]);

  const handleCardClick = (slug: string) => {
    document.getElementById(slug)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section id="artifacts" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {artifacts.map((artifact, index) => (
          <div
            key={artifact.id}
            onClick={() => handleCardClick(artifact.slug)}
            className={`
              bg-dark-card border border-dark-border rounded-lg p-6 cursor-pointer
              transition-all duration-300 ease-out
              hover:border-accent-blue hover:shadow-lg hover:shadow-accent-blue/10
              hover:-translate-y-1
              ${
                visibleCards.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              }
            `}
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-xs uppercase tracking-wider text-accent-blue">
                {artifact.type}
              </span>
              {artifact.status === 'WIP' && (
                <span className="text-xs uppercase tracking-wider text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded">
                  WIP
                </span>
              )}
            </div>
            
            <h3 className="text-2xl font-semibold mb-3 tracking-wide">
              {artifact.title}
            </h3>
            
            <p className="text-gray-400 leading-relaxed">
              {artifact.hook}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
