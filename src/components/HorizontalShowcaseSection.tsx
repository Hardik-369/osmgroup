import { useEffect, useMemo, useRef, useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Button } from '@astryxdesign/core/Button';
import { HStack } from '@astryxdesign/core/HStack';
import { VStack } from '@astryxdesign/core/VStack';
import { COMPANIES, type CompanyEntity, type SectorId } from '../data/companies';
import { formatSerialNumber } from '../utils/directory';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { ScultaModelViewer } from './ScultaModelViewer';

import towerGlbUrl from '../assets/models/osm_tower_complex.glb?url';
import hospitalGlbUrl from '../assets/models/osm_hospital_pavilion.glb?url';
import solarGlbUrl from '../assets/models/osm_solar_tracker.glb?url';
import dairyGlbUrl from '../assets/models/osm_dairy_silo_plant.glb?url';

interface ShowcaseSlide {
  id: string;
  indexLabel: string;
  sectorId: SectorId;
  eyebrow: string;
  title: string;
  italicAccent: string;
  summary: string;
  modelUrl: string;
  modelCaption: string;
  accentHex: string;
  cameraDistance: number;
  initialYaw: number;
}

const SLIDE_SPECS: ShowcaseSlide[] = [
  {
    id: 'infra-model',
    indexLabel: '01 / 04',
    sectorId: 'infrastructure',
    eyebrow: 'Infrastructure & Real Estate',
    title: 'Structural',
    italicAccent: 'Urban Scale',
    summary:
      'Civil contracting, real estate development, and urban buildcon registered across Pune, Solapur, Latur, Navi Mumbai, and Surat.',
    modelUrl: towerGlbUrl,
    modelCaption: 'Sculta CAD · Twin Tower Complex',
    accentHex: '#334155',
    cameraDistance: 4.9,
    initialYaw: -0.62,
  },
  {
    id: 'hospital-model',
    indexLabel: '02 / 04',
    sectorId: 'hospitals',
    eyebrow: 'Hospitals & Clinical Care',
    title: 'Clinical',
    italicAccent: 'Care Architecture',
    summary:
      'Dedicated multispeciality hospital infrastructure and clinical delivery registered under ROC Pune (NIC 85100 & 85110).',
    modelUrl: hospitalGlbUrl,
    modelCaption: 'Sculta CAD · Multispeciality Pavilion',
    accentHex: '#0f766e',
    cameraDistance: 4.8,
    initialYaw: -0.52,
  },
  {
    id: 'solar-model',
    indexLabel: '03 / 04',
    sectorId: 'energy-chemicals',
    eyebrow: 'Clean Energy & Technology',
    title: 'Solar',
    italicAccent: 'Power Systems',
    summary:
      'Renewable solar electricity generation alongside precision industrial chemicals, petroleum-allied manufacturing, and minerals.',
    modelUrl: solarGlbUrl,
    modelCaption: 'Sculta CAD · Dual-Axis Solar Tracker',
    accentHex: '#1d4ed8',
    cameraDistance: 4.7,
    initialYaw: -0.45,
  },
  {
    id: 'dairy-model',
    indexLabel: '04 / 04',
    sectorId: 'agro-dairy',
    eyebrow: 'Agro & Dairy Processing',
    title: 'Integrated',
    italicAccent: 'Dairy Operations',
    summary:
      'Milk processing, pulse cultivation, cold-chain trade, and agricultural input supply anchored in Ahilyanagar, Nanded, Solapur, and Latur.',
    modelUrl: dairyGlbUrl,
    modelCaption: 'Sculta CAD · Twin Silo Processing Plant',
    accentHex: '#166534',
    cameraDistance: 4.9,
    initialYaw: -0.56,
  },
];

interface HorizontalShowcaseSectionProps {
  sectorCounts: Record<SectorId, number>;
  onFilterBySector: (sectorId: SectorId) => void;
  onInspectCompany: (company: CompanyEntity) => void;
}

