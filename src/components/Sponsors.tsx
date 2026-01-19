import { useEffect, useMemo, useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Sponsors() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { elementRef: gridRef, isVisible: gridVisible } = useScrollReveal();

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const intervalRef = useRef<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const sponsors = [
    '/images/Sponsors/1.webp',
    '/images/Sponsors/2.webp',
    '/images/Sponsors/3.webp',
    '/images/Sponsors/4.webp',
    '/images/Sponsors/5.png',
    '/images/Sponsors/6.jpg',
    '/images/Sponsors/8.png',
    '/images/Sponsors/9.png',
    '/images/Sponsors/10.png',
    '/images/Sponsors/11.png'
  ];

  const sponsorsLoop = useMemo(() => [...sponsors, ...sponsors], [sponsors]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const stepPx = 1;
    const intervalMs = 16;

    intervalRef.current = window.setInterval(() => {
      if (isPaused) return;
      el.scrollLeft += stepPx;
      const half = el.scrollWidth / 2;
      if (half > 0 && el.scrollLeft >= half) {
        el.scrollLeft -= half;
      }
    }, intervalMs);

    return () => {
      if (intervalRef.current != null) window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [isPaused, sponsorsLoop.length]);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-100 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div ref={titleRef} className={`text-center mb-16 reveal ${titleVisible ? 'active' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
            THANK YOU TO OUR SPONSORS
          </h2>
        </div>

        {/* Sponsors Logos Grid */}
        <div ref={gridRef} className={`reveal ${gridVisible ? 'active' : ''}`}>
          <div
            ref={scrollRef}
            className="flex gap-10 items-center overflow-x-auto whitespace-nowrap no-scrollbar bg-white"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Sponsor 1 */}
            {/* Sponsor 2 */}
            {/* Sponsor 3 */}
            {/* Sponsor 4 */}
            {sponsorsLoop.map((src, index) => (
              <div key={`${src}-${index}`} className="flex items-center justify-center shrink-0">
                <img
                  src={src}
                  alt={`Sponsor ${index + 1}`}
                  className="h-20 w-auto object-contain transition-all hover:shadow-sm"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
