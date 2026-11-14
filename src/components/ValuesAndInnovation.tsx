import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Divider } from '@astryxdesign/core/Divider';
import { COMPANIES, type CompanyEntity } from '../data/companies';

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
    title: 'Natural Sciences & Medical Diagnostics R&D',
    entitySerial: 17,
    cin: 'U73100PN2022PTC212439',
    description:
      'OSM Medical Research and Diagnostics Private Limited is incorporated under ROC Pune specifically for research and experimental development on natural sciences, engineering, and clinical diagnostics.',
    provenance: 'Verified MCA Object Classification (NIC 73100)',
  },
  {
    code: '02',
    title: 'Multispeciality Clinical Research Infrastructure',
    entitySerial: 47,
    cin: 'U85110PN2022PTC214981',
    description:
      'OSM Multispeciality Hospital and Research Center Private Limited combines hospital services with structured clinical research initiatives under Maharashtra corporate filings.',
    provenance: 'Verified MCA Object Classification (NIC 85110)',
  },
  {
    code: '03',
    title: 'Solar & Renewable Power Generation',
    entitySerial: 3,
    cin: 'U40106PN2022PTC214551',
    description:
      'OSM-Suma Green Energy Private Limited focuses on solar electricity generation, collection, and power distribution aligned with India’s clean energy transition.',
    provenance: 'Verified MCA Object Classification (NIC 40106)',
  },
  {
    code: '04',
    title: 'Semiconductors, Techno-Circuits & 4D Design',
    entitySerial: 27,
    cin: 'U31909PN2022PTC216174',
    description:
      'OSM-Suma Semictron Industries, OSM-Suma Techno-Circuits, and OSM 4D Designing Solution target electronic machinery, power-circuit systems, and 4D industrial design engineering.',
    provenance: 'Verified MCA Filings (ROC Pune)',
  },
  {
    code: '05',
    title: 'Modern Integrated Dairy & Livestock Systems',
    entitySerial: 53,
    cin: 'U46101PN2023PTC218598',
    description:
      'OSM Integrated Dairy Farms Private Limited operates modern barn concepts, scientific breeding, and integrated dairy processing in Kopargaon, Ahilyanagar.',
    provenance: 'Verified MCA + Official Portal (osmdairyfarms.com)',
  },
  {
    code: '06',
    title: 'Sustainable Eco-Textile Park Development',
    entitySerial: 36,
    cin: 'U68100MH2023PTC414085',
    description:
      'OSM Eco Texpark Private Limited (Thane, ROC Mumbai) is chartered for organized textile park real estate and shared industrial infrastructure.',
    provenance: 'Verified MCA Filing (ROC Mumbai)',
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
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-12 max-w-2xl">
            <VStack gap={3}>
              <Text type="label" color="secondary">
                06 · Governance &amp; Principles
              </Text>
              <Heading level={2} id="values-heading" textWrap="balance" className="font-editorial text-3xl sm:text-4xl">
                Vision, Mission &amp; Institutional Values
              </Heading>
              <Text type="body" color="secondary" as="p" className="leading-relaxed">
                Grounded principles guiding multi-sector enterprise governance across metropolitan
                engineering centers and regional agricultural districts.
              </Text>
            </VStack>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div className="border-t border-[var(--color-border-emphasized)] pt-6">
              <VStack gap={3}>
                <Text type="label" color="secondary">
                  Vision
                </Text>
                <Heading level={3} textWrap="balance">
                  Regional Depth With National Industrial Reach
                </Heading>
                <Text type="body" color="secondary" as="p" className="leading-relaxed">
                  To build resilient, asset-backed operating enterprises that connect Maharashtra’s
                  agricultural heartlands and manufacturing belts with India’s technology,
                  infrastructure, and healthcare corridors.
                </Text>
              </VStack>
            </div>

            <div className="border-t border-[var(--color-border-emphasized)] pt-6">
              <VStack gap={3}>
                <Text type="label" color="secondary">
                  Mission
                </Text>
                <Heading level={3} textWrap="balance">
                  Focused Operating Entities Under Shared Discipline
                </Heading>
                <Text type="body" color="secondary" as="p" className="leading-relaxed">
                  To operate dedicated sector-specific companies—across dairy, civil buildcon, clean
                  energy, electronics, diagnostics, and logistics—allowing specialized execution
                  within clear corporate governance frameworks.
                </Text>
              </VStack>
            </div>

            <div className="border-t border-[var(--color-border-emphasized)] pt-6">
              <VStack gap={3}>
                <Text type="label" color="secondary">
                  Core Values
                </Text>
                <Heading level={3} textWrap="balance">
                  Accountability, Sustainability &amp; Transparency
                </Heading>
                <Text type="body" color="secondary" as="p" className="leading-relaxed">
                  Adherence to statutory MCA registration standards, responsible resource stewardship
                  in green energy and eco-textile initiatives, and long-term partnership reliability
                  with local producers and institutional stakeholders.
                </Text>
              </VStack>
            </div>
          </div>
        </div>
      </section>

      <section
        id="innovation"
        aria-labelledby="innovation-heading"
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-default)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <VStack gap={3} className="max-w-2xl">
              <Text type="label" color="secondary">
                07 · Research, Innovation &amp; Future Initiatives
              </Text>
              <Heading level={2} id="innovation-heading" textWrap="balance" className="font-editorial text-3xl sm:text-4xl">
                Verified R&amp;D and Modernization Mandates
              </Heading>
              <Text type="body" color="secondary" as="p" className="leading-relaxed">
                Highlighting group companies whose registered statutory objects or published
                operations explicitly focus on research, diagnostics, renewable energy, electronics,
                and modern industrial infrastructure.
              </Text>
            </VStack>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_INITIATIVES.map((item) => {
              const entity = getCompanyBySerial(item.entitySerial);
              return (
                <article
                  key={item.code}
                  className="flex flex-col justify-between border-t border-[var(--color-border)] pt-6"
                >
                  <VStack gap={3}>
                    <HStack gap={2} vAlign="center" className="text-xs text-[var(--color-text-secondary)]">
                      <span className="font-tabular-mono">{item.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-tabular-mono">{item.cin}</span>
                    </HStack>

                    <Heading level={3} textWrap="balance">
                      {item.title}
                    </Heading>

                    <Text type="supporting" as="p" className="leading-relaxed">
                      {item.description}
                    </Text>
                  </VStack>

                  <div className="mt-5">
                    <Divider className="mb-3" />
                    <div className="flex items-center justify-between gap-3">
                      <Text type="supporting" className="text-xs">
                        {item.provenance}
                      </Text>
                      <button
                        type="button"
                        onClick={() => onInspectCompany(entity)}
                        className="shrink-0 text-xs font-medium text-[var(--color-text-accent)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--color-border-blue)]"
                      >
                        Entity #{item.entitySerial}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
