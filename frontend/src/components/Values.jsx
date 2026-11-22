import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { LogoMark } from './Navbar';
import { siteData } from '../data/content';

export default function Values() {
  const [activeValue, setActiveValue] = useState(siteData.values.items[0]);

  return (
    <section id="values" className="bg-[#0C0D0D] border-b border-white/10 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive Tab Selection */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5 mb-8 text-white/90">
              <LogoMark className="w-3.5 h-3.5 text-white" />
              <span className="text-xs uppercase tracking-wider font-medium text-white/90">
                {siteData.values.badge}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-white leading-tight mb-14 max-w-md">
              {siteData.values.heading}
            </h2>

            {/* Selectable Values List (Matching Screenshot 4) */}
            <div className="space-y-6">
              {siteData.values.items.map((item) => {
                const isActive = activeValue.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveValue(item)}
                    className="block text-left w-full group transition-all duration-300"
                  >
                    <span
                      className={`text-4xl sm:text-5xl font-normal tracking-tight transition-colors duration-300 ${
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
          </div>

          {/* Right Column: Office Image with Floating White Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden bg-neutral-900 border border-white/10">
              <img
                src={activeValue.image}
                alt={activeValue.title}
                className="w-full h-full object-cover filter brightness-90 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-black/20" />

              {/* Floating Bottom Card (Matching Screenshot 4) */}
              <div className="absolute bottom-6 right-6 left-6 sm:left-auto sm:max-w-sm bg-[#F3F4F6] text-black p-6 rounded-sm shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-base font-semibold tracking-tight text-black">
                    {activeValue.title}
                  </h4>
                  <div className="w-6 h-6 rounded-full bg-[#132c22] text-white flex items-center justify-center">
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
    </section>
  );
}
