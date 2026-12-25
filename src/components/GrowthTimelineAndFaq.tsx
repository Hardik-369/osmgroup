import { useEffect, useMemo, useRef, useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Stepper, Step } from '@astryxdesign/core/Stepper';
import { TabList, Tab } from '@astryxdesign/core/TabList';
import { CollapsibleGroup, Collapsible } from '@astryxdesign/core/Collapsible';
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList';
import { Banner } from '@astryxdesign/core/Banner';
import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { gsap, GSAP_EDITORIAL_EASE } from '../lib/gsap';
import { COMPANIES, type CompanyEntity, type SectorId } from '../data/companies';
import { formatSerialNumber } from '../utils/directory';
import { RevealOnScroll } from './ScrollMotion';
import sectorEducationImg from '../assets/images/sector_education_campus_1798196407419.jpg';
import sectorHospitalsImg from '../assets/images/sector_hospitals_clinical_1798196406721.jpg';
import sectorAgroDairyImg from '../assets/images/sector_agro_dairy_1794660733654.jpg';
import sectorTechEnergyImg from '../assets/images/sector_tech_energy_1794660733567.jpg';

interface GrowthTimelineAndFaqProps {
  onInspectCompany: (company: CompanyEntity) => void;
  onSelectSector: (sectorId: SectorId) => void;
}

interface TimelineEra {
  label: string;
  description: string;
  years: string[];
  highlight: string;
  summary: string;
}

const TIMELINE_ERAS: TimelineEra[] = [
  {
    label: '1997',
    description: 'IT roots',
    years: ['1997'],
    highlight: 'Public-limited IT foundation',
    summary: 'Earliest verified ROC Hyderabad incorporation in software consultancy.',
  },
  {
    label: '2015',
    description: 'Pune LLP',
    years: ['2015'],
    highlight: 'First Pune infrastructure LLP',
    summary: 'Anchor civil works and land development filing in Pune.',
  },
  {
    label: '2019–2020',
    description: 'Agro wave',
    years: ['2019', '2020'],
    highlight: 'Agro, dairy & trade expansion',
    summary: 'Diversification across Mumbai, Pune, and regional Maharashtra.',
  },
  {
    label: '2021–2022',
    description: 'Hospitals & scale',
    years: ['2021', '2022'],
    highlight: 'Peak institutional growth',
    summary: 'Dedicated hospital filings, solar energy, semiconductors, and diagnostics R&D.',
  },
  {
    label: '2023',
    description: 'Modernization',
    years: ['2023'],
    highlight: 'Dairy, eco-textile & sports',
    summary: 'Kopargaon integrated dairy, Thane eco-texpark, and Pashan sports club.',
  },
];

interface SpotlightTab {
  id: string;
  label: string;
  sectorId: SectorId;
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  entitySerials: number[];
  disclaimer?: string;
}

const SPOTLIGHT_TABS: SpotlightTab[] = [
  {
    id: 'education',
    label: 'Education & Training',
    sectorId: 'education',
    eyebrow: 'Sector 06 · Strategic Focus',
    title: 'Education, Skill & Research Learning',
    summary:
      'Cross-group training, clinical research, and athletic development anchored by four verified entities.',
    image: sectorEducationImg,
    imageAlt: 'Contemporary university and technical training campus with stone colonnade and glass atrium',
    entitySerials: [1, 17, 45, 47],
    disclaimer:
      'Zero standalone school or university CINs appear in the 54-company PDF roster; linked entities are verified operating firms.',
  },
  {
    id: 'hospitals',
    label: 'Hospitals & Care',
    sectorId: 'hospitals',
    eyebrow: 'Sector 04 · ROC Pune',
    title: 'Multispeciality Hospital Infrastructure',
    summary:
      'Two 2022 ROC Pune hospital and clinical-care filings (NIC 85100 & 85110) complementing diagnostics and pharma.',
    image: sectorHospitalsImg,
    imageAlt: 'Modern sandstone and glass multispeciality hospital campus in daylight',
    entitySerials: [43, 47],
  },
  {
    id: 'agro',
    label: 'Agro & Dairy',
    sectorId: 'agro-dairy',
    eyebrow: 'Sector 02 · Regional Belt',
    title: 'Integrated Dairy & Food Systems',
    summary:
      'Ten entities spanning Kopargaon, Solapur, Latur, and Nanded across modern barns and farm supply.',
    image: sectorAgroDairyImg,
    imageAlt: 'Modern integrated dairy processing facility surrounded by green farmland',
    entitySerials: [53, 48, 37, 23],
  },
  {
    id: 'tech-energy',
    label: 'Tech & Energy',
    sectorId: 'technology',
    eyebrow: 'Sectors 03 & 07',
    title: 'Electronics, 4D Design & Solar Power',
    summary:
      'Software, semiconductor circuits, 4D industrial modeling, and solar generation across Pune and Hyderabad.',
    image: sectorTechEnergyImg,
    imageAlt: 'Precision electronics and photovoltaic solar engineering workspace',
    entitySerials: [3, 27, 41, 15],
  },
];

