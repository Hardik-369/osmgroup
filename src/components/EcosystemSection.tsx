import { useEffect, useRef, useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { TabList, Tab } from '@astryxdesign/core/TabList';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Divider } from '@astryxdesign/core/Divider';
import { gsap, GSAP_EDITORIAL_EASE } from '../lib/gsap';
import {
  COMPANIES,
  SECTORS,
  type CompanyEntity,
  type SectorId,
} from '../data/companies';
import { formatSerialNumber } from '../utils/directory';
import { RevealOnScroll } from './ScrollMotion';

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
  { id: 'infrastructure', x: 165, y: 80 },
  { id: 'energy-chemicals', x: 460, y: 68 },
  { id: 'technology', x: 755, y: 80 },
  { id: 'agro-dairy', x: 150, y: 245 },
  { id: 'logistics-services', x: 460, y: 230 },
  { id: 'textiles-manufacturing', x: 770, y: 245 },
  { id: 'hospitals', x: 245, y: 405 },
  { id: 'healthcare', x: 480, y: 425 },
  { id: 'education', x: 715, y: 405 },
];

export function EcosystemSection({
  onInspectCompany,
  onFilterBySector,
}: EcosystemSectionProps) {
  const [selectedSectorId, setSelectedSectorId] = useState<SectorId>('hospitals');
  const svgRef = useRef<SVGSVGElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const activeSector = SECTORS.find((s) => s.id === selectedSectorId) ?? SECTORS[0];
  const isFocusOnly = Boolean(activeSector.isStrategicFocus);
  const activeCompanies = isFocusOnly
    ? (activeSector.relatedSerials ?? [])
        .map((serial) => COMPANIES.find((c) => c.serialNo === serial))
        .filter((c): c is CompanyEntity => Boolean(c))
    : COMPANIES.filter((c) => c.sectorId === activeSector.id);

  const connectedSet = new Set<SectorId>([
    activeSector.id,
    ...activeSector.connectedSectors,
  ]);

  const coordMap = new Map<SectorId, NodeCoordinate>(
    NODE_COORDINATES.map((n) => [n.id, n]),
  );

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

  // GSAP scroll-triggered network entrance (line reveal + node stagger)
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('[data-eco-edge="true"]', {
          opacity: 0,
          duration: 0.7,
          stagger: 0.03,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: svg,
            start: 'top 85%',
            once: true,
          },
        });
        gsap.from('[data-eco-node="true"]', {
          opacity: 0,
          scale: 0.88,
          transformOrigin: 'center center',
          duration: 0.65,
          stagger: 0.055,
          ease: GSAP_EDITORIAL_EASE,
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: svg,
            start: 'top 85%',
            once: true,
          },
        });
      }, svg);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // GSAP transition when selecting a different node
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        panel,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.36, ease: GSAP_EDITORIAL_EASE, clearProps: 'transform' },
      );
    });
    return () => mm.revert();
  }, [selectedSectorId]);

  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <RevealOnScroll variant="clip" className="mb-8 max-w-xl">
          <VStack gap={3}>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
              08 · Business Ecosystem
            </p>
            <Heading
              level={2}
              id="ecosystem-heading"
              textWrap="balance"
              className="font-editorial text-3xl leading-[1.05] sm:text-5xl"
            >
              Connected <span className="font-editorial-italic font-normal">Network</span>
            </Heading>
          </VStack>
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <RevealOnScroll variant="left" className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background-muted)] p-4 sm:p-6 lg:col-span-7">
            <div className="mb-4">
              <TabList
                role="tablist"
                value={selectedSectorId}
                onChange={(val) => setSelectedSectorId(val as SectorId)}
                size="sm"
                hasDivider
                aria-label="Select ecosystem sector node"
              >
                {SECTORS.map((sector) => (
                  <Tab
                    key={sector.id}
                    value={sector.id}
                    label={`${sector.code}. ${sector.shortName}`}
                  />
                ))}
              </TabList>
            </div>

            <div className="relative w-full overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-background-surface)]">
              <svg
                ref={svgRef}
                viewBox="0 0 920 495"
                role="img"
                aria-label={`OSM Group 9-vertical industry network highlighting ${activeSector.name}`}
                className="h-auto w-full"
              >
                {edges.map(({ from, to }) => {
                  const p1 = coordMap.get(from);
                  const p2 = coordMap.get(to);
                  if (!p1 || !p2) return null;
                  const isHighlighted = from === activeSector.id || to === activeSector.id;
                  return (
                    <line
                      key={`${from}-${to}`}
                      data-eco-edge="true"
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={isHighlighted ? '#0074e2' : '#cbd5e1'}
                      strokeWidth={isHighlighted ? 2.5 : 1.25}
                      strokeDasharray={isHighlighted ? undefined : '4 4'}
                      opacity={isHighlighted ? 0.95 : 0.55}
                      style={{ transition: 'stroke 240ms ease, opacity 240ms ease' }}
                    />
                  );
                })}

                {NODE_COORDINATES.map((coord) => {
                  const sector = SECTORS.find((s) => s.id === coord.id);
                  if (!sector) return null;
                  const count = COMPANIES.filter((c) => c.sectorId === sector.id).length;
                  const isSelected = sector.id === activeSector.id;
                  const isNeighbor = connectedSet.has(sector.id) && !isSelected;
                  const metaLine = sector.isStrategicFocus
                    ? `Focus · ${sector.relatedSerials?.length ?? 0}`
                    : `${count} · ${sector.code}`;

                  return (
                    <g
                      key={sector.id}
                      data-eco-node="true"
                      transform={`translate(${coord.x}, ${coord.y})`}
                      onClick={() => setSelectedSectorId(sector.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={-106}
                        y={-30}
                        width={212}
                        height={60}
                        rx={10}
                        fill={isSelected ? '#0f172a' : isNeighbor ? '#eff6ff' : '#ffffff'}
                        stroke={isSelected ? '#0f172a' : isNeighbor ? '#0074e2' : '#cbd5e1'}
                        strokeWidth={isSelected || isNeighbor ? 2 : 1}
                        strokeDasharray={sector.isStrategicFocus && !isSelected ? '5 3' : undefined}
                      />
                      <text
                        x={0}
                        y={-4}
                        textAnchor="middle"
                        fill={isSelected ? '#ffffff' : '#0f172a'}
                        fontSize="12.5"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {sector.shortName}
                      </text>
                      <text
                        x={0}
                        y={15}
                        textAnchor="middle"
                        fill={isSelected ? '#cbd5e1' : '#475569'}
                        fontSize="10.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {metaLine}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </RevealOnScroll>

          <RevealOnScroll
            variant="right"
            delay={0.08}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background-surface)] p-6 lg:col-span-5"
          >
            <div ref={panelRef}>
              <VStack gap={4}>
                <HStack
                  gap={2}
                  vAlign="center"
                  className="text-[11px] font-medium tracking-[0.12em] text-[var(--color-text-secondary)] uppercase"
                >
                  <span className="font-tabular-mono">Sector {activeSector.code}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-tabular-mono">
                    {isFocusOnly ? `${activeCompanies.length} Linked` : `${activeCompanies.length} Entities`}
                  </span>
                </HStack>

                <h3 className="font-editorial text-3xl leading-[1.1] font-medium text-[var(--color-text-primary)]">
                  {activeSector.shortName}
                </h3>

                <Divider />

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
                        View
                      </span>
                    </button>
                  ))}
                </div>

                <Button
                  label={`Filter ${activeSector.shortName}`}
                  variant="secondary"
                  size="sm"
                  onClick={() => onFilterBySector(activeSector.id)}
                />
              </VStack>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
