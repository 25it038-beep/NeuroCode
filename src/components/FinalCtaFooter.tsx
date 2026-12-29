import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { NeuroLogo } from './NeuroLogo';
import { NEURO_CONFIG, NEURO_RELEASE, NEURO_URLS, type ModalKind } from '../config/urls';

interface FinalCtaFooterProps {
  onOpenModal: (kind: Exclude<ModalKind, null>) => void;
}

export function FinalCtaFooter({ onOpenModal }: FinalCtaFooterProps) {
  return (
    <>
      <section className="relative overflow-hidden py-28 sm:py-36 border-t border-white/[0.06]">
        {/* Cinematic centered golden horizon light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-35 [mask-image:radial-gradient(ellipse_55%_55%_at_50%_50%,black_10%,transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] bg-[radial-gradient(ellipse_60%_65%_at_50%_100%,rgba(214,180,106,0.16),transparent_72%)]"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-[820px] px-5 sm:px-8 text-center"
        >
          <p className="text-[12px] font-medium tracking-[0.22em] text-[#D6B46A]">
            {NEURO_CONFIG.companyName.toUpperCase()}
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F5F4F0]">
            Your Ideas Deserve More Than{' '}
            <span className="text-gold-gradient">Just Code.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[540px] text-[16.5px] leading-[1.68] text-[#A8A59D]">
            Give NEURO an instruction. Let it engineer the outcome.
          </p>

          <div className="mt-9 flex items-center justify-center">
            <a
              href={NEURO_URLS.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[15px] font-semibold text-[#0A0804] bg-gradient-to-b from-[#F0D9A3] to-[#C8A252] hover:from-[#F6E4B9] hover:to-[#D6B46A] rounded-lg transition-all duration-200 shadow-[0_12px_44px_rgba(214,180,106,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E0B0]"
            >
              <span>Start Building with NEURO</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-6 text-[13px] text-[#8A867C]">
            {NEURO_CONFIG.tagline}
          </p>
        </motion.div>
      </section>

      <footer className="border-t border-white/[0.08] bg-[#040405] py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr_1fr] gap-10 pb-12 border-b border-white/[0.06]">
            <div>
              <NeuroLogo compact />
              <p className="mt-4 text-[14px] font-medium text-[#D8D5CD]">
                Powered by{' '}
                <a
                  href={NEURO_URLS.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ECD49D] hover:underline underline-offset-4"
                >
                  {NEURO_CONFIG.companyName}
                </a>
              </p>
              <p className="mt-1.5 text-[13.5px] text-[#8A867C]">
                {NEURO_CONFIG.footerMotto}
              </p>
            </div>

            <div>
              <p className="text-[12px] font-medium tracking-[0.12em] text-[#9E9B93]">PRODUCT</p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#A8A59D]">
                <li>
                  <a href="#overview" className="hover:text-[#F5F4F0] transition-colors">
                    Overview
                  </a>
                </li>
                <li>
                  <a href="#capabilities" className="hover:text-[#F5F4F0] transition-colors">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="#workspace" className="hover:text-[#F5F4F0] transition-colors">
                    Workspace
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#F5F4F0] transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#F5F4F0] transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[12px] font-medium tracking-[0.12em] text-[#9E9B93]">RESOURCES</p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#A8A59D]">
                <li>
                  <a
                    href={NEURO_URLS.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F3E0B0] transition-colors"
                  >
                    Download NEURO Code (v{NEURO_RELEASE.version})
                  </a>
                </li>
                <li>
                  <a
                    href={NEURO_URLS.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F5F4F0] transition-colors"
                  >
                    HS AI Solutions
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('privacy')}
                    className="hover:text-[#F5F4F0] transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <a
                    href={NEURO_URLS.contactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F5F4F0] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-[#78746B]">
            <p>© {new Date().getFullYear()} {NEURO_CONFIG.companyName}. All rights reserved.</p>
            <p>NEURO Code — Autonomous AI Software Engineering Platform</p>
          </div>
        </div>
      </footer>
    </>
  );
}
