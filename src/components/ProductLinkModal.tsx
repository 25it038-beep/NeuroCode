import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NEURO_CONFIG, type ModalKind } from '../config/urls';
import { resolveConfiguredUrl } from '../utils/workspaceLogic';

interface ProductLinkModalProps {
  kind: ModalKind;
  onClose: () => void;
}

const MODAL_CONTENT: Record<
  Exclude<ModalKind, null>,
  {
    title: string;
    subtitle: string;
    configKey: 'appUrl' | 'docsUrl' | 'contactUrl' | 'privacyUrl';
    sections: { heading: string; body: string }[];
  }
> = {
  launch: {
    title: 'Launch NEURO Code',
    subtitle: 'Connect this marketing site to your live NEURO Code deployment.',
    configKey: 'appUrl',
    sections: [
      {
        heading: 'Direct platform handoff',
        body: 'Set NEURO_URLS.appUrl inside src/config/urls.ts to send visitors directly to your production NEURO Code workspace.',
      },
      {
        heading: 'Included in the live environment',
        body: 'Isolated Linux virtual machine, terminal command execution, file tree management, live preview servers, research workflows, and project export.',
      },
    ],
  },
  docs: {
    title: 'Documentation',
    subtitle: 'Core concepts for working with NEURO Code.',
    configKey: 'docsUrl',
    sections: [
      {
        heading: 'How sessions operate',
        body: 'Each prompt initializes a planning pass before editing files or executing shell commands inside an isolated Linux workspace.',
      },
      {
        heading: 'Multi-format outputs',
        body: 'Generate full-stack web apps, APIs, structured Markdown research briefs, PDFs, presentation decks, and data analysis notebooks.',
      },
      {
        heading: 'Configuring the external docs link',
        body: 'Set NEURO_URLS.docsUrl in src/config/urls.ts to link straight to your hosted documentation portal.',
      },
    ],
  },
  contact: {
    title: 'Contact HS AI Solutions',
    subtitle: 'Connect with the team behind NEURO Code.',
    configKey: 'contactUrl',
    sections: [
      {
        heading: 'Direct email',
        body: NEURO_CONFIG.contactEmail,
      },
      {
        heading: 'Deployment link configuration',
        body: 'Set NEURO_URLS.contactUrl in src/config/urls.ts to redirect visitors to your support desk or inquiry form.',
      },
    ],
  },
  privacy: {
    title: 'Privacy & Environment Isolation',
    subtitle: 'Summary of workspace isolation principles.',
    configKey: 'privacyUrl',
    sections: [
      {
        heading: 'Isolated project environments',
        body: 'NEURO Code runs development commands inside dedicated Linux virtual machine environments separated from your local computer.',
      },
      {
        heading: 'Marketing site transparency',
        body: 'This product page does not transmit prompts, store accounts, or run hidden telemetry. Interactive previews execute strictly in the browser using static sample data.',
      },
      {
        heading: 'Configuring your published policy',
        body: 'Set NEURO_URLS.privacyUrl in src/config/urls.ts to open your full legal privacy policy document.',
      },
    ],
  },
};

export function ProductLinkModal({ kind, onClose }: ProductLinkModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!kind) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [kind, onClose]);

  const content = kind ? MODAL_CONTENT[kind] : null;
  const copyValue =
    kind === 'contact' ? NEURO_CONFIG.contactEmail : `src/config/urls.ts -> ${content?.configKey ?? ''}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const configuredHref =
    kind === 'launch'
      ? resolveConfiguredUrl(NEURO_CONFIG.links.app.url)
      : kind === 'docs'
        ? resolveConfiguredUrl(NEURO_CONFIG.links.docs.url)
        : kind === 'contact'
          ? resolveConfiguredUrl(NEURO_CONFIG.links.contact.url)
          : kind === 'privacy'
            ? resolveConfiguredUrl(NEURO_CONFIG.links.privacy.url)
            : null;

  return (
    <AnimatePresence>
      {kind && content && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[540px] rounded-2xl border border-[#D6B46A]/28 bg-[#0C0C0F] p-6 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[1px] hero-frame-edge-glow opacity-70" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11.5px] tracking-[0.12em] text-[#D6B46A]">
                  NEURO CODE · {NEURO_CONFIG.companyName.toUpperCase()}
                </p>
                <h3
                  id="product-modal-title"
                  className="mt-2 font-display text-[24px] font-semibold text-[#F5F4F0]"
                >
                  {content.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] text-[#A8A59D]">{content.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] text-[#C8C3B8] hover:text-[#F5F4F0] hover:border-[#D6B46A]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4 border-t border-white/[0.07] pt-5">
              {content.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="text-[13.5px] font-semibold text-[#EAE7DF]">{section.heading}</h4>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#9E9B93]">{section.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#121216] px-4 py-2.5 text-[13px] font-medium text-[#E8E5DC] hover:border-[#D6B46A]/40 transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-[#D6B46A]" /> : <Copy className="h-4 w-4" />}
                <span>
                  {copied
                    ? 'Copied'
                    : kind === 'contact'
                      ? 'Copy Email'
                      : 'Copy Config Path'}
                </span>
              </button>

              {configuredHref ? (
                <a
                  href={configuredHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-gradient-to-b from-[#ECD49D] to-[#C9A457] px-5 py-2.5 text-[13.5px] font-semibold text-[#0A0804]"
                >
                  Open Destination
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-lg bg-gradient-to-b from-[#ECD49D] to-[#C9A457] px-5 py-2.5 text-[13.5px] font-semibold text-[#0A0804] cursor-pointer"
                >
                  Done
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
