import { useEffect, useState } from 'react';
import { ArrowRight, Code2, FileCode2, FolderTree, Globe, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import { HERO_CODE_FILES } from '../data/content';
import { NEURO_RELEASE, NEURO_URLS } from '../config/urls';

const EXECUTION_STAGES = [
  'Reading natural-language specification',
  'Planning multi-file architecture',
  'Executing Linux VM build commands',
  'Inspecting live browser preview',
];

const HIGHLIGHT_LINES = [1, 3, 4, 5, 7, 8, 9, 10, 13];

export function HeroSection() {
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [highlightPointer, setHighlightPointer] = useState(2);

  useEffect(() => {
    const stageTimer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % EXECUTION_STAGES.length);
      setHighlightPointer((prev) => (prev + 1) % HIGHLIGHT_LINES.length);
    }, 3200);
    return () => window.clearInterval(stageTimer);
  }, []);

  const currentFile = HERO_CODE_FILES[selectedFileIndex];
  const activeLine = HIGHLIGHT_LINES[highlightPointer];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40"
    >
      {/* Subtle architectural grid & dot matrix fading outward */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_20%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-45 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_18%,black_10%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_55%_45%_at_50%_0%,rgba(214,180,106,0.12),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered Hero Copy matching the reference composition */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[820px] text-center"
        >
          <p className="mb-5 text-[12.5px] font-medium tracking-[0.22em] text-[#D6B46A]">
            INTRODUCING NEURO CODE
          </p>

          <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F4F0]">
            Don&apos;t Just Write Code.
            <br />
            <span className="text-gold-gradient">Build Entire Products.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-[650px] text-[15.5px] sm:text-[17px] leading-[1.68] text-[#A8A59D]">
            An autonomous AI development environment that transforms natural-language instructions
            into complete, functional applications using real terminal execution, virtual machines,
            research agents, and intelligent engineering workflows.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={NEURO_URLS.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-[14.5px] font-semibold text-[#0A0804] bg-gradient-to-b from-[#F0D9A3] to-[#C8A252] hover:from-[#F6E4B9] hover:to-[#D6B46A] rounded-lg transition-all duration-200 shadow-[0_8px_36px_rgba(214,180,106,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E0B0]"
            >
              <span>Download NEURO Code</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#capabilities"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-[14.5px] font-medium text-[#E8E5DC] bg-[#0F0F12] border border-white/[0.12] hover:border-[#D6B46A]/45 hover:bg-[#15151A] rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
            >
              Explore Capabilities
            </a>
          </div>

          <p className="mt-5 font-mono text-[12px] tracking-[0.04em] text-[#8A867C] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <span className="tabular-nums">v{NEURO_RELEASE.version}</span>
            <span aria-hidden="true">·</span>
            <span>{NEURO_RELEASE.platform}</span>
            <span aria-hidden="true">·</span>
            <a
              href={NEURO_URLS.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8C3B8] hover:text-[#ECD49D] transition-colors underline decoration-[#D6B46A]/35 underline-offset-4"
            >
              HS AI Solutions
            </a>
          </p>
          <p className="mt-3 font-mono text-[12px] tracking-[0.06em] text-[#7D7970]">
            Think. Build. Execute. Deliver.
          </p>
        </motion.div>

        {/* Illuminated Docked Virtual Environment Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-14 max-w-[1160px]"
        >
          {/* Ambient golden horizon bloom rising directly behind the top edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -top-12 h-56 hero-horizon-glow"
          />

          <div className="relative rounded-2xl border border-[#D6B46A]/22 bg-[#09090B]/95 shadow-[0_40px_120px_rgba(0,0,0,0.85)] overflow-hidden">
            {/* Signature luminous top hairline */}
            <div aria-hidden="true" className="h-[1px] w-full hero-frame-edge-glow" />

            {/* Subtle top bar inside the product frame */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] bg-[#0B0B0E] px-4 py-2.5">
              <div className="flex items-center gap-2 text-[12px] font-mono text-[#A6A298]">
                <span className="text-[#D6B46A] font-medium">NEURO VM</span>
                <span aria-hidden="true" className="text-[#4F4D47]">/</span>
                <span className="truncate">{currentFile.path}</span>
              </div>
              <div className="text-[12px] text-[#9E9B93] flex items-center gap-2 min-w-0">
                <span className="font-mono text-[#D6B46A]/90 shrink-0">Demo view</span>
                <span className="hidden sm:inline truncate">
                  <span aria-hidden="true" className="text-[#4F4D47] mr-2">·</span>
                  {EXECUTION_STAGES[activeStage]}
                </span>
              </div>
            </div>

            {/* Inner IDE Layout matching the reference window structure */}
            <div className="grid grid-cols-1 md:grid-cols-[48px_190px_minmax(0,1fr)] lg:grid-cols-[48px_188px_minmax(0,1fr)_248px] min-h-[380px]">
              {/* Slim left activity icon rail */}
              <div className="hidden md:flex flex-col items-center gap-4 border-r border-white/[0.06] bg-[#070709] py-4 text-[#77746C]">
                <FolderTree className="h-4 w-4 text-[#D6B46A]" aria-hidden="true" />
                <FileCode2 className="h-4 w-4" aria-hidden="true" />
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <Globe className="h-4 w-4" aria-hidden="true" />
              </div>

              {/* File Explorer */}
              <div className="border-b md:border-b-0 md:border-r border-white/[0.06] bg-[#0A0A0D] p-3.5">
                <p className="mb-2.5 px-2 text-[11px] font-medium tracking-[0.08em] text-[#7D7A72]">
                  WORKSPACE
                </p>
                <div className="flex md:flex-col gap-1 overflow-x-auto" role="tablist" aria-label="Hero workspace files">
                  {HERO_CODE_FILES.map((file, idx) => {
                    const active = idx === selectedFileIndex;
                    return (
                      <button
                        key={file.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedFileIndex(idx)}
                        className={`flex items-center gap-2 rounded-md px-2.5 py-2 text-left font-mono text-[12.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A] ${
                          active
                            ? 'bg-[#D6B46A]/12 text-[#F3E0B0]'
                            : 'text-[#8C8980] hover:bg-white/[0.04] hover:text-[#D8D5CD]'
                        }`}
                      >
                        <Code2 className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
                        <span>{file.name}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-6 hidden md:block border-t border-white/[0.06] pt-4 px-2">
                  <p className="text-[11px] tracking-[0.06em] text-[#7D7A72]">OUTPUTS</p>
                  <ul className="mt-2 space-y-1.5 font-mono text-[12px] text-[#9E9B93]">
                    <li>dist/index.html</li>
                    <li>routes/projects.ts</li>
                    <li>docs/summary.pdf</li>
                  </ul>
                </div>
              </div>

              {/* Code Editor + Terminal strip */}
              <div className="flex flex-col min-w-0 bg-[#08080A]">
                {/* Editor tabs */}
                <div className="flex items-center gap-5 border-b border-white/[0.06] px-5 pt-2.5">
                  {HERO_CODE_FILES.map((file, idx) => {
                    const active = idx === selectedFileIndex;
                    return (
                      <button
                        key={file.id}
                        type="button"
                        onClick={() => setSelectedFileIndex(idx)}
                        className={`pb-2.5 text-[12.5px] font-medium border-b transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'border-[#D6B46A] text-[#F5F4F0]'
                            : 'border-transparent text-[#7D7A72] hover:text-[#C5C2B8]'
                        }`}
                      >
                        {file.tab}
                      </button>
                    );
                  })}
                </div>

                {/* Syntax-styled code lines */}
                <div className="flex-1 overflow-x-auto neuro-scroll px-3.5 py-4 font-mono text-[12px] leading-[1.78]">
                  {currentFile.lines.map((line, i) => {
                    const lineNumber = i + 1;
                    const isHighlighted = lineNumber === activeLine;
                    return (
                      <div
                        key={`${currentFile.id}-${lineNumber}`}
                        className={`flex items-start gap-4 rounded px-2 transition-colors duration-300 ${
                          isHighlighted ? 'bg-[#D6B46A]/[0.08]' : ''
                        }`}
                      >
                        <span className="w-5 shrink-0 select-none text-right text-[#56544E] tabular-nums">
                          {lineNumber}
                        </span>
                        <span
                          className={`whitespace-pre ${
                            line.startsWith('#') || line.startsWith('//')
                              ? 'text-[#77736A]'
                              : line.includes('import ') || line.includes('export ') || line.includes('return ')
                                ? 'text-[#E8C97F]'
                                : line.includes('echo ') || line.includes('console.log')
                                  ? 'text-[#D6B46A]'
                                  : 'text-[#DDDAD2]'
                          }`}
                        >
                          {line || ' '}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Docked Terminal Output Strip */}
                <div className="border-t border-white/[0.06] bg-[#060608] px-5 py-3 font-mono text-[12px]">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[#A6A298]">
                    <span>
                      <span className="text-[#D6B46A]">$</span> npm run build &amp;&amp; npm test
                    </span>
                    <span className="text-[#9E9B93]">exit 0 · preview bound :3000</span>
                  </div>
                </div>
              </div>

              {/* Live Browser Preview Pane (visible on large screens) */}
              <div className="hidden lg:flex flex-col min-w-0 border-l border-white/[0.06] bg-[#0A0A0D] p-4">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 text-[11px] font-mono text-[#8A867C]">
                  <span>BROWSER PREVIEW</span>
                  <span>localhost:3000</span>
                </div>
                <div className="mt-3 flex-1 rounded-xl border border-white/[0.07] bg-[#0E0E12] p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="h-2 w-16 rounded-full bg-[#D6B46A]/60" />
                    <div className="mt-4 h-3 w-4/5 rounded bg-[#F5F4F0]/80" />
                    <div className="mt-2 h-2.5 w-3/5 rounded bg-white/[0.16]" />
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <div className="h-14 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                        <div className="h-1.5 w-8 rounded bg-[#D6B46A]/45" />
                        <div className="mt-3 h-2 w-12 rounded bg-white/[0.2]" />
                      </div>
                      <div className="h-14 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                        <div className="h-1.5 w-10 rounded bg-white/[0.25]" />
                        <div className="mt-3 h-2 w-10 rounded bg-white/[0.18]" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 border-t border-white/[0.06] pt-3">
                    <p className="text-[11px] text-[#8E8A81]">AI Execution Status</p>
                    <p className="mt-1 text-[12px] font-medium text-[#E8CFA0] leading-snug">
                      {EXECUTION_STAGES[activeStage]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle bottom vignette fade echoing the reference depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none h-8 bg-gradient-to-t from-[#050505]/70 to-transparent -mt-8 relative z-10"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
