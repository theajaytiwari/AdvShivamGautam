import React, { useEffect, useRef, useState } from 'react';
import { siteData } from '../data/content';

/* Fires once when the element enters the viewport */
function useScrollReveal(threshold = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

export default function About({ onOpenConsultation }) {
  const [sectionRef, visible] = useScrollReveal(0.15);

  /* Base classes shared by every animated child */
  const base = 'transition-all duration-700 ease-out';
  const hidden = 'opacity-0 translate-y-6';
  const shown  = 'opacity-100 translate-y-0';

  return (
    <section id="about" className="bg-[#0C0D0D] border-b border-white/10 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">

        <div ref={sectionRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Badge & Giant Statement Headline */}
          <div className="lg:col-span-8 text-center lg:text-left">
            {/* Badge — no logo, just text */}
            <div
              className={`${base} ${visible ? shown : hidden}`}
              style={{ transitionDelay: '0ms' }}
            >
              <div className="flex items-center gap-2.5 mb-8 text-white/90">
                <span className="text-xs uppercase tracking-wider font-medium text-white/90">
                  {siteData.about.badge}
                </span>
              </div>
            </div>

            {/* Headline */}
            <div
              className={`${base} ${visible ? shown : hidden}`}
              style={{ transitionDelay: '120ms' }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-[1.2] max-w-3xl">
                {siteData.about.heading}
              </h2>
            </div>
          </div>

          {/* Right Column: Bio & Button */}
          <div className="lg:col-span-4 flex flex-col justify-between pt-2 lg:pt-14">
            {/* Description */}
            <div
              className={`${base} ${visible ? shown : hidden}`}
              style={{ transitionDelay: '240ms' }}
            >
              <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-8">
                {siteData.about.description}
              </p>
            </div>

            {/* CTA Button */}
            <div
              className={`${base} ${visible ? shown : hidden}`}
              style={{ transitionDelay: '360ms' }}
            >
              <button
                onClick={onOpenConsultation}
                className="px-7 py-3 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-200 transition-all transform hover:scale-[1.02]"
              >
                {siteData.about.buttonText}
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