const FAQ_ITEMS = [
  {
    value: 'faq-roster',
    trigger: 'What is the source of the 54 companies listed?',
    answer:
      'Every name and serial number (01–54) originates from the authoritative OSM Group PDF roster, matched with public MCA identifiers, ROC jurisdictions, and NIC classifications.',
  },
  {
    value: 'faq-hospitals',
    trigger: 'How is the Hospitals vertical structured?',
    answer:
      'Sector 04 groups the two 2022 ROC Pune hospital filings: OSM Manomay Healthcare (#43, NIC 85100) and OSM Multispeciality Hospital and Research Center (#47, NIC 85110). Labs and pharma sit in Sector 05.',
  },
  {
    value: 'faq-education',
    trigger: 'Are standalone schools or universities in the PDF?',
    answer:
      'No. Education & Training (Sector 06) is a Strategic Focus vertical linking verified workforce (#01), medical research (#17), sports (#45), and hospital research (#47) entities—no fabricated CINs.',
  },
  {
    value: 'faq-privacy',
    trigger: 'Why are banking and director details omitted?',
    answer:
      'Internal banking metadata, numeric ledger entries, and personal director contact records are excluded to uphold corporate privacy.',
  },
  {
    value: 'faq-contact',
    trigger: 'Which public contact details are verified?',
    answer:
      'OSM Integrated Dairy Farms (#53) publishes osmdairyfarms.com, info@osmdairyfarms.com, and its Kopargaon address. No single group-wide phone number exists in public records.',
  },
];

