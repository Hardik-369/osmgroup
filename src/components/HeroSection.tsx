import { useEffect, useRef, useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { HStack } from '@astryxdesign/core/HStack';
import { VStack } from '@astryxdesign/core/VStack';
import { Building2 } from 'lucide-react';
import { gsap, GSAP_EDITORIAL_EASE } from '../lib/gsap';
import type { GroupStats } from '../utils/directory';
import { AnimatedRule, GsapCounter } from './ScrollMotion';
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
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Choreographed entrance timeline
        const tl = gsap.timeline({ defaults: { ease: GSAP_EDITORIAL_EASE } });
        tl.from('[data-hero-item="true"]', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        }).from(
          '[data-hero-media-frame="true"]',
          {
            clipPath: 'inset(8% 0% 8% 0% round 12px)',
            scale: 1.05,
            opacity: 0,
            duration: 1.05,
            clearProps: 'clipPath,transform,opacity',
          },
          '-=0.72',
        );

        // Scroll-linked parallax & subtle zoom on campus image
        if (imageRef.current) {
          gsap.fromTo(
            imageRef.current,
            { scale: 1, y: 0 },
            {
              scale: 1.14,
              y: 54,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.65,
              },
            },
          );
        }

        // Subtle counter-drift on editorial text block
        if (copyRef.current) {
          gsap.fromTo(
            copyRef.current,
            { y: 0 },
            {
              y: -30,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.65,
              },
            },
          );
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]"
    >
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div
            ref={copyRef}
            className="flex flex-col justify-between gap-8 lg:col-span-6 lg:py-4 will-change-transform"
          >
            <VStack gap={5}>
              <p
                data-hero-item="true"
                className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase"
              >
                Corporate Group · MH · KA · TS · GJ
              </p>

              <h1
                id="hero-heading"
                data-hero-item="true"
                className="font-editorial text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.98] font-medium text-[var(--color-text-primary)] [text-wrap:balance]"
              >
                Built across nine{' '}
                <span className="font-editorial-italic font-normal">enduring</span> Indian
                verticals.
              </h1>

              <p
                data-hero-item="true"
                className="max-w-lg text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-[17px]"
              >
                {stats.totalCompanies} verified entities uniting infrastructure, agro-dairy,
                hospitals, diagnostics, education initiatives, technology, clean energy, textiles,
                and logistics.
              </p>
            </VStack>

            <VStack gap={4}>
              <div data-hero-item="true">
                <HStack gap={3} wrap="wrap" vAlign="center">
                  <Button
                    label="Explore Directory"
                    variant="primary"
                    size="lg"
                    onClick={onExploreDirectory}
                  />
                  <Button
                    label="View Verticals"
                    variant="secondary"
                    size="lg"
                    onClick={onExploreIndustries}
                  />
                </HStack>
              </div>

              <p
                data-hero-item="true"
                className="text-xs tracking-[0.02em] text-[var(--color-text-secondary)]"
              >
                Curated from the authoritative OSM Group roster and public MCA filings.
              </p>
            </VStack>
          </div>

          <div className="lg:col-span-6">
            <figure
              data-hero-media-frame="true"
              className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-background-muted)] sm:min-h-[380px] lg:min-h-[470px]"
            >
              {!imageError ? (
                <img
                  ref={imageRef}
                  src={heroCampusImg}
                  alt="Modern architectural corporate headquarters campus representing the OSM Group"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  data-hero-parallax="true"
                  className="h-full w-full origin-center object-cover object-center will-change-transform"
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
          </div>
        </div>

        <AnimatedRule className="my-10" />

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:gap-10">
          <div data-hero-item="true">
            <Text type="supporting" as="p" className="text-xs tracking-[0.08em] uppercase">
              Entities
            </Text>
            <p className="font-editorial mt-1 text-4xl font-semibold leading-none text-[var(--color-text-primary)] sm:text-5xl">
              <GsapCounter target={stats.totalCompanies} />
            </p>
            <Text type="supporting" as="p" className="mt-2 text-xs">
              Authoritative roster
            </Text>
          </div>
          <div data-hero-item="true">
            <Text type="supporting" as="p" className="text-xs tracking-[0.08em] uppercase">
              Verticals
            </Text>
            <p className="font-editorial mt-1 text-4xl font-semibold leading-none text-[var(--color-text-primary)] sm:text-5xl">
              <GsapCounter target={stats.sectorCount} />
            </p>
            <Text type="supporting" as="p" className="mt-2 text-xs">
              Incl. Hospitals &amp; Education
            </Text>
          </div>
          <div data-hero-item="true">
            <Text type="supporting" as="p" className="text-xs tracking-[0.08em] uppercase">
              MCA-Indexed
            </Text>
            <p className="font-editorial mt-1 text-4xl font-semibold leading-none text-[var(--color-text-primary)] sm:text-5xl">
              <GsapCounter target={stats.mcaVerifiedCount} />
            </p>
            <Text type="supporting" as="p" className="mt-2 text-xs">
              Public filings verified
            </Text>
          </div>
          <div data-hero-item="true">
            <Text type="supporting" as="p" className="text-xs tracking-[0.08em] uppercase">
              Span
            </Text>
            <p className="font-editorial mt-1 text-4xl font-semibold leading-none text-[var(--color-text-primary)] sm:text-5xl font-tabular-mono">
              {stats.earliestYear}–{String(stats.latestYear).slice(-2)}
            </p>
            <Text type="supporting" as="p" className="mt-2 text-xs">
              {stats.statesCount} Indian states
            </Text>
          </div>
        </div>
      </div>
    </section>
  );
}
