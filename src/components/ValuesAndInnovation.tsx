import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { COMPANIES, type CompanyEntity } from '../data/companies';
import { AnimatedRule, RevealOnScroll } from './ScrollMotion';

interface ValuesAndInnovationProps {
  onInspectCompany: (company: CompanyEntity) => void;
}

interface InitiativeItem {
  code: string;
  title: string;
  entitySerial: number;
  cin: string;
  description: string;
  provenance: string;
}

const VERIFIED_INITIATIVES: InitiativeItem[] = [
  {
    code: '01',
    title: 'Medical Diagnostics R&D',
    entitySerial: 17,
    cin: 'U73100PN2022PTC212439',
    description: 'Natural sciences and clinical diagnostic research under ROC Pune.',
    provenance: 'MCA NIC 73100',
  },
  {
    code: '02',
    title: 'Hospital Research Center',
    entitySerial: 47,
    cin: 'U85110PN2022PTC214981',
    description: 'Multispeciality hospital services paired with clinical research.',
    provenance: 'MCA NIC 85110',
  },
  {
    code: '03',
    title: 'Solar & Green Energy',
    entitySerial: 3,
    cin: 'U40106PN2022PTC214551',
    description: 'Renewable solar power generation and distribution.',
    provenance: 'MCA NIC 40106',
  },
  {
    code: '04',
    title: 'Semiconductors & 4D Design',
    entitySerial: 27,
    cin: 'U31909PN2022PTC216174',
    description: 'Power-circuit systems, electronics, and 4D industrial modeling.',
    provenance: 'ROC Pune',
  },
  {
    code: '05',
    title: 'Integrated Dairy Systems',
    entitySerial: 53,
    cin: 'U46101PN2023PTC218598',
    description: 'Modern barn operations and processing in Kopargaon.',
    provenance: 'osmdairyfarms.com',
  },
  {
    code: '06',
    title: 'Eco-Textile Park',
    entitySerial: 36,
    cin: 'U68100MH2023PTC414085',
    description: 'Organized textile park infrastructure in Thane.',
    provenance: 'ROC Mumbai',
  },
];

export function ValuesAndInnovation({ onInspectCompany }: ValuesAndInnovationProps) {
  const getCompanyBySerial = (serial: number) =>
    COMPANIES.find((c) => c.serialNo === serial) ?? COMPANIES[0];

  return (
    <>
      <section
        id="values"
        aria-labelledby="values-heading"
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-muted)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <RevealOnScroll variant="clip" className="mb-10 max-w-xl">
            <VStack gap={3}>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
                09 · Principles
              </p>
              <Heading
                level={2}
                id="values-heading"
                textWrap="balance"
                className="font-editorial text-3xl leading-[1.05] sm:text-5xl"
              >
                Vision, Mission &amp; <span className="font-editorial-italic font-normal">Values</span>
              </Heading>
            </VStack>
          </RevealOnScroll>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {[
              {
                label: 'Vision',
                title: 'Regional Depth, National Reach',
                body: 'Connect Maharashtra’s industrial and agricultural base with India’s hospital, technology, and training corridors.',
              },
              {
                label: 'Mission',
                title: 'Focused Operating Discipline',
                body: 'Run dedicated sector companies across dairy, buildcon, hospitals, energy, and electronics under clear governance.',
              },
              {
                label: 'Values',
                title: 'Accountability & Stewardship',
                body: 'Commit to statutory MCA transparency, sustainable infrastructure, and dependable long-term partnerships.',
              },
            ].map((item, idx) => (
              <RevealOnScroll key={item.label} delay={idx * 0.08}>
                <AnimatedRule className="mb-6" />
                <VStack gap={3}>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--color-text-secondary)] uppercase">
                    {item.label}
                  </p>
                  <h3 className="font-editorial text-2xl leading-[1.12] font-medium text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.body}
                  </p>
                </VStack>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section
        id="innovation"
        aria-labelledby="innovation-heading"
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <RevealOnScroll variant="clip" className="mb-10 max-w-xl">
            <VStack gap={3}>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
                10 · R&amp;D &amp; Modernization
              </p>
              <Heading
                level={2}
                id="innovation-heading"
                textWrap="balance"
                className="font-editorial text-3xl leading-[1.05] sm:text-5xl"
              >
                Verified <span className="font-editorial-italic font-normal">Initiatives</span>
              </Heading>
            </VStack>
          </RevealOnScroll>

          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_INITIATIVES.map((item, idx) => {
              const entity = getCompanyBySerial(item.entitySerial);
              return (
                <RevealOnScroll key={item.code} delay={(idx % 3) * 0.06} className="h-full">
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <AnimatedRule className="mb-5" />
                      <VStack gap={2}>
                        <HStack
                          gap={2}
                          vAlign="center"
                          className="text-[11px] tracking-[0.1em] text-[var(--color-text-secondary)]"
                        >
                          <span className="font-tabular-mono">{item.code}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-tabular-mono">{item.cin}</span>
                        </HStack>

                        <h3 className="font-editorial text-2xl leading-[1.12] font-medium text-[var(--color-text-primary)]">
                          {item.title}
                        </h3>

                        <Text type="supporting" as="p" className="text-sm leading-relaxed">
                          {item.description}
                        </Text>
                      </VStack>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3">
                      <span className="text-xs text-[var(--color-text-secondary)]">
                        {item.provenance}
                      </span>
                      <button
                        type="button"
                        onClick={() => onInspectCompany(entity)}
                        className="shrink-0 text-xs font-semibold text-[var(--color-text-accent)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--color-border-blue)]"
                      >
                        Entity #{item.entitySerial}
                      </button>
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
