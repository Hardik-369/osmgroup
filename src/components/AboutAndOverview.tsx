import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList';
import type { GroupStats } from '../utils/directory';
import { AnimatedRule, GsapCounter, RevealOnScroll } from './ScrollMotion';

interface AboutAndOverviewProps {
  stats: GroupStats;
  regionalCounts: Array<{ label: string; count: number; detail: string }>;
}

export function AboutAndOverview({ stats, regionalCounts }: AboutAndOverviewProps) {
  return (
    <>
      <section
        id="about"
        aria-labelledby="about-heading"
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]/76"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <RevealOnScroll variant="clip" className="lg:col-span-7">
              <VStack gap={5}>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
                  01 · Group Profile
                </p>

                <Heading
                  level={2}
                  id="about-heading"
                  textWrap="balance"
                  className="font-editorial text-3xl leading-[1.06] sm:text-5xl"
                >
                  Industrial precision rooted in Maharashtra’s{' '}
                  <span className="font-editorial-italic font-normal">growth</span> corridors.
                </Heading>

                <p className="max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)]">
                  Founded across 1997–2023 filings, 54 specialized ventures link metro engineering
                  and hospital campuses with agro-dairy, textile, and logistics hubs nationwide.
                </p>
              </VStack>
            </RevealOnScroll>

            <RevealOnScroll variant="right" delay={0.12} className="lg:col-span-5">
              <aside aria-label="Institutional provenance and disclosure notes">
                <div className="border-t border-[var(--color-border)] pt-6 lg:border-t-0 lg:border-l lg:border-[var(--color-border)] lg:pl-8">
                  <VStack gap={4}>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
                      Provenance Ledger
                    </p>
                    <MetadataList columns="single">
                      <MetadataListItem label="Verified MCA Records">
                        <Text type="body" weight="semibold" hasTabularNumbers>
                          {stats.mcaVerifiedCount} entities
                        </Text>
                      </MetadataListItem>
                      <MetadataListItem label="Official Web Portal">
                        <Text type="body" weight="semibold" hasTabularNumbers>
                          {stats.webVerifiedCount} flagship
                        </Text>
                      </MetadataListItem>
                      <MetadataListItem label="Group Trade Roster">
                        <Text type="body" weight="semibold" hasTabularNumbers>
                          {stats.pdfOnlyCount} entities
                        </Text>
                      </MetadataListItem>
                    </MetadataList>
                    <AnimatedRule />
                    <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      Banking details, ledger figures, and personal director data are omitted from
                      this public directory.
                    </p>
                  </VStack>
                </div>
              </aside>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section
        id="overview"
        aria-labelledby="overview-heading"
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-muted)]/72"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <RevealOnScroll variant="clip" className="lg:col-span-5">
              <VStack gap={3}>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
                  02 · Geographic Footprint
                </p>
                <Heading
                  level={2}
                  id="overview-heading"
                  textWrap="balance"
                  className="font-editorial text-3xl leading-[1.06] sm:text-4xl"
                >
                  Verified Scale Across India
                </Heading>
              </VStack>
            </RevealOnScroll>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-7">
              {[
                { label: 'Entities', val: stats.totalCompanies },
                { label: 'Verticals', val: stats.sectorCount },
                { label: 'MCA-Indexed', val: stats.mcaVerifiedCount },
                { label: 'States', val: stats.statesCount },
              ].map((stat, idx) => (
                <RevealOnScroll
                  key={stat.label}
                  delay={idx * 0.06}
                  className="border-t border-[var(--color-border-emphasized)] pt-4"
                >
                  <p className="font-editorial text-4xl font-semibold leading-none text-[var(--color-text-primary)] sm:text-5xl">
                    <GsapCounter target={stat.val} />
                  </p>
                  <Text type="supporting" as="p" className="mt-2 text-xs tracking-[0.06em] uppercase">
                    {stat.label}
                  </Text>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <AnimatedRule className="my-10" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {regionalCounts.map((hub, idx) => (
              <RevealOnScroll
                key={hub.label}
                delay={idx * 0.06}
                className="border-t border-[var(--color-border)] pt-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-xl font-medium text-[var(--color-text-primary)]">
                    {hub.label}
                  </h3>
                  <span className="font-tabular-mono text-sm font-semibold text-[var(--color-text-primary)]">
                    {hub.count}
                  </span>
                </div>
                <Text type="supporting" as="p" className="mt-1.5 text-xs leading-relaxed">
                  {hub.detail}
                </Text>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
