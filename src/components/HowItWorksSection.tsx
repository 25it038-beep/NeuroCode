import { motion } from 'framer-motion';
import { TIMELINE_STAGES } from '../data/content';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-[700px]">
          <p className="text-[12px] font-medium tracking-[0.2em] text-[#D6B46A]">
            HOW IT WORKS
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F5F4F0]">
            From One Prompt to a Finished Product.
          </h2>
        </div>

        {/* Horizontal connected timeline on desktop, vertical on mobile/tablet */}
        <div className="relative mt-16">
          {/* Desktop gold hairline connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[22px] inset-x-0 h-px bg-gradient-to-r from-[#D6B46A]/15 via-[#D6B46A]/55 to-[#D6B46A]/15"
          />

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {TIMELINE_STAGES.map((stage, idx) => (
              <motion.li
                key={stage.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col justify-between"
              >
                <div>
                  <div className="relative z-10 inline-flex h-11 items-center gap-2.5 rounded-lg border border-[#D6B46A]/35 bg-[#09090B] px-3.5">
                    <span className="font-mono text-[12px] font-medium text-[#ECD49D] tabular-nums">
                      {stage.number}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.12em] text-[#C8C3B8]">
                      {stage.label}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[19px] font-semibold leading-snug text-[#F5F4F0]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.68] text-[#A4A097]">
                    {stage.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-white/[0.06] pt-3 font-mono text-[12px] text-[#D6B46A]/85">
                  {stage.output}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
