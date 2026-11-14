import { useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Divider } from '@astryxdesign/core/Divider';
import {
  COMPANIES,
  SECTORS,
  type CompanyEntity,
  type SectorId,
} from '../data/companies';
import { formatSerialNumber } from '../utils/directory';

interface EcosystemSectionProps {
  onInspectCompany: (company: CompanyEntity) => void;
  onFilterBySector: (sectorId: SectorId) => void;
}

interface NodeCoordinate {
  id: SectorId;
  x: number;
  y: number;
}

const NODE_COORDINATES: NodeCoordinate[] = [
  { id: 'infrastructure', x: 180, y: 90 },
  { id: 'energy-chemicals', x: 460, y: 75 },
  { id: 'technology', x: 740, y: 120 },
  { id: 'agro-dairy', x: 150, y: 270 },
  { id: 'logistics-services', x: 460, y: 245 },
  { id: 'textiles-manufacturing', x: 750, y: 295 },
  { id: 'healthcare', x: 460, y: 400 },
];

export function EcosystemSection({
  onInspectCompany,
  onFilterBySector,
}: EcosystemSectionProps) {
  const [selectedSectorId, setSelectedSectorId] = useState<SectorId>('agro-dairy');

  const activeSector = SECTORS.find((s) => s.id === selectedSectorId) ?? SECTORS[0];
  const activeCompanies = COMPANIES.filter((c) => c.sectorId === activeSector.id);
  const connectedSet = new Set<SectorId>([
    activeSector.id,
    ...activeSector.connectedSectors,
  ]);

  const coordMap = new Map<SectorId, NodeCoordinate>(
    NODE_COORDINATES.map((n) => [n.id, n]),
  );

  // Build unique undirected edges from connectedSectors
  const edges: Array<{ from: SectorId; to: SectorId }> = [];
  const edgeKeys = new Set<string>();
  for (const sector of SECTORS) {
    for (const target of sector.connectedSectors) {
      const key = [sector.id, target].sort().join('::');
      if (!edgeKeys.has(key)) {
        edgeKeys.add(key);
        edges.push({ from: sector.id, to: target });
      }
    }
  }

  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 max-w-2xl">
          <VStack gap={3}>
            <Text type="label" color="secondary">
              05 · Business Ecosystem
            </Text>
            <Heading level={2} id="ecosystem-heading" textWrap="balance" className="font-editorial text-3xl sm:text-4xl">
              Cross-Sector Industry Linkages
            </Heading>
            <Text type="body" color="secondary" as="p" className="leading-relaxed">
              Select any vertical in the network below to inspect how OSM Group operating entities
              reinforce one another across raw materials, energy, engineering, logistics, and
              regional services.
            </Text>
          </VStack>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background-muted)] p-4 sm:p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap gap-2">
              {SECTORS.map((sector) => {
                const isSelected = sector.id === selectedSectorId;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    onClick={() => setSelectedSectorId(sector.id)}
                    aria-pressed={isSelected}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-border-blue)] ${
                      isSelected
                        ? 'border-[#0f172a] bg-[#0f172a] text-white'
                        : 'border-[var(--color-border)] bg-white text-[var(--color-text-secondary)] hover:border-[var(--color-border-emphasized)] hover:text-[var(--color-text-primary)]'
                    }`}
                  >
                    {sector.code}. {sector.shortName}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-background-surface)]">
              <svg
                viewBox="0 0 920 475"
                role="img"
                aria-label={`OSM Group industry network highlighting ${activeSector.name}`}
                className="h-auto w-full"
              >
                {edges.map(({ from, to }) => {
                  const p1 = coordMap.get(from);
                  const p2 = coordMap.get(to);
                  if (!p1 || !p2) return null;
                  const isHighlighted =
                    from === activeSector.id || to === activeSector.id;
                  return (
                    <line
                      key={`${from}-${to}`}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={isHighlighted ? '#0074e2' : '#cbd5e1'}
                      strokeWidth={isHighlighted ? 2.5 : 1.25}
                      strokeDasharray={isHighlighted ? undefined : '4 4'}
                      opacity={isHighlighted ? 0.95 : 0.65}
                    />
                  );
                })}

                {NODE_COORDINATES.map((coord) => {
                  const sector = SECTORS.find((s) => s.id === coord.id);
                  if (!sector) return null;
                  const count = COMPANIES.filter((c) => c.sectorId === sector.id).length;
                  const isSelected = sector.id === activeSector.id;
                  const isNeighbor = connectedSet.has(sector.id) && !isSelected;

                  return (
                    <g
                      key={sector.id}
                      transform={`translate(${coord.x}, ${coord.y})`}
                      onClick={() => setSelectedSectorId(sector.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={-112}
                        y={-32}
                        width={224}
                        height={64}
                        rx={10}
                        fill={
                          isSelected
                            ? '#0f172a'
                            : isNeighbor
                              ? '#eff6ff'
                              : '#ffffff'
                        }
                        stroke={
                          isSelected
                            ? '#0f172a'
                            : isNeighbor
                              ? '#0074e2'
                              : '#cbd5e1'
                        }
                        strokeWidth={isSelected || isNeighbor ? 2 : 1}
                      />
                      <text
                        x={0}
                        y={-5}
                        textAnchor="middle"
                        fill={isSelected ? '#ffffff' : '#0f172a'}
                        fontSize="13"
                        fontWeight="600"
                        fontFamily="Figtree, sans-serif"
                      >
                        {sector.shortName}
                      </text>
                      <text
                        x={0}
                        y={16}
                        textAnchor="middle"
                        fill={isSelected ? '#cbd5e1' : '#475569'}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {count} Entities · Sector {sector.code}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background-surface)] p-6 lg:col-span-5">
            <VStack gap={4}>
              <HStack gap={2} vAlign="center" className="text-xs text-[var(--color-text-secondary)]">
                <span className="font-tabular-mono">Sector {activeSector.code}</span>
                <span aria-hidden="true">·</span>
                <span className="font-tabular-mono">{activeCompanies.length} Member Entities</span>
              </HStack>

              <Heading level={3} textWrap="balance">
                {activeSector.name}
              </Heading>

              <Text type="supporting" as="p" className="leading-relaxed">
                {activeSector.summary}
              </Text>

              <VStack gap={1}>
                <Text type="label" color="secondary">
                  Connected Group Verticals
                </Text>
                <Text type="supporting">
                  {activeSector.connectedSectors
                    .map((id) => SECTORS.find((s) => s.id === id)?.shortName)
                    .filter(Boolean)
                    .join(' · ')}
                </Text>
              </VStack>

              <Divider />

              <VStack gap={2}>
                <Text type="label" color="secondary">
                  Entities in This Node ({activeCompanies.length})
                </Text>
                <div className="max-h-64 divide-y divide-[var(--color-border)] overflow-y-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-background-muted)]/30 px-3">
                  {activeCompanies.map((entity) => (
                    <button
                      key={entity.id}
                      type="button"
                      onClick={() => onInspectCompany(entity)}
                      className="flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:bg-[var(--color-background-muted)] focus-visible:outline-2 focus-visible:outline-[var(--color-border-blue)]"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-[var(--color-text-primary)]">
                          <span className="font-tabular-mono mr-2 text-[var(--color-text-secondary)]">
                            {formatSerialNumber(entity.serialNo)}
                          </span>
                          {entity.name}
                        </p>
                        <p className="truncate text-xs text-[var(--color-text-secondary)]">
                          {entity.location}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-[var(--color-text-accent)]">
                        Inspect
                      </span>
                    </button>
                  ))}
                </div>
              </VStack>

              <Button
                label={`Filter Directory to ${activeSector.shortName}`}
                variant="secondary"
                size="sm"
                onClick={() => onFilterBySector(activeSector.id)}
              />
            </VStack>
          </div>
        </div>
      </div>
    </section>
  );
}
