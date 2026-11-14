import { useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { HStack } from '@astryxdesign/core/HStack';
import { VStack } from '@astryxdesign/core/VStack';
import { Divider } from '@astryxdesign/core/Divider';
import { motion, useReducedMotion } from 'motion/react';
import { Building2 } from 'lucide-react';
import type { GroupStats } from '../utils/directory';
import heroCampusImg from '../assets/images/hero_osm_group_1794660732081.jpg';

interface HeroSectionProps {
  stats: GroupStats;
  onExploreDirectory: () => void;
  onExploreIndustries: () => void;
}

export function HeroSection({
  stats,
  onExploreDirectory,
  onExploreIndustries,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = shouldReduceMotion
    ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]"
    >
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            {...fadeUp}
            className="flex flex-col justify-between gap-8 lg:col-span-6 lg:py-4"
          >
            <VStack gap={5}>
              <Text type="label" color="secondary">
                Corporate Group Profile · Maharashtra, Karnataka, Telangana &amp; Gujarat
              </Text>

              <h1
                id="hero-heading"
                className="font-editorial text-[clamp(2.25rem,4vw,3.65rem)] leading-[1.08] font-medium tracking-tight text-[var(--color-text-primary)] [text-wrap:balance]"
              >
                Diversified enterprise built across seven foundational Indian industries.
              </h1>

              <Text type="large" color="secondary" as="p" className="max-w-xl leading-relaxed">
                The OSM Group brings together {stats.totalCompanies} registered companies and
                operating ventures spanning civil infrastructure, integrated dairy and agro
                processing, electronics, healthcare, clean energy, textiles, and logistics.
              </Text>
            </VStack>

            <VStack gap={4}>
              <HStack gap={3} wrap="wrap" vAlign="center">
                <Button
                  label="Explore 54-Company Directory"
                  variant="primary"
                  size="lg"
                  onClick={onExploreDirectory}
                />
                <Button
                  label="View Industry Portfolio"
                  variant="secondary"
                  size="lg"
                  onClick={onExploreIndustries}
                />
              </HStack>

              <Text type="supporting" as="p">
                Registry curated from the authoritative OSM Group company list and verified public
                Ministry of Corporate Affairs (MCA) filings.
              </Text>
            </VStack>
          </motion.div>

          <motion.div
            {...(shouldReduceMotion
              ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
              : {
                  initial: { opacity: 0, scale: 0.985 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
                })}
            className="lg:col-span-6"
          >
            <figure className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-background-muted)] sm:min-h-[380px] lg:min-h-[460px]">
              {!imageError ? (
                <img
                  src={heroCampusImg}
                  alt="Modern architectural corporate headquarters campus representing the OSM Group"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                  <Building2 className="h-10 w-10 text-slate-500" aria-hidden="true" />
                  <Heading level={3}>OSM Group Corporate Campus</Heading>
                </div>
              )}
              <figcaption className="sr-only">
                Architectural corporate headquarters representation for the OSM Group.
              </figcaption>
            </figure>
          </motion.div>
        </div>

        <Divider xstyle={undefined} className="my-10" />

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:gap-10">
          <div>
            <Text type="supporting" as="p">
              Listed Group Entities
            </Text>
            <p className="font-tabular-mono mt-1 text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
              {stats.totalCompanies}
            </p>
            <Text type="supporting" as="p" className="mt-1">
              Authoritative OSM Group roster
            </Text>
          </div>
          <div>
            <Text type="supporting" as="p">
              Industry Verticals
            </Text>
            <p className="font-tabular-mono mt-1 text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
              {stats.sectorCount}
            </p>
            <Text type="supporting" as="p" className="mt-1">
              Cross-sector operating divisions
            </Text>
          </div>
          <div>
            <Text type="supporting" as="p">
              MCA-Indexed Entities
            </Text>
            <p className="font-tabular-mono mt-1 text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
              {stats.mcaVerifiedCount}
            </p>
            <Text type="supporting" as="p" className="mt-1">
              Public corporate registry records
            </Text>
          </div>
          <div>
            <Text type="supporting" as="p">
              Incorporation Span
            </Text>
            <p className="font-tabular-mono mt-1 text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
              {stats.earliestYear}–{stats.latestYear}
            </p>
            <Text type="supporting" as="p" className="mt-1">
              Across {stats.statesCount} Indian states
            </Text>
          </div>
        </div>
      </div>
    </section>
  );
}