export function HorizontalShowcaseSection({
  sectorCounts,
  onFilterBySector,
  onInspectCompany,
}: HorizontalShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const slidesWithEntities = useMemo(() => {
    const rank = (status: CompanyEntity['verificationStatus']) =>
      status === 'verified-web' ? 0 : status === 'verified-mca' ? 1 : 2;
    return SLIDE_SPECS.map((slide) => {
      const matching = COMPANIES.filter((c) => c.sectorId === slide.sectorId).sort(
        (a, b) => rank(a.verificationStatus) - rank(b.verificationStatus) || a.serialNo - b.serialNo,
      );
      return {
        ...slide,
        count: sectorCounts[slide.sectorId] ?? matching.length,
        featuredEntities: matching.slice(0, 3),
      };
    });
  }, [sectorCounts]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const progressEl = progressRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const getScrollAmount = () => Math.max(track.scrollWidth - section.clientWidth, 0);

      const tl = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(getScrollAmount() * 1.05, 900)}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressEl) {
              progressEl.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            }
            const idx = Math.min(
              SLIDE_SPECS.length - 1,
              Math.floor(self.progress * SLIDE_SPECS.length),
            );
            setActiveSlideIndex(idx);
          },
        },
      });

      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

      return () => {
        window.clearTimeout(refreshTimer);
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      data-testid="horizontal-gallery-section"
      className="relative w-full overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-background-default)]/82"
    >
      {/* Fixed editorial chrome inside pinned frame */}
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-4 sm:px-6 md:pt-14 md:pb-3 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <VStack gap={1}>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
              05 · 3D Architectural Gallery
            </p>
            <Heading
              level={2}
              id="gallery-heading"
              textWrap="balance"
              className="font-editorial text-3xl leading-[1.05] sm:text-4xl"
            >
              Core Operating{' '}
              <span className="font-editorial-italic font-normal">Disciplines</span>
            </Heading>
          </VStack>

          <div className="hidden items-center gap-4 md:flex">
            <span className="font-tabular-mono text-xs text-[var(--color-text-secondary)]">
              {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
              {String(SLIDE_SPECS.length).padStart(2, '0')}
            </span>
            <div className="h-[2px] w-36 overflow-hidden rounded-full bg-[var(--color-border)]">
              <div
                ref={progressRef}
                data-testid="horizontal-gallery-progress"
                className="h-full w-full origin-left scale-x-0 bg-[var(--color-text-primary)] will-change-transform"
              />
            </div>
            <span className="text-[11px] font-medium tracking-[0.14em] text-[var(--color-text-secondary)] uppercase">
              Scroll →
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal scrolling track on desktop; smooth vertical stack on mobile */}
      <div
        ref={trackRef}
        data-testid="horizontal-gallery-track"
        className="flex flex-col gap-10 px-4 pb-14 sm:px-6 md:w-max md:flex-row md:gap-0 md:px-0 md:pb-12 will-change-transform"
      >
        {slidesWithEntities.map((slide) => (
          <article
            key={slide.id}
            data-testid={`gallery-slide-${slide.id}`}
            className="w-full shrink-0 md:flex md:h-[calc(100vh-11rem)] md:min-h-[460px] md:w-[92vw] md:max-w-[1280px] md:items-center md:px-10 lg:w-[86vw] lg:px-16"
          >
            <div className="grid w-full grid-cols-1 items-center gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-background-surface)]/95 p-5 shadow-sm md:grid-cols-12 md:gap-8 md:p-8 lg:p-10">
              {/* Interactive Sculta 3D CAD Viewport */}
              <div className="relative md:col-span-7">
                <div className="relative h-[280px] w-full overflow-hidden rounded-xl border border-[var(--color-border)]/70 bg-gradient-to-b from-slate-50 via-white to-slate-100/90 sm:h-[340px] md:h-[380px] lg:h-[420px]">
                  <ScultaModelViewer
                    modelUrl={slide.modelUrl}
                    label={slide.title + ' ' + slide.italicAccent}
                    accentHex={slide.accentHex}
                    cameraDistance={slide.cameraDistance}
                    initialYaw={slide.initialYaw}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--color-text-secondary)]">
                  <span className="font-tabular-mono uppercase tracking-[0.12em]">
                    {slide.modelCaption}
                  </span>
                  <span className="hidden sm:inline">Drag to inspect 360°</span>
                </div>
              </div>

              {/* Compact Editorial Brief & Verified Entities */}
              <div className="md:col-span-5">
                <VStack gap={4}>
                  <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[var(--color-text-secondary)] uppercase">
                      {slide.eyebrow}
                    </span>
                    <span className="font-tabular-mono text-xs font-medium text-[var(--color-text-primary)]">
                      {slide.indexLabel}
                    </span>
                  </div>

                  <h3 className="font-editorial text-3xl leading-[1.06] font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl lg:text-5xl">
                    {slide.title}{' '}
                    <span className="font-editorial-italic block font-normal">
                      {slide.italicAccent}
                    </span>
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {slide.summary}
                  </p>

                  <div className="border-t border-[var(--color-border)] pt-3">
                    <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-text-secondary)] uppercase">
                      Verified Entities ({slide.count} Registered)
                    </p>
                    <ul className="space-y-1.5">
                      {slide.featuredEntities.map((entity) => (
                        <li key={entity.id}>
                          <button
                            type="button"
                            onClick={() => onInspectCompany(entity)}
                            className="flex w-full items-baseline justify-between gap-3 rounded-md py-1 text-left transition-colors hover:text-[var(--color-text-accent)]"
                          >
                            <span className="truncate text-xs font-medium text-[var(--color-text-primary)]">
                              <span className="font-tabular-mono mr-1.5 text-[var(--color-text-secondary)]">
                                #{formatSerialNumber(entity.serialNo)}
                              </span>
                              {entity.name}
                            </span>
                            <span className="shrink-0 text-[11px] text-[var(--color-text-secondary)]">
                              {entity.regionHub} →
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <HStack gap={3} className="pt-1">
                    <Button
                      label={`View ${slide.count} Entities`}
                      variant="primary"
                      size="sm"
                      onClick={() => onFilterBySector(slide.sectorId)}
                    />
                  </HStack>
                </VStack>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
