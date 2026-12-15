import React, { useState, useEffect, useRef } from 'react';
import { Plus } from 'lucide-react';
import { siteData } from '../data/content';

export default function Values() {
  const items = siteData.values.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const updateActiveOnScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const navbarOffset = 56; // h-14 fixed navbar
      const scrollableDistance = section.offsetHeight - window.innerHeight;

      if (scrollableDistance <= 0) {
        ticking = false;
        return;
      }

      const scrolledInside = Math.max(0, -(rect.top - navbarOffset));
      const progress = Math.min(Math.max(scrolledInside / scrollableDistance, 0), 0.9999);
      const nextIndex = Math.min(items.length - 1, Math.floor(progress * items.length));

      setActiveIndex((prev) => (prev !== nextIndex ? nextIndex : prev));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveOnScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActiveOnScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items.length]);

  const handleSelectItem = (idx) => {
    setActiveIndex(idx);
    const section = sectionRef.current;
    if (!section) return;

    const navbarOffset = 56;
    const scrollableDistance = section.offsetHeight - window.innerHeight;
    if (scrollableDistance > 0) {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY - navbarOffset;
      const targetProgress = (idx + 0.15) / items.length;
      window.scrollTo({
        top: sectionTop + targetProgress * scrollableDistance,
        behavior: 'smooth'
      });
    }
  };

  const activeValue = items[activeIndex];

  return (
    <section
      id="values"
      ref={sectionRef}
      className="relative h-[260vh] sm:h-[280vh] lg:h-[300vh] bg-[#0C0D0D] border-b border-white/10"
    >
      {/* Sticky Viewport Container: Locks view while cycling Integrity -> Transparency -> Dedication */}
      <div className="sticky top-14 min-h-[calc(100vh-3.5rem)] flex items-center py-6 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-12 lg:px-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16 items-center">

            {/* Left Column: Heading & Scroll-Synced Values List */}
            <div className="lg:col-span-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-white leading-tight mb-5 sm:mb-10 lg:mb-14 max-w-md">
                {siteData.values.heading}
              </h2>

              {/* Selectable & Scroll-Synced Values List */}
              <div className="flex flex-col items-start space-y-2.5 sm:space-y-5 lg:space-y-6">
                {items.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectItem(idx)}
                      className="p-0 m-0 border-0 bg-transparent text-left w-full group transition-all duration-300"
                    >
                      <span
                        className={`block text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-tight transition-colors duration-300 ${
                          item.id === 'transparency' ? 'translate-x-[-7px]' : ''
                        } ${
                          isActive
                            ? 'text-white'
                            : 'text-white/30 group-hover:text-white/60'
                        }`}
                      >
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Subtle Step Progress Indicator */}
              <div className="mt-5 sm:mt-8 flex items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Show ${item.title}`}
                    onClick={() => handleSelectItem(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-8 bg-[#0E211A] border border-[#2c5e4b]'
                        : 'w-2.5 bg-white/15 hover:bg-white/30'
                    }`}
                  />
                ))}
                <span
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                  className="ml-2 text-xs font-bold text-white/75 tracking-wide"
                >
                  0{activeIndex + 1} / 0{items.length}
                </span>
              </div>
            </div>

            {/* Right Column: Image with Floating White Card */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] sm:aspect-[5/4] rounded-sm overflow-hidden bg-gradient-to-br from-[#0f1f18] via-[#111312] to-[#0a0b0b] border border-white/10">
                <img
                  src={activeValue.image}
                  alt={activeValue.title}
                  className={`w-full h-full ${
                    activeValue.id === 'transparency'
                      ? 'object-contain p-4 pb-24 sm:p-6 sm:pb-36 filter drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]'
                      : activeValue.id === 'dedication'
                      ? 'object-cover object-[center_68%] filter brightness-90'
                      : 'object-cover object-[center_35%] filter brightness-90'
                  }`}
                />
                <div className="absolute inset-0 bg-black/20 pointer-events-none" />

                {/* Floating Bottom Card */}
                <div className="absolute bottom-3 right-3 left-3 sm:bottom-6 sm:right-6 sm:left-auto sm:max-w-sm bg-[#F3F4F6] text-black p-4 sm:p-6 rounded-sm shadow-2xl transition-all duration-300">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <h4 className="text-sm sm:text-base font-semibold tracking-tight text-black">
                      {activeValue.title}
                    </h4>
                    <div className="w-6 h-6 rounded-full bg-[#132c22] text-white flex items-center justify-center flex-shrink-0">
                      <Plus className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal">
                    {activeValue.shortDesc}
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
