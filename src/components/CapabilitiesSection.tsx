import { useState } from 'react';
import { motion } from 'framer-motion';
import { CAPABILITIES } from '../data/content';

export function CapabilitiesSection() {
  const [selectedNumber, setSelectedNumber] = useState<string>('01');

  return (
    <section id="capabilities" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(214,180,106,0.06),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#D6B46A]">
              CORE CAPABILITIES
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F5F4F0]">
              Engineered to execute every layer of delivery.
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.65] text-[#9E9B93] max-w-[340px]">
            Select any capability below to inspect how NEURO Code handles real software workflows
            inside its isolated environment.
          </p>
        </div>

        {/* Asymmetric editorial grid (2-col featured + 1-col pairs) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map((cap, idx) => {
            const isSelected = cap.number === selectedNumber;
            const spanClass = cap.featured ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <motion.button
                key={cap.number}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedNumber(cap.number)}
                aria-pressed={isSelected}
                className={`${spanClass} group relative flex flex-col justify-between text-left rounded-xl border p-7 sm:p-8 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] ${
                  isSelected
                    ? 'border-[#D6B46A]/45 bg-[#0F0E0B] shadow-[0_0_50px_rgba(214,180,106,0.06)]'
                    : 'border-white/[0.07] bg-[#09090B] hover:border-[#D6B46A]/28 hover:bg-[#0D0D10]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`font-mono text-[13px] tracking-[0.06em] tabular-nums ${
                        isSelected ? 'text-[#ECD49D]' : 'text-[#D6B46A]/75'
                      }`}
                    >
                      {cap.number}
                    </span>
                    <span className="text-[12px] text-[#7D7970]">
                      {isSelected ? 'Selected' : 'View details'}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[#F5F4F0]">
                    {cap.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.65] text-[#B8B4AC]">
                    {cap.summary}
                  </p>

                  <p
                    className={`mt-4 text-[14px] leading-[1.68] transition-colors ${
                      isSelected ? 'text-[#CFCAC0]' : 'text-[#8C887E]'
                    }`}
                  >
                    {cap.detail}
                  </p>
                </div>

                <div className="mt-7 border-t border-white/[0.07] pt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12.5px] text-[#9E9B93]">
                  {cap.highlights.map((item, i) => (
                    <span key={item} className="inline-flex items-center gap-4">
                      <span className={isSelected ? 'text-[#E8CFA0]' : 'text-[#A8A49B]'}>
                        {item}
                      </span>
                      {i < cap.highlights.length - 1 && (
                        <span aria-hidden="true" className="text-[#4E4B45]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
