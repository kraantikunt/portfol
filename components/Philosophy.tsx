'use client';

import { useEffect, useState } from 'react';

const principles = [
  'I operate in systems, not features.',
  'I design for leverage.',
  'Constraints shape architecture.',
];

export default function Philosophy() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    principles.forEach((_, index) => {
      setTimeout(() => {
        setVisibleItems((prev) => [...prev, index]);
      }, index * 200);
    });
  }, []);

  return (
    <section className="py-32 px-6 max-w-5xl mx-auto">
      <div className="space-y-12">
        {principles.map((principle, index) => (
          <div
            key={index}
            className={`text-3xl md:text-4xl font-medium tracking-wide transition-all duration-700 ease-out ${
              visibleItems.includes(index)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
            }`}
          >
            {principle}
          </div>
        ))}
      </div>
    </section>
  );
}
