import { useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Divider } from '@astryxdesign/core/Divider';
import { Layers } from 'lucide-react';
import type { SectorDefinition, SectorId } from '../data/companies';
import sectorInfrastructureImg from '../assets/images/sector_infrastructure_1794660731919.jpg';
import sectorAgroDairyImg from '../assets/images/sector_agro_dairy_1794660733654.jpg';
import sectorTechEnergyImg from '../assets/images/sector_tech_energy_1794660733567.jpg';
import sectorHealthcareImg from '../assets/images/sector_healthcare_life_1794660733532.jpg';

const SECTOR_IMAGES: Partial<Record<SectorId, string>> = {
  infrastructure: sectorInfrastructureImg,
  'agro-dairy': sectorAgroDairyImg,
  technology: sectorTechEnergyImg,
  healthcare: sectorHealthcareImg,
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
  const featuredSectors = sectors.slice(0, 4);
  const secondarySectors = sectors.slice(4);

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <VStack gap={3} className="max-w-2xl">
            <Text type="label" color="secondary">
              03 · Industry Portfolio
            </Text>
            <Heading level={2} id="industries-heading" textWrap="balance" className="font-editorial text-3xl sm:text-4xl">
              Seven Diversified Pillars of Operation
            </Heading>
            <Text type="body" color="secondary" as="p" className="leading-relaxed">
              Each vertical groups OSM Group subsidiaries and operating ventures by their verified
              industrial classification and domain mandate. Select any sector to filter the
              54-company directory.
            </Text>
          </VStack>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredSectors.map((sector) => {
            const count = sectorCounts[sector.id];
            const hasImageError = Boolean(failedImages[sector.id]);
            const sectorImage = SECTOR_IMAGES[sector.id] ?? sector.image;

            return (
              <Card key={sector.id} padding={0} className="overflow-hidden">
                <div className="grid h-full grid-cols-1 sm:grid-cols-12">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-background-muted)] sm:col-span-5 sm:aspect-auto sm:h-full">
                    {sectorImage && !hasImageError ? (
                      <img
                        src={sectorImage}
                        alt={sector.imageAlt ?? sector.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [sector.id]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full min-h-[180px] flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 p-4 text-center">
                        <Layers className="h-7 w-7 text-slate-500" aria-hidden="true" />
                        <Text type="supporting">{sector.shortName}</Text>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:col-span-7">
                    <VStack gap={3}>
                      <HStack gap={2} vAlign="center" className="text-xs text-[var(--color-text-secondary)]">
                        <span className="font-tabular-mono">Sector {sector.code}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-tabular-mono">{count} Companies</span>
                      </HStack>

                      <Heading level={3} textWrap="balance">
                        {sector.name}
                      </Heading>

                      <Text type="supporting" as="p" className="leading-relaxed">
                        {sector.summary}
                      </Text>

                      <ul className="mt-1 space-y-1 text-xs text-[var(--color-text-secondary)]">
                        {sector.capabilities.slice(0, 3).map((cap) => (
                          <li key={cap} className="flex items-start gap-2">
                            <span aria-hidden="true">—</span>
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </VStack>

                    <div className="mt-6">
                      <Button
                        label={`View ${count} ${sector.shortName} Entities`}
                        variant="secondary"
                        size="sm"
                        onClick={() => onSelectSector(sector.id)}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <Divider className="my-10" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {secondarySectors.map((sector) => {
            const count = sectorCounts[sector.id];
            return (
              <Card key={sector.id} padding={5} className="flex flex-col justify-between">
                <VStack gap={3}>
                  <HStack gap={2} vAlign="center" className="text-xs text-[var(--color-text-secondary)]">
                    <span className="font-tabular-mono">Sector {sector.code}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-tabular-mono">{count} Companies</span>
                  </HStack>

                  <Heading level={3} textWrap="balance">
                    {sector.name}
                  </Heading>

                  <Text type="supporting" as="p" className="leading-relaxed">
                    {sector.summary}
                  </Text>

                  <ul className="mt-1 space-y-1 text-xs text-[var(--color-text-secondary)]">
                    {sector.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <span aria-hidden="true">—</span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </VStack>

                <div className="mt-6">
                  <Button
                    label={`View ${count} Entities`}
                    variant="secondary"
                    size="sm"
                    onClick={() => onSelectSector(sector.id)}
                  />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
