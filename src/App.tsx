import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { COMPANIES, SECTORS, type CompanyEntity, type SectorId } from './data/companies';
import {
  filterCompanies,
  getDefaultFilters,
  getGroupStats,
  getSectorCompanyCounts,
  type DirectoryFilters,
} from './utils/directory';
import { ScrollProgressBar } from './components/ScrollMotion';
import { WebGLBackground } from './components/WebGLBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndOverview } from './components/AboutAndOverview';
import { IndustryPortfolio } from './components/IndustryPortfolio';
import { HorizontalShowcaseSection } from './components/HorizontalShowcaseSection';
import { SectorShowcaseSection } from './components/SectorShowcaseSection';
import { GrowthTimelineAndFaq } from './components/GrowthTimelineAndFaq';
import { DirectorySection } from './components/DirectorySection';
import { EcosystemSection } from './components/EcosystemSection';
import { ValuesAndInnovation } from './components/ValuesAndInnovation';
import { CompanyProfileDrawer } from './components/CompanyProfileDrawer';
import { ContactAndFooter } from './components/ContactAndFooter';

const SECTION_IDS = [
  'hero',
  'about',
  'overview',
  'industries',
  'gallery',
  'showcase',
  'timeline',
  'focus-verticals',
  'faq',
  'directory',
  'ecosystem',
  'values',
  'innovation',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [filters, setFilters] = useState<DirectoryFilters>(getDefaultFilters);
  const [selectedCompany, setSelectedCompany] = useState<CompanyEntity | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [enquiryEntityName, setEnquiryEntityName] = useState<string | null>(null);

  const stats = useMemo(() => getGroupStats(COMPANIES), []);
  const sectorCounts = useMemo(() => getSectorCompanyCounts(COMPANIES), []);
  const filteredCompanies = useMemo(() => filterCompanies(COMPANIES, filters), [filters]);

  const regionalCounts = useMemo(() => {
    const hubs: Array<{ label: string; detail: string; match: CompanyEntity['regionHub'] }> = [
      {
        label: 'Pune Hub',
        detail: 'Pimple Nilakh, Warje, Rahatani, Bhosari, Pashan & Kuruli',
        match: 'Pune',
      },
      {
        label: 'Solapur & Latur',
        detail: 'Jule Solapur, Akkalkot, North Solapur & Datta Nagar',
        match: 'Solapur & Latur',
      },
      {
        label: 'Mumbai & Thane',
        detail: 'CBD Belapur, Navi Mumbai & Thane industrial belt',
        match: 'Mumbai & Thane',
      },
      {
        label: 'Ahilyanagar & Nanded',
        detail: 'Kopargaon integrated dairy & Nanded agro-dairy',
        match: 'Ahmednagar & Nanded',
      },
      {
        label: 'National Hubs',
        detail: 'Bengaluru (KA), Hyderabad (TS) & Surat (GJ)',
        match: 'Other Hubs',
      },
    ];

    return hubs.map((h) => ({
      label: h.label,
      detail: h.detail,
      count: COMPANIES.filter((c) => c.regionHub === h.match).length,
    }));
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveSection(sectionId);
  }, []);

  const handleSelectSectorAndScroll = useCallback(
    (sectorId: SectorId) => {
      setFilters({
        ...getDefaultFilters(),
        sectorId,
      });
      scrollToSection('directory');
    },
    [scrollToSection],
  );

  const handleInspectCompany = useCallback((company: CompanyEntity) => {
    setSelectedCompany(company);
    setDrawerOpen(true);
  }, []);

  const handleEnquireCompany = useCallback(
    (company: CompanyEntity) => {
      setEnquiryEntityName(company.name);
      scrollToSection('contact');
    },
    [scrollToSection],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) {
              setActiveSection(id);
            }
          }
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0.01,
      },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[var(--color-background-default)] text-[var(--color-text-primary)]">
        <WebGLBackground />
        <div className="relative z-10">
          <ScrollProgressBar />
          <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

          <main id="main-content" className="overflow-x-clip">
            <HeroSection
              stats={stats}
              onExploreDirectory={() => scrollToSection('directory')}
              onExploreIndustries={() => scrollToSection('industries')}
            />

            <AboutAndOverview stats={stats} regionalCounts={regionalCounts} />

            <IndustryPortfolio
              sectors={SECTORS}
              sectorCounts={sectorCounts}
              onSelectSector={handleSelectSectorAndScroll}
            />

            <HorizontalShowcaseSection
              sectorCounts={sectorCounts}
              onFilterBySector={handleSelectSectorAndScroll}
              onInspectCompany={handleInspectCompany}
            />

          <SectorShowcaseSection
            sectorCounts={sectorCounts}
            onSelectSector={handleSelectSectorAndScroll}
            onExploreTimeline={() => scrollToSection('timeline')}
          />

          <GrowthTimelineAndFaq
            onInspectCompany={handleInspectCompany}
            onSelectSector={handleSelectSectorAndScroll}
          />

          <DirectorySection
            companies={filteredCompanies}
            filters={filters}
            onFiltersChange={setFilters}
            onInspectCompany={handleInspectCompany}
            totalCount={COMPANIES.length}
          />

          <EcosystemSection
            onInspectCompany={handleInspectCompany}
            onFilterBySector={handleSelectSectorAndScroll}
          />

          <ValuesAndInnovation onInspectCompany={handleInspectCompany} />
        </main>

        <ContactAndFooter
          preselectedEntityName={enquiryEntityName}
          onNavigate={scrollToSection}
          onSelectSectorAndScroll={handleSelectSectorAndScroll}
        />

          <CompanyProfileDrawer
            company={selectedCompany}
            isOpen={drawerOpen}
            onOpenChange={setDrawerOpen}
            onEnquireCompany={handleEnquireCompany}
          />
        </div>
      </div>
    </MotionConfig>
  );
}
