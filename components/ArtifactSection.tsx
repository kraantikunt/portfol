'use client';

import { Artifact } from '@/types/artifact';
import { useEffect, useRef, useState } from 'react';

interface ArtifactSectionProps {
  artifact: Artifact;
}

export default function ArtifactSection({ artifact }: ArtifactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      id={artifact.slug}
      ref={sectionRef}
      className={`
        py-32 px-6 max-w-4xl mx-auto
        transition-all duration-700 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
      `}
      style={{ minHeight: '120px' }}
    >
      <div className="bg-dark-card border border-dark-border rounded-lg p-8 md:p-12">
        {/* Header */}
        <div className="mb-8">
          <span className="text-sm uppercase tracking-wider text-accent-blue">
            {artifact.type}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 tracking-wide">
            {artifact.title}
          </h2>
        </div>

        {/* Cover Image */}
        {artifact.coverImage && (
          <div className="mb-8">
            <img
              src={artifact.coverImage}
              alt={artifact.title}
              className="w-full rounded-lg"
            />
          </div>
        )}

        {/* Problem */}
        {artifact.problem && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-3 text-gray-300">
              Context / Problem
            </h3>
            <p className="text-gray-400 leading-relaxed whitespace-pre-wrap">
              {artifact.problem}
            </p>
          </div>
        )}

        {/* System Design */}
        {artifact.systemDesign && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-3 text-gray-300">
              System Design
            </h3>
            <p className="text-gray-400 leading-relaxed whitespace-pre-wrap">
              {artifact.systemDesign}
            </p>
          </div>
        )}

        {/* Architecture */}
        {artifact.architecture && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-3 text-gray-300">
              Architecture Thinking
            </h3>
            <p className="text-gray-400 leading-relaxed whitespace-pre-wrap">
              {artifact.architecture}
            </p>
          </div>
        )}

        {/* Tradeoffs */}
        {artifact.tradeoffs && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-3 text-gray-300">
              Tradeoffs
            </h3>
            <p className="text-gray-400 leading-relaxed whitespace-pre-wrap">
              {artifact.tradeoffs}
            </p>
          </div>
        )}

        {/* Metrics */}
        {artifact.metrics && (
          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-300">
              Metrics
            </h3>
            <p className="text-gray-400 leading-relaxed whitespace-pre-wrap">
              {artifact.metrics}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
