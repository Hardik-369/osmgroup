import { useEffect, useRef, useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Divider } from '@astryxdesign/core/Divider';
import { VStack } from '@astryxdesign/core/VStack';
import { useInView, useReducedMotion } from 'motion/react';
import type { GroupStats } from '../utils/directory';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
}

function AnimatedCounter({ target, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(target);
      return;
    }
    if (!isInView) return;

    const duration = 700;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, shouldReduceMotion, target]);

  return (
    <span ref={ref} className="font-tabular-mono">
      {displayValue}
      {suffix}
    </span>
  );
}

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
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <VStack gap={6}>
                <Text type="label" color="secondary">
                  01 · About OSM Group
                </Text>

                <Heading level={2} id="about-heading" textWrap="balance" className="font-editorial text-3xl sm:text-4xl">
                  An interconnected network of operating enterprises rooted in Maharashtra’s industrial and agricultural corridors.
                </Heading>

                <p className="max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-editorial first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[var(--color-text-primary)]">
                  The OSM Group encompasses 54 corporate and commercial entities structured across
                  seven primary sectors: civil infrastructure, agro and dairy processing, electronics
                  and IT systems, healthcare and diagnostics, clean energy and chemicals, industrial
                  manufacturing and textiles, and supply-chain services.
                </p>

                <p className="max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)]">
                  Public Registrar of Companies (ROC) filings show foundational entities established
                  in 1997 and 2015, followed by a major wave of strategic incorporations between
                  2020 and 2023—including the OSM-SUMA and Om Shiva Malhar operating clusters.
                  Collectively, these companies bridge urban engineering hubs in Pune, Mumbai,
                  Bengaluru, and Hyderabad with agricultural and industrial centers in Solapur,
                  Latur, Kopargaon, and Nanded.
                </p>
              </VStack>
            </div>

            <aside
              aria-label="Institutional provenance and disclosure notes"
              className="lg:col-span-4"
            >
              <div className="border-t border-[var(--color-border)] pt-6 lg:border-t-0 lg:border-l lg:border-[var(--color-border)] lg:pl-8">
                <VStack gap={5}>
                  <Heading level={3}>Verification Standard</Heading>
                  <Text type="supporting" as="p" className="leading-relaxed">
                    Every entity name on this portal originates from the authoritative OSM Group
                    54-company roster. Public corporate identifiers—CINs, LLPINs, incorporation
                    dates, ROC jurisdictions, and official business classifications—are verified
                    against public Ministry of Corporate Affairs (MCA) records.
                  </Text>
                  <Divider />
                  <VStack gap={2}>
                    <Text type="label">Provenance Breakdown</Text>
                    <div className="flex items-baseline justify-between py-1">
                      <Text type="supporting">Verified MCA Records</Text>
                      <Text type="body" weight="semibold" hasTabularNumbers>
                        {stats.mcaVerifiedCount} entities
                      </Text>
                    </div>
                    <div className="flex items-baseline justify-between py-1">
                      <Text type="supporting">Verified Official Web Presence</Text>
                      <Text type="body" weight="semibold" hasTabularNumbers>
                        {stats.webVerifiedCount} flagship portal
                      </Text>
                    </div>
                    <div className="flex items-baseline justify-between py-1">
                      <Text type="supporting">Group List Trade Entities</Text>
                      <Text type="body" weight="semibold" hasTabularNumbers>
                        {stats.pdfOnlyCount} entities
                      </Text>
                    </div>
                  </VStack>
                  <Divider />
                  <Text type="supporting" as="p">
                    In accordance with corporate privacy standards, internal banking relationships,
                    financial entries, and personal director details are intentionally excluded from
                    this public directory.
                  </Text>
                </VStack>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section
        id="overview"
        aria-labelledby="overview-heading"
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-muted)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <VStack gap={3}>
                <Text type="label" color="secondary">
                  02 · Group Overview
                </Text>
                <Heading level={2} id="overview-heading" textWrap="balance" className="font-editorial text-3xl">
                  Verified Scale &amp; Geographic Footprint
                </Heading>
                <Text type="body" color="secondary" as="p" className="leading-relaxed">
                  Operational and registered presence derived exclusively from the 54-company
                  registry and verified ROC filings.
                </Text>
              </VStack>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-7">
              <div className="border-t border-[var(--color-border-emphasized)] pt-4">
                <p className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
                  <AnimatedCounter target={stats.totalCompanies} />
                </p>
                <Text type="supporting" as="p" className="mt-1">
                  Total Companies
                </Text>
              </div>
              <div className="border-t border-[var(--color-border-emphasized)] pt-4">
                <p className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
                  <AnimatedCounter target={stats.sectorCount} />
                </p>
                <Text type="supporting" as="p" className="mt-1">
                  Core Verticals
                </Text>
              </div>
              <div className="border-t border-[var(--color-border-emphasized)] pt-4">
                <p className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
                  <AnimatedCounter target={stats.mcaVerifiedCount} />
                </p>
                <Text type="supporting" as="p" className="mt-1">
                  MCA-Indexed
                </Text>
              </div>
              <div className="border-t border-[var(--color-border-emphasized)] pt-4">
                <p className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
                  <AnimatedCounter target={stats.statesCount} />
                </p>
                <Text type="supporting" as="p" className="mt-1">
                  States (MH, KA, TS, GJ)
                </Text>
              </div>
            </div>
          </div>

          <Divider className="my-10" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {regionalCounts.map((hub) => (
              <div key={hub.label} className="border-t border-[var(--color-border)] pt-4">
                <div className="flex items-baseline justify-between gap-2">
                  <Heading level={4}>{hub.label}</Heading>
                  <Text type="label" hasTabularNumbers>
                    {hub.count}
                  </Text>
                </div>
                <Text type="supporting" as="p" className="mt-1.5 leading-relaxed">
                  {hub.detail}
                </Text>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
