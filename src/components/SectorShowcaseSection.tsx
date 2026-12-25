import { useMemo, useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { ProgressBar } from '@astryxdesign/core/ProgressBar';
import { Blockquote } from '@astryxdesign/core/Blockquote';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Building2 } from 'lucide-react';
import { COMPANIES, SECTORS, type SectorId } from '../data/companies';
import { AnimatedRule, RevealOnScroll, ZoomScrollStage } from './ScrollMotion';
import showcaseCorridorImg from '../assets/images/showcase_osm_corridor_1798196407619.jpg';

interface SectorShowcaseSectionProps {
  sectorCounts: Record<SectorId, number>;
  onSelectSector: (sectorId: SectorId) => void;
  onExploreTimeline: () => void;
}

export function SectorShowcaseSection({
  sectorCounts,
  onSelectSector,
  onExploreTimeline,
}: SectorShowcaseSectionProps) {
  const [imageError, setImageError] = useState(false);

  const rocBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of COMPANIES) {
      const key = c.roc ?? 'Group List (Unincorporated)';
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([roc, count]) => ({ roc, count }))
      .sort((a, b) => b.count - a.count);
  }, []);

  const total = COMPANIES.length;

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]"
    >
      <ZoomScrollStage
        imageSrc={showcaseCorridorImg}
        imageAlt="Wide aerial architectural corridor showing glass campus, solar roofs, and agricultural landscape"
        cueLabel="Scroll to enter corridor"
        fallback={
          !imageError ? (
            <img
              src={showcaseCorridorImg}
              alt="Wide aerial architectural corridor showing glass campus, solar roofs, and agricultural landscape"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 to-slate-800 text-slate-200">
              <Building2 className="h-12 w-12" aria-hidden="true" />
              <Text type="large">OSM Group Multi-Sector Corridor</Text>
            </div>
          )
        }
      >
        <div className="mx-auto max-w-4xl text-center text-white">
          <VStack gap={5} hAlign="center">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-300 uppercase">
              04 · Integrated Corridor
            </p>
            <h2
              id="showcase-heading"
              className="font-editorial text-[clamp(2.4rem,4.8vw,4.25rem)] leading-[1.02] font-medium text-white [text-wrap:balance]"
            >
              Healthcare, education &amp; clean energy in{' '}
              <span className="font-editorial-italic font-normal">one</span> network.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-slate-200">
              Connecting urban hospitals and research with solar power, agro-dairy, and civil
              infrastructure across four states.
            </p>

            <div className="mt-2 grid w-full max-w-xl grid-cols-3 gap-4 border-y border-white/25 py-5">
              <div>
                <p className="font-editorial text-4xl font-semibold leading-none text-white sm:text-5xl">
                  {total}
                </p>
                <p className="mt-1.5 text-[11px] tracking-[0.12em] text-slate-300 uppercase">
                  Entities
                </p>
              </div>
              <div>
                <p className="font-editorial text-4xl font-semibold leading-none text-white sm:text-5xl">
                  {SECTORS.length}
                </p>
                <p className="mt-1.5 text-[11px] tracking-[0.12em] text-slate-300 uppercase">
                  Verticals
                </p>
              </div>
              <div>
                <p className="font-editorial text-4xl font-semibold leading-none text-white sm:text-5xl">
                  {rocBreakdown.length}
                </p>
                <p className="mt-1.5 text-[11px] tracking-[0.12em] text-slate-300 uppercase">
                  Registries
                </p>
              </div>
            </div>

            <HStack gap={3} wrap="wrap" hAlign="center" className="pt-2">
              <Button
                label="Explore Timeline"
                variant="primary"
                size="md"
                onClick={onExploreTimeline}
              />
              <Button
                label="Hospitals Vertical"
                variant="secondary"
                size="md"
                onClick={() => onSelectSector('hospitals')}
              />
            </HStack>
          </VStack>
        </div>
      </ZoomScrollStage>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <RevealOnScroll variant="left" className="lg:col-span-7">
            <VStack gap={5}>
              <VStack gap={2}>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
                  Portfolio Share
                </p>
                <Heading level={3} textWrap="balance" className="font-editorial text-3xl">
                  Nine-Vertical Composition
                </Heading>
              </VStack>

              <VStack gap={3}>
                {SECTORS.map((sector) => {
                  const count = sectorCounts[sector.id];
                  const isFocus = Boolean(sector.isStrategicFocus) && count === 0;
                  return (
                    <div key={sector.id}>
                      <ProgressBar
                        label={`${sector.code}. ${sector.shortName}`}
                        value={count}
                        max={12}
                        variant={
                          sector.id === 'hospitals'
                            ? 'success'
                            : isFocus
                              ? 'neutral'
                              : 'accent'
                        }
                        hasValueLabel
                        formatValueLabel={() =>
                          isFocus
                            ? `${sector.relatedSerials?.length ?? 0} linked · Focus`
                            : `${count} (${Math.round((count / total) * 100)}%)`
                        }
                      />
                    </div>
                  );
                })}
              </VStack>
            </VStack>
          </RevealOnScroll>

          <RevealOnScroll variant="right" delay={0.1} className="lg:col-span-5">
            <VStack gap={6}>
              <VStack gap={2}>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
                  Jurisdictions
                </p>
                <Heading level={3} textWrap="balance" className="font-editorial text-3xl">
                  ROC Registry Mix
                </Heading>
              </VStack>

              <VStack gap={3}>
                {rocBreakdown.map((item) => (
                  <ProgressBar
                    key={item.roc}
                    label={item.roc}
                    value={item.count}
                    max={total}
                    variant={item.roc === 'ROC Pune' ? 'accent' : 'neutral'}
                    hasValueLabel
                    formatValueLabel={() => `${item.count}`}
                  />
                ))}
              </VStack>

              <AnimatedRule />

              <Blockquote cite="OSM Group Registry Methodology">
                “Strict separation of verified MCA filings from inferred context keeps every
                subsidiary record transparent and audit-ready.”
              </Blockquote>
            </VStack>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
