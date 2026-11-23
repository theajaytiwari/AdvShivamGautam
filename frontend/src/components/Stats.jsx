import React, { useState, useRef, useEffect } from 'react';
import { siteData } from '../data/content';

function StatCard({ stat, shouldAnimate, triggered }) {
  const [currentVal, setCurrentVal] = useState(0);
  const animRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    // Start animation once when triggered by viewport entry
    if (!triggered || !shouldAnimate || stat.num === undefined) return;
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    if (animRef.current) cancelAnimationFrame(animRef.current);

    const target = stat.num;
    const duration = 2000; // 2s for dramatic effect
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out quart: starts very fast, slows dramatically near the end
      const easeOut = 1 - Math.pow(1 - progress, 4);
      const calculatedVal = Math.round(easeOut * target);

      setCurrentVal(calculatedVal);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setCurrentVal(target);
      }
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [triggered, shouldAnimate, stat.num]);

  return (
    <div className="cursor-default py-16 sm:py-20 px-8 flex flex-col justify-center">
      <div className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-3">
        {shouldAnimate && stat.num !== undefined ? (
          <>
            <span>{currentVal}</span>
            <span>{stat.suffix}</span>
          </>
        ) : (
          <span>{stat.value}</span>
        )}
      </div>
      <div className="text-xs sm:text-sm text-white/60 font-normal tracking-wide">
        {stat.label}
      </div>
    </div>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect(); // Only fire once
        }
      },
      { threshold: 0.3 } // Trigger when 30% of section is visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#0C0D0D] select-none">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {siteData.stats.map((stat, idx) => {
            // Animate all numeric stats
            const shouldAnimate = stat.num !== undefined;
            return (
              <StatCard
                key={idx}
                stat={stat}
                shouldAnimate={shouldAnimate}
                triggered={triggered}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
