import { useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Layers } from 'lucide-react';
import type { SectorDefinition, SectorId } from '../data/companies';
import { AnimatedRule, ParallaxFrame, RevealOnScroll } from './ScrollMotion';
import sectorInfrastructureImg from '../assets/images/sector_infrastructure_1794660731919.jpg';
import sectorAgroDairyImg from '../assets/images/sector_agro_dairy_1794660733654.jpg';
import sectorTechEnergyImg from '../assets/images/sector_tech_energy_1794660733567.jpg';
import sectorHospitalsImg from '../assets/images/sector_hospitals_clinical_1798196406721.jpg';
import sectorHealthcareImg from '../assets/images/sector_healthcare_life_1794660733532.jpg';
import sectorEducationImg from '../assets/images/sector_education_campus_1798196407419.jpg';

const SECTOR_IMAGES: Partial<Record<SectorId, string>> = {
  infrastructure: sectorInfrastructureImg,
  'agro-dairy': sectorAgroDairyImg,
  technology: sectorTechEnergyImg,
  hospitals: sectorHospitalsImg,
  healthcare: sectorHealthcareImg,
  education: sectorEducationImg,
};

interface IndustryPortfolioProps {
  sectors: SectorDefinition[];
  sectorCounts: Record<SectorId, number>;
  onSelectSector: (sectorId: SectorId) => void;
}

export function IndustryPortfolio({
  sectors,
  sectorCounts,
  onSelectSector,
}: IndustryPortfolioProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const featuredSectors = sectors.slice(0, 6);
  const secondarySectors = sectors.slice(6);

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]/78"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-22">
        <RevealOnScroll variant="clip" className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <VStack gap={3} className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
              03 · Industry Portfolio
            </p>
            <Heading
              level={2}
              id="industries-heading"
              textWrap="balance"
              className="font-editorial text-3xl leading-[1.05] sm:text-5xl"
            >
              Nine Focused <span className="font-editorial-italic font-normal">Verticals</span>
            </Heading>
          </VStack>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--color-text-secondary)]">
            Eight registered corporate pillars—including Hospitals—plus Education &amp; Training as
            a cross-group focus.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredSectors.map((sector, idx) => {
            const count = sectorCounts[sector.id];
            const hasImageError = Boolean(failedImages[sector.id]);
            const sectorImage = SECTOR_IMAGES[sector.id] ?? sector.image;
            const isFocusOnly = Boolean(sector.isStrategicFocus) && count === 0;

            return (
              <RevealOnScroll
                key={sector.id}
                delay={(idx % 2) * 0.08}
                scaleFrom={0.97}
                className="h-full"
              >
                <Card
                  padding={0}
                  className="group h-full overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="grid h-full grid-cols-1 sm:grid-cols-12">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-background-muted)] sm:col-span-5 sm:aspect-auto sm:h-full">
                      {sectorImage && !hasImageError ? (
                        <ParallaxFrame
                          offsetPx={18}
                          zoomFrom={1.14}
                          zoomTo={1.02}
                          className="h-full w-full"
                        >
                          <img
                            src={sectorImage}
                            alt={sector.imageAlt ?? sector.name}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [sector.id]: true }))
                            }
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </ParallaxFrame>
                      ) : (
                        <div className="flex h-full min-h-[180px] flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 p-4 text-center">
                          <Layers className="h-7 w-7 text-slate-500" aria-hidden="true" />
                          <Text type="supporting">{sector.shortName}</Text>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
                      <VStack gap={3}>
                        <HStack
                          gap={2}
                          vAlign="center"
                          className="text-[11px] font-medium tracking-[0.12em] text-[var(--color-text-secondary)] uppercase"
                        >
                          <span className="font-tabular-mono">{sector.code}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-tabular-mono">
                            {isFocusOnly
                              ? `Focus · ${sector.relatedSerials?.length ?? 0} Linked`
                              : `${count} ${count === 1 ? 'Entity' : 'Entities'}`}
                          </span>
                        </HStack>

                        <h3 className="font-editorial text-2xl leading-[1.12] font-medium text-[var(--color-text-primary)] [text-wrap:balance]">
                          {sector.shortName}
                        </h3>

                        <ul className="space-y-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                          {sector.capabilities.slice(0, 2).map((cap) => (
                            <li key={cap} className="flex items-start gap-2">
                              <span aria-hidden="true">—</span>
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </VStack>

                      <div className="mt-5">
                        <Button
                          label={isFocusOnly ? 'Linked Entities' : `View ${count} Entities`}
                          variant="secondary"
                          size="sm"
                          onClick={() => onSelectSector(sector.id)}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              </RevealOnScroll>
            );
          })}
        </div>

        <AnimatedRule className="my-10" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {secondarySectors.map((sector, idx) => {
            const count = sectorCounts[sector.id];
            return (
              <RevealOnScroll key={sector.id} delay={idx * 0.08} className="h-full">
                <Card
                  padding={5}
                  className="flex h-full flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <VStack gap={3}>
                    <HStack
                      gap={2}
                      vAlign="center"
                      className="text-[11px] font-medium tracking-[0.12em] text-[var(--color-text-secondary)] uppercase"
                    >
                      <span className="font-tabular-mono">{sector.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-tabular-mono">{count} Entities</span>
                    </HStack>

                    <h3 className="font-editorial text-2xl leading-[1.14] font-medium text-[var(--color-text-primary)]">
                      {sector.shortName}
                    </h3>

                    <ul className="space-y-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {sector.capabilities.slice(0, 2).map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <span aria-hidden="true">—</span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </VStack>

                  <div className="mt-5">
                    <Button
                      label={`View ${count} Entities`}
                      variant="secondary"
                      size="sm"
                      onClick={() => onSelectSector(sector.id)}
                    />
                  </div>
                </Card>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
