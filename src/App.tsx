import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductIntroSection } from './components/ProductIntroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { WorkspaceSection } from './components/WorkspaceSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BuildShowcaseSection } from './components/BuildShowcaseSection';
import { DifferentiationSection } from './components/DifferentiationSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { ProductLinkModal } from './components/ProductLinkModal';
import { NEURO_CONFIG, type ModalKind } from './config/urls';
import { resolveConfiguredUrl } from './utils/workspaceLogic';

export default function App() {
  const [modalKind, setModalKind] = useState<ModalKind>(null);

  const handleOpenDestination = (kind: Exclude<ModalKind, null>) => {
    const map = {
      launch: NEURO_CONFIG.links.app.url,
      docs: NEURO_CONFIG.links.docs.url,
      contact: NEURO_CONFIG.links.contact.url,
      privacy: NEURO_CONFIG.links.privacy.url,
    };
    const externalUrl = resolveConfiguredUrl(map[kind]);
    if (externalUrl) {
      window.location.assign(externalUrl);
      return;
    }
    setModalKind(kind);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#F5F4F0]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#D6B46A] focus:px-4 focus:py-2 focus:text-[#0A0804] focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <ProductIntroSection />
          <CapabilitiesSection />
          <WorkspaceSection />
          <HowItWorksSection />
          <BuildShowcaseSection />
          <DifferentiationSection />
          <FaqSection />
        </main>

        <FinalCtaFooter onOpenModal={handleOpenDestination} />

        <ProductLinkModal kind={modalKind} onClose={() => setModalKind(null)} />
      </div>
    </MotionConfig>
  );
}