export function GrowthTimelineAndFaq({
  onInspectCompany,
  onSelectSector,
}: GrowthTimelineAndFaqProps) {
  const [activeStep, setActiveStep] = useState(3);
  const [activeTab, setActiveTab] = useState<string>('education');
  const eraPanelRef = useRef<HTMLDivElement>(null);
  const tabPanelRef = useRef<HTMLDivElement>(null);

  const activeEra = TIMELINE_ERAS[activeStep] ?? TIMELINE_ERAS[0];

  const eraEntities = useMemo(
    () =>
      COMPANIES.filter(
        (c) => c.incorporationDate && activeEra.years.some((y) => c.incorporationDate?.includes(y)),
      ),
    [activeEra],
  );

  const currentTab = SPOTLIGHT_TABS.find((t) => t.id === activeTab) ?? SPOTLIGHT_TABS[0];

  const tabEntities = useMemo(
    () =>
      currentTab.entitySerials
        .map((serial) => COMPANIES.find((c) => c.serialNo === serial))
        .filter((c): c is CompanyEntity => Boolean(c)),
    [currentTab],
  );

  useEffect(() => {
    const el = eraPanelRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.42, ease: GSAP_EDITORIAL_EASE, clearProps: 'transform' },
      );
    });
    return () => mm.revert();
  }, [activeStep]);

  useEffect(() => {
    const el = tabPanelRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 16, scale: 0.99 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.48,
          ease: GSAP_EDITORIAL_EASE,
          clearProps: 'transform',
        },
      );
    });
    return () => mm.revert();
  }, [activeTab]);

  return (
    <>
      <section
        id="timeline"
        aria-labelledby="timeline-heading"
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-muted)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <RevealOnScroll variant="clip" className="mb-8 max-w-2xl">
            <VStack gap={3}>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
                05 · Incorporation Timeline
              </p>
              <Heading
                level={2}
                id="timeline-heading"
                textWrap="balance"
                className="font-editorial text-3xl leading-[1.05] sm:text-5xl"
              >
                Evolution <span className="font-editorial-italic font-normal">1997–2023</span>
              </Heading>
            </VStack>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <Card padding={6}>
              <VStack gap={6}>
                <Stepper
                  activeStep={activeStep}
                  onStepClick={setActiveStep}
                  orientation="horizontal"
                  aria-label="OSM Group incorporation timeline"
                >
                  {TIMELINE_ERAS.map((era, index) => (
                    <Step
                      key={era.label}
                      step={index}
                      label={era.label}
                      description={era.description}
                    />
                  ))}
                </Stepper>

                <Divider />

                <div ref={eraPanelRef} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <VStack gap={3}>
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--color-text-secondary)] uppercase">
                        Era · {activeEra.label}
                      </p>
                      <h3 className="font-editorial text-3xl font-medium text-[var(--color-text-primary)]">
                        {activeEra.highlight}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                        {activeEra.summary}
                      </p>
                      <MetadataList columns="single">
                        <MetadataListItem label="Indexed Filings">
                          <Text type="body" weight="semibold" hasTabularNumbers>
                            {eraEntities.length} verified
                          </Text>
                        </MetadataListItem>
                      </MetadataList>
                    </VStack>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="max-h-64 divide-y divide-[var(--color-border)] overflow-y-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-background-muted)]/35 px-4">
                      {eraEntities.map((entity) => (
                        <button
                          key={entity.id}
                          type="button"
                          onClick={() => onInspectCompany(entity)}
                          className="flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:bg-[var(--color-background-muted)] focus-visible:outline-2 focus-visible:outline-[var(--color-border-blue)]"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[var(--color-text-primary)]">
                              <span className="font-tabular-mono mr-2 text-xs text-[var(--color-text-secondary)]">
                                {formatSerialNumber(entity.serialNo)}
                              </span>
                              {entity.name}
                            </p>
                            <p className="truncate text-xs text-[var(--color-text-secondary)]">
                              {entity.incorporationDate} · {entity.roc ?? entity.location}
                            </p>
                          </div>
                          <span className="shrink-0 text-xs font-medium text-[var(--color-text-accent)]">
                            Inspect
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </VStack>
            </Card>
          </RevealOnScroll>
        </div>
      </section>

      <section
        id="focus-verticals"
        aria-labelledby="focus-verticals-heading"
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <RevealOnScroll variant="clip" className="mb-8 max-w-2xl">
            <VStack gap={3}>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
                06 · Sector Spotlight
              </p>
              <Heading
                level={2}
                id="focus-verticals-heading"
                textWrap="balance"
                className="font-editorial text-3xl leading-[1.05] sm:text-5xl"
              >
                Education, Hospitals &amp; <span className="font-editorial-italic font-normal">Scale</span>
              </Heading>
            </VStack>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <TabList
              role="tablist"
              value={activeTab}
              onChange={setActiveTab}
              hasDivider
              size="md"
              aria-label="Institutional focus pillars"
            >
              {SPOTLIGHT_TABS.map((tab) => (
                <Tab
                  key={tab.id}
                  value={tab.id}
                  label={tab.label}
                  panelId={`focus-panel-${tab.id}`}
                />
              ))}
            </TabList>

            <div
              ref={tabPanelRef}
              id={`focus-panel-${currentTab.id}`}
              role="tabpanel"
              className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-background-muted)]">
                  <AspectRatio ratio={4 / 3} fit="cover">
                    <img
                      src={currentTab.image}
                      alt={currentTab.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </AspectRatio>
                </div>
              </div>

              <div className="lg:col-span-6">
                <VStack gap={4}>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--color-text-secondary)] uppercase">
                    {currentTab.eyebrow}
                  </p>
                  <h3 className="font-editorial text-3xl leading-[1.08] font-medium text-[var(--color-text-primary)] sm:text-4xl">
                    {currentTab.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                    {currentTab.summary}
                  </p>

                  {currentTab.disclaimer ? (
                    <Banner
                      status="info"
                      container="card"
                      collapsible={false}
                      title="Verification Note"
                      description={currentTab.disclaimer}
                    />
                  ) : null}

                  <div className="divide-y divide-[var(--color-border)] rounded-lg border border-[var(--color-border)] bg-[var(--color-background-muted)]/30 px-4">
                    {tabEntities.map((entity) => (
                      <button
                        key={entity.id}
                        type="button"
                        onClick={() => onInspectCompany(entity)}
                        className="flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:bg-[var(--color-background-muted)] focus-visible:outline-2 focus-visible:outline-[var(--color-border-blue)]"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[var(--color-text-primary)]">
                            <span className="font-tabular-mono mr-2 text-xs text-[var(--color-text-secondary)]">
                              {formatSerialNumber(entity.serialNo)}
                            </span>
                            {entity.name}
                          </p>
                          <p className="truncate text-xs text-[var(--color-text-secondary)]">
                            {entity.cinOrLlpin ?? entity.entityType} · {entity.location}
                          </p>
                        </div>
                        <span className="shrink-0 text-xs font-medium text-[var(--color-text-accent)]">
                          View
                        </span>
                      </button>
                    ))}
                  </div>

                  <HStack gap={3}>
                    <Button
                      label={
                        currentTab.sectorId === 'education'
                          ? 'Open in Directory'
                          : `Filter ${currentTab.label}`
                      }
                      variant="secondary"
                      size="sm"
                      onClick={() => onSelectSector(currentTab.sectorId)}
                    />
                  </HStack>
                </VStack>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-muted)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <RevealOnScroll variant="left" className="lg:col-span-4">
              <VStack gap={3}>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
                  Governance FAQ
                </p>
                <Heading
                  level={2}
                  id="faq-heading"
                  textWrap="balance"
                  className="font-editorial text-3xl leading-[1.08] sm:text-4xl"
                >
                  Verification &amp; Scope
                </Heading>
              </VStack>
            </RevealOnScroll>

            <RevealOnScroll variant="right" delay={0.08} className="lg:col-span-8">
              <Card padding={5}>
                <CollapsibleGroup type="single" hasDividers defaultValue="faq-roster">
                  {FAQ_ITEMS.map((item) => (
                    <Collapsible key={item.value} value={item.value} trigger={item.trigger}>
                      <Text type="body" color="secondary" as="p" className="text-sm leading-relaxed">
                        {item.answer}
                      </Text>
                    </Collapsible>
                  ))}
                </CollapsibleGroup>
              </Card>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
