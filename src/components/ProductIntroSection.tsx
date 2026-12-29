import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { WORKFLOW_STEPS } from '../data/content';
import { nextWorkflowIndex } from '../utils/workspaceLogic';

export function ProductIntroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = WORKFLOW_STEPS[activeIndex];

  return (
    <section id="overview" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-[740px]">
          <p className="text-[12px] font-medium tracking-[0.2em] text-[#D6B46A]">
            PRODUCT OVERVIEW
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F5F4F0]">
            An Entire Development Team. Inside One AI.
          </h2>
          <p className="mt-5 text-[16px] leading-[1.7] text-[#A8A59D] max-w-[64ch]">
            NEURO Code is engineered to act as an autonomous software engineering agent. Rather
            than handing back fragments of code, it coordinates planning, research, Linux shell
            execution, implementation, debugging, and packaging from a single instruction.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
          {/* Interactive 9-step ordered list */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/[0.06] rounded-xl overflow-hidden border border-white/[0.07]"
            role="listbox"
            aria-label="Nine-step autonomous engineering workflow"
          >
            {WORKFLOW_STEPS.map((step, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className={`group flex flex-col justify-between text-left p-5 transition-colors duration-200 min-h-[142px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D6B46A] ${
                    isSelected
                      ? 'bg-[#12110E]'
                      : 'bg-[#09090B] hover:bg-[#0E0E11]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[12px] tabular-nums ${
                        isSelected ? 'text-[#ECD49D]' : 'text-[#827E74] group-hover:text-[#D6B46A]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="text-[11px] text-[#78746B]">{step.area}</span>
                  </div>
                  <div className="mt-4">
                    <h3
                      className={`font-display text-[15px] font-medium leading-snug ${
                        isSelected ? 'text-[#F5F4F0]' : 'text-[#CFCBC2] group-hover:text-[#F5F4F0]'
                      }`}
                    >
                      {step.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Focused Stage Inspector Panel */}
          <div className="rounded-xl border border-[#D6B46A]/20 bg-[#0B0B0D] p-7 sm:p-8 flex flex-col justify-between min-h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3 text-[12px] text-[#9E9B93]">
                  <span className="font-mono text-[#D6B46A] tabular-nums">Step {current.number} of 09</span>
                  <span aria-hidden="true">·</span>
                  <span>{current.area}</span>
                </div>
                <h3 className="mt-4 font-display text-[24px] font-semibold leading-tight text-[#F5F4F0]">
                  {current.title}
                </h3>
                <p className="mt-3 text-[15px] font-medium text-[#DFC27F]">
                  {current.summary}
                </p>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#A8A59D]">
                  {current.detail}
                </p>
                <div className="mt-6 border-t border-white/[0.07] pt-4 flex items-center justify-between text-[13px]">
                  <span className="text-[#7E7A72]">Primary artifact</span>
                  <span className="font-mono text-[#E8CFA0]">{current.artifact}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between border-t border-white/[0.07] pt-5">
              <span className="font-mono text-[12px] text-[#7D7A72] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / 09
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => nextWorkflowIndex(prev, WORKFLOW_STEPS.length, -1))}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#101013] text-[#E5E2DA] hover:border-[#D6B46A]/45 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
                  aria-label="Previous workflow step"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => nextWorkflowIndex(prev, WORKFLOW_STEPS.length, 1))}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#101013] text-[#E5E2DA] hover:border-[#D6B46A]/45 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
                  aria-label="Next workflow step"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
