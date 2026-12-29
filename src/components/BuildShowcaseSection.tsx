import { useState } from 'react';
import { motion } from 'framer-motion';
import { BUILD_EXAMPLES, type BuildCategory, type BuildExample } from '../data/content';
import { BUILD_CATEGORIES, filterBuildExamples } from '../utils/workspaceLogic';

function ProjectVisualPreview({ type }: { type: BuildExample['visualType'] }) {
  switch (type) {
    case 'website':
      return (
        <div className="h-full w-full rounded-lg border border-white/[0.06] bg-[#0B0B0E] p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="h-1.5 w-10 rounded-full bg-[#D6B46A]/80" />
            <div className="flex gap-1.5">
              <span className="h-1 w-5 rounded bg-white/20" />
              <span className="h-1 w-5 rounded bg-white/20" />
            </div>
          </div>
          <div className="my-3 space-y-2">
            <div className="h-2.5 w-3/4 rounded bg-[#F5F4F0]/80" />
            <div className="h-1.5 w-1/2 rounded bg-white/25" />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-8 rounded border border-white/[0.06] bg-white/[0.025]" />
            <div className="h-8 rounded border border-[#D6B46A]/25 bg-[#D6B46A]/[0.06]" />
            <div className="h-8 rounded border border-white/[0.06] bg-white/[0.025]" />
          </div>
        </div>
      );
    case 'saas':
      return (
        <div className="h-full w-full rounded-lg border border-white/[0.06] bg-[#0B0B0E] p-3 grid grid-cols-[44px_1fr] gap-2.5">
          <div className="rounded border border-white/[0.05] bg-[#070709] p-1.5 space-y-2">
            <div className="h-2 w-full rounded bg-[#D6B46A]/55" />
            <div className="h-1.5 w-4/5 rounded bg-white/15" />
            <div className="h-1.5 w-3/5 rounded bg-white/15" />
            <div className="h-1.5 w-4/5 rounded bg-white/15" />
          </div>
          <div className="flex flex-col justify-between gap-2">
            <div className="grid grid-cols-2 gap-2">
              <div className="h-10 rounded border border-white/[0.06] bg-white/[0.02]" />
              <div className="h-10 rounded border border-[#D6B46A]/25 bg-[#D6B46A]/[0.05]" />
            </div>
            <div className="h-12 rounded border border-white/[0.06] bg-white/[0.02] p-2 space-y-1.5">
              <div className="h-1.5 w-2/3 rounded bg-white/25" />
              <div className="h-1.5 w-1/2 rounded bg-white/15" />
            </div>
          </div>
        </div>
      );
    case 'dashboard':
      return (
        <div className="h-full w-full rounded-lg border border-white/[0.06] bg-[#0B0B0E] p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="h-2 w-16 rounded bg-white/30" />
            <span className="font-mono text-[10px] text-[#D6B46A]">Q4 View</span>
          </div>
          <div className="mt-3 flex items-end gap-2 h-16 border-b border-white/[0.08] pb-1">
            {[38, 62, 48, 84, 70, 94, 78].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm"
                style={{
                  height: `${h}%`,
                  background: i === 5 ? '#D6B46A' : 'rgba(214,180,106,0.22)',
                }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[9px] font-mono text-[#7C7971]">
            <span>Mon</span>
            <span>Wed</span>
            <span>Fri</span>
            <span>Sun</span>
          </div>
        </div>
      );
    case 'devtools':
      return (
        <div className="h-full w-full rounded-lg border border-white/[0.06] bg-[#08080A] p-3.5 font-mono text-[10px] leading-[1.65] text-[#B8B4AB]">
          <p className="text-[#D6B46A]">$ neuro check schema.json</p>
          <p className="text-[#9E9B93]">validated 14 endpoints</p>
          <p className="text-[#E8CFA0]">diff: 0 breaking changes</p>
          <div className="mt-2.5 h-px bg-white/[0.08]" />
          <p className="mt-2 text-[#8E8A81]">report saved -&gt; audit.md</p>
        </div>
      );
    case 'api':
      return (
        <div className="h-full w-full rounded-lg border border-white/[0.06] bg-[#0B0B0E] p-3.5 font-mono text-[10px] flex flex-col justify-between gap-2">
          {[
            { method: 'GET', path: '/api/projects', note: '200' },
            { method: 'POST', path: '/api/builds', note: '201' },
            { method: 'PATCH', path: '/api/config', note: '200' },
          ].map((route) => (
            <div
              key={route.path}
              className="flex items-center justify-between rounded border border-white/[0.06] bg-[#070709] px-2.5 py-1.5"
            >
              <span className="text-[#D6B46A]">{route.method}</span>
              <span className="text-[#DDDAD2] truncate mx-2">{route.path}</span>
              <span className="text-[#8E8A81]">{route.note}</span>
            </div>
          ))}
        </div>
      );
    case 'desktop':
      return (
        <div className="h-full w-full rounded-lg border border-white/[0.08] bg-[#0B0B0E] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#101014] px-3 py-1.5">
            <span className="text-[9.5px] font-mono text-[#9E9B93]">Studio Workspace</span>
            <div className="flex gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6B46A]/65" />
            </div>
          </div>
          <div className="flex-1 p-3 grid grid-cols-[1fr_1.4fr] gap-2">
            <div className="rounded border border-white/[0.06] bg-[#070709] p-2 space-y-1.5">
              <div className="h-1.5 w-3/4 rounded bg-white/25" />
              <div className="h-1.5 w-1/2 rounded bg-white/15" />
            </div>
            <div className="rounded border border-[#D6B46A]/22 bg-[#12100B] p-2 flex items-end">
              <div className="h-2 w-12 rounded bg-[#D6B46A]/60" />
            </div>
          </div>
        </div>
      );
    case 'mobile':
      return (
        <div className="h-full w-full flex items-center justify-center rounded-lg border border-white/[0.06] bg-[#0B0B0E] py-2">
          <div className="w-[82px] h-full rounded-[14px] border border-[#D6B46A]/35 bg-[#060608] p-2 flex flex-col justify-between">
            <div className="mx-auto h-1 w-6 rounded-full bg-white/20" />
            <div className="space-y-1.5">
              <div className="h-2 w-full rounded bg-[#D6B46A]/55" />
              <div className="h-6 w-full rounded border border-white/[0.08] bg-white/[0.03]" />
              <div className="h-4 w-3/4 rounded bg-white/15" />
            </div>
            <div className="mx-auto h-1 w-7 rounded-full bg-white/30" />
          </div>
        </div>
      );
    case 'research':
      return (
        <div className="h-full w-full rounded-lg border border-white/[0.06] bg-[#0D0D10] p-3.5 flex flex-col justify-between">
          <div className="space-y-1.5">
            <p className="font-mono text-[9.5px] text-[#D6B46A]">TECHNICAL BRIEF</p>
            <div className="h-2 w-4/5 rounded bg-[#F5F4F0]/75" />
            <div className="h-1.5 w-full rounded bg-white/18" />
            <div className="h-1.5 w-5/6 rounded bg-white/14" />
          </div>
          <div className="mt-3 border-t border-white/[0.07] pt-2 grid grid-cols-2 gap-2">
            <div className="h-4 rounded bg-white/[0.04] border border-white/[0.06]" />
            <div className="h-4 rounded bg-[#D6B46A]/[0.08] border border-[#D6B46A]/20" />
          </div>
        </div>
      );
    case 'slides':
      return (
        <div className="h-full w-full rounded-lg border border-white/[0.06] bg-[#0B0B0E] p-3 relative flex items-center justify-center">
          <div className="absolute right-4 top-2.5 h-[72%] w-[70%] rounded border border-white/[0.06] bg-[#101014]" />
          <div className="relative z-10 h-[78%] w-[78%] -translate-x-2 rounded border border-[#D6B46A]/35 bg-[#12100C] p-3 flex flex-col justify-between">
            <span className="font-mono text-[9px] text-[#D6B46A]">SLIDE 01</span>
            <div className="space-y-1.5">
              <div className="h-2.5 w-3/4 rounded bg-[#F5F4F0]/85" />
              <div className="h-1.5 w-1/2 rounded bg-white/25" />
            </div>
          </div>
        </div>
      );
    case 'analytics':
      return (
        <div className="h-full w-full rounded-lg border border-white/[0.06] bg-[#0B0B0E] p-3.5 flex flex-col justify-between">
          <svg viewBox="0 0 180 60" className="w-full h-14 overflow-visible" aria-hidden="true">
            <path
              d="M2 50 C 28 46, 46 28, 70 32 C 95 36, 118 14, 144 18 C 160 20, 170 8, 178 6"
              fill="none"
              stroke="#D6B46A"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M2 54 L 40 48 L 80 42 L 120 34 L 178 24"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          </svg>
          <div className="flex items-center justify-between font-mono text-[9.5px] text-[#9E9B93]">
            <span>dataset.csv</span>
            <span className="text-[#D6B46A]">analysis.ipynb</span>
          </div>
        </div>
      );
  }
}

export function BuildShowcaseSection() {
  const [category, setCategory] = useState<BuildCategory>('All');
  const visibleExamples = filterBuildExamples(BUILD_EXAMPLES, category);

  return (
    <section id="what-you-can-build" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#D6B46A]">
              WHAT CAN YOU BUILD?
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F5F4F0]">
              Software, systems, research, and executive deliverables.
            </h2>
          </div>

          {/* Functional segmented filter control */}
          <div
            role="group"
            aria-label="Filter build categories"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0B0B0D] p-1 self-start"
          >
            {BUILD_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-md text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] ${
                    active
                      ? 'bg-[#D6B46A] text-[#0A0804]'
                      : 'text-[#9E9B93] hover:text-[#F5F4F0]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleExamples.map((example, idx) => {
            const bentoSpan =
              category === 'All' && (idx === 0 || idx === visibleExamples.length - 1)
                ? 'lg:col-span-2'
                : '';

            return (
              <motion.article
                key={example.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                className={`${bentoSpan} flex flex-col rounded-xl border border-white/[0.07] bg-[#09090B] p-5 hover:border-[#D6B46A]/30 transition-colors`}
              >
                <div className="h-[132px] w-full">
                  <ProjectVisualPreview type={example.visualType} />
                </div>

                <div className="mt-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-[18px] font-semibold text-[#F5F4F0]">
                      {example.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.62] text-[#9E9B93]">
                      {example.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3 text-[12px] text-[#8A867C]">
                    <span>{example.category}</span>
                    <span className="font-mono text-[#DFC27F]">{example.deliverable}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
