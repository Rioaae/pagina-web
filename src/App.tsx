import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroScene } from './components/HeroScene';
import { StorytellingScene } from './components/StorytellingScene';
import { LearningExperienceScene } from './components/LearningExperienceScene';
import { MethodologyScene } from './components/MethodologyScene';
import { LearningClubsScene } from './components/LearningClubsScene';
import { LifeStagesScene } from './components/LifeStagesScene';
import { CefrLevelsScene } from './components/CefrLevelsScene';
import { CertificationsScene } from './components/CertificationsScene';
import { ProvenResultsScene } from './components/ProvenResultsScene';
import { CampusLocationsScene } from './components/CampusLocationsScene';
import { SiteFooter } from './components/ClosingScene';
import { LeadCaptureScene } from './components/LeadCaptureScene';
import { PrivacyModal, type LegalTab } from './components/PrivacyModal';
import type { LifeStage } from './data/content';

function resolveLegalHash(hash: string): LegalTab | null {
  const normalized = hash.replace(/^#/, '').trim().toLowerCase();
  if (normalized === 'terminos' || normalized === 'terminos-y-condiciones' || normalized === 'legal') {
    return 'terminos';
  }
  if (normalized === 'datos' || normalized === 'tratamiento-de-datos' || normalized === 'privacidad') {
    return 'datos';
  }
  return null;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [navTheme, setNavTheme] = useState<'dark' | 'light'>('dark');
  const [preselectedGoal, setPreselectedGoal] = useState<string | null>(null);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(() =>
    typeof window !== 'undefined' ? resolveLegalHash(window.location.hash) : null,
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState<boolean>(false);

  // Allow opening the hidden legal tab directly via #terminos or #datos URL hash
  useEffect(() => {
    const syncFromHash = () => {
      const matched = resolveLegalHash(window.location.hash);
      if (matched) {
        setLegalTab(matched);
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openLegal = (tab: LegalTab) => {
    setLegalTab(tab);
  };

  const closeLegal = () => {
    setLegalTab(null);
    if (resolveLegalHash(window.location.hash)) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  // Listen for Google Maps Platform quota/auth warning events at top-level state
  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Adapt fixed glassmorphism navbar subtly to the background theme and active anchor section
  useEffect(() => {
    const updateActiveFromScroll = () => {
      const probeY = 96;
      const themedNodes = Array.from(
        document.querySelectorAll<HTMLElement>('[data-section-theme]'),
      );

      for (const node of themedNodes) {
        const rect = node.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const theme = node.dataset.sectionTheme === 'light' ? 'light' : 'dark';
          setNavTheme((prev) => (prev === theme ? prev : theme));
          if (node.id) {
            setActiveSection((prev) => (prev === node.id ? prev : node.id));
          }
          break;
        }
      }
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
    };
  }, []);

  const scrollToLeadForm = (goal?: string) => {
    if (goal) {
      setPreselectedGoal(goal);
    }
    const target = document.getElementById('contacto');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCertificationInterest = (_certName: string) => {
    scrollToLeadForm('Obtener una certificación internacional');
  };

  const handleSelectStage = (stage: LifeStage) => {
    scrollToLeadForm(stage.defaultGoal);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#0A0A0A]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[60] shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        activeSection={activeSection}
        navTheme={navTheme}
        onStartClick={() => scrollToLeadForm()}
      />

      <main>
        <HeroScene onStartClick={() => scrollToLeadForm()} />
        <StorytellingScene />
        <LearningExperienceScene />
        <MethodologyScene />
        <LearningClubsScene />
        <LifeStagesScene onSelectStage={handleSelectStage} />
        <CefrLevelsScene />
        <CertificationsScene onCertificationInterest={handleCertificationInterest} />
        <ProvenResultsScene />
        <LeadCaptureScene
          preselectedGoal={preselectedGoal}
          onOpenLegal={openLegal}
        />
        <CampusLocationsScene />
        <SiteFooter onOpenLegal={openLegal} />
      </main>

      <PrivacyModal
        open={legalTab !== null}
        activeTab={legalTab ?? 'terminos'}
        onTabChange={setLegalTab}
        onClose={closeLegal}
      />
    </div>
  );
}
