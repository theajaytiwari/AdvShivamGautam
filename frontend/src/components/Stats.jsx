import React, { useState, useRef, useEffect } from 'react';
import { siteData } from '../data/content';

function StatCard({ stat, enableIncrement }) {
  const [currentVal, setCurrentVal] = useState(stat.num ?? stat.value);
  const animRef = useRef(null);

  const startCountAnimation = () => {
    if (!enableIncrement || stat.num === undefined) return;

    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
    }

    const target = stat.num;
    const duration = 1100; // 1.1s smooth increment
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic: rapid initial count smoothly decelerating at the end
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const calculatedVal = Math.floor(easeOut * target);

      setCurrentVal(calculatedVal);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setCurrentVal(target);
      }
    };

    animRef.current = requestAnimationFrame(animate);
  };

  const handleMouseLeave = () => {
    if (!enableIncrement || stat.num === undefined) return;
    // When mouse leaves, complete immediately to the target value (never stuck at 0)
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
    }
    setCurrentVal(stat.num);
  };

  useEffect(() => {
    return () => {
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
      }
    };
  }, []);

  return (
    <div
      onMouseEnter={startCountAnimation}
      onMouseLeave={handleMouseLeave}
      className="group cursor-default py-16 sm:py-20 px-8 flex flex-col justify-center transition-colors duration-300 hover:bg-white/[0.02]"
    >
      <div className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-3 transition-colors duration-300 group-hover:text-emerald-400">
        {enableIncrement ? (
          <>
            <span>{currentVal}</span>
            <span>{stat.suffix}</span>
          </>
        ) : (
          <span>{stat.value}</span>
        )}
      </div>
      <div className="text-xs sm:text-sm text-white/60 font-normal tracking-wide transition-colors duration-300 group-hover:text-white/80">
        {stat.label}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="bg-[#0C0D0D] select-none">
      <div className="max-w-7xl mx-auto">
        {/* Borderless clean 4-column layout */}
        <div className="grid grid-cols-2 md:grid-cols-4">
          {siteData.stats.map((stat, idx) => {
            // Only enable hover increment animation on 2nd (idx: 1) and 3rd (idx: 2)
            const shouldIncrement = idx === 1 || idx === 2;
            return (
              <StatCard
                key={idx}
                stat={stat}
                enableIncrement={shouldIncrement}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
