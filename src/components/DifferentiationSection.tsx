import { Check, Minus } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/content';

export function DifferentiationSection() {
  return (
    <section id="comparison" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="max-w-[700px]">
          <p className="text-[12px] font-medium tracking-[0.2em] text-[#D6B46A]">
            WHY NEURO CODE
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F5F4F0]">
            AI That Doesn&apos;t Stop at Suggestions.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.68] text-[#A8A59D]">
            Compare how conventional AI coding assistance hands off manual steps versus how NEURO
            Code owns the full execution cycle inside its development environment.
          </p>
        </div>

        {/* Clean hairline comparison matrix */}
        <div className="mt-14 overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#09090B]">
          <table className="w-full min-w-[660px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#0C0C0F]">
                <th scope="col" className="py-4 px-6 text-[12px] font-medium tracking-[0.08em] text-[#8E8A81] w-[26%]">
                  STAGE
                </th>
                <th scope="col" className="py-4 px-6 text-[13px] font-medium text-[#A8A59D] w-[34%]">
                  Traditional AI Assistance
                </th>
                <th scope="col" className="py-4 px-6 text-[13px] font-semibold text-[#F3E0B0] bg-[#D6B46A]/[0.06] w-[40%]">
                  NEURO Code
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.area} className="transition-colors hover:bg-white/[0.015]">
                  <th scope="row" className="py-5 px-6 align-top text-[14px] font-medium text-[#D8D5CD]">
                    {row.area}
                  </th>
                  <td className="py-5 px-6 align-top text-[14px] leading-relaxed text-[#9A968D]">
                    <div className="flex items-start gap-2.5">
                      <Minus className="h-4 w-4 shrink-0 mt-1 text-[#625F57]" aria-hidden="true" />
                      <span>{row.traditional}</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 align-top text-[14.5px] leading-relaxed text-[#F5F4F0] bg-[#D6B46A]/[0.04]">
                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 mt-1 text-[#D6B46A]" aria-hidden="true" />
                      <span>{row.neuro}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
