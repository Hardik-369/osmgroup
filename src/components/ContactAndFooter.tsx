import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { TextArea } from '@astryxdesign/core/TextArea';
import { Selector } from '@astryxdesign/core/Selector';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Link } from '@astryxdesign/core/Link';
import { COMPANIES, SECTORS, type CompanyEntity, type SectorId } from '../data/companies';
import {
  formatSerialNumber,
  validateEnquiry,
  type EnquiryPayload,
} from '../utils/directory';

interface ContactAndFooterProps {
  preselectedEntityName: string | null;
  onNavigate: (sectionId: string) => void;
  onSelectSectorAndScroll: (sectorId: SectorId) => void;
}

const GENERAL_OPTION = 'OSM Group — General Corporate Enquiry';

export function ContactAndFooter({
  preselectedEntityName,
  onNavigate,
  onSelectSectorAndScroll,
}: ContactAndFooterProps) {
  const [formState, setFormState] = useState<EnquiryPayload>({
    fullName: '',
    organization: '',
    email: '',
    targetEntity: preselectedEntityName ?? GENERAL_OPTION,
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryPayload, string>>>({});
  const [submittedPayload, setSubmittedPayload] = useState<EnquiryPayload | null>(null);

  useEffect(() => {
    if (preselectedEntityName) {
      setFormState((prev) => ({ ...prev, targetEntity: preselectedEntityName }));
      setSubmittedPayload(null);
    }
  }, [preselectedEntityName]);

  const entityOptions = useMemo(
    () => [
      { value: GENERAL_OPTION, label: GENERAL_OPTION },
      ...COMPANIES.map((c: CompanyEntity) => ({
        value: c.name,
        label: `#${formatSerialNumber(c.serialNo)} · ${c.name}`,
      })),
    ],
    [],
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateEnquiry(formState);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedPayload(formState);
  };

  const handleResetForm = () => {
    setFormState({
      fullName: '',
      organization: '',
      email: '',
      targetEntity: GENERAL_OPTION,
      message: '',
    });
    setErrors({});
    setSubmittedPayload(null);
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-muted)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <VStack gap={5}>
                <Text type="label" color="secondary">
                  08 · Contact &amp; Business Enquiries
                </Text>
                <Heading level={2} id="contact-heading" textWrap="balance" className="font-editorial text-3xl sm:text-4xl">
                  Connect With OSM Group Ventures
                </Heading>
                <Text type="body" color="secondary" as="p" className="leading-relaxed">
                  Operating subsidiaries maintain independent statutory registrations across ROC
                  Pune, ROC Mumbai, ROC Bangalore, ROC Hyderabad, and ROC Ahmedabad. Verified
                  public contact details are published below exactly as documented in open records.
                </Text>

                <Divider />

                <VStack gap={3}>
                  <Text type="label" color="secondary">
                    Verified Official Operating Contact
                  </Text>
                  <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background-surface)] p-4">
                    <VStack gap={2}>
                      <Heading level={4}>
                        OSM Integrated Dairy Farms Private Limited (#53)
                      </Heading>
                      <Text type="supporting" as="p">
                        Saikrupa, Near Sambhaji Maharaj Statue, Indira Path, Kopargaon, Dist.
                        Ahilyanagar (Ahmednagar), Maharashtra – 423602, India
                      </Text>
                      <HStack gap={4} wrap="wrap" className="pt-1 text-sm">
                        <Link href="mailto:info@osmdairyfarms.com">info@osmdairyfarms.com</Link>
                        <Link href="https://osmdairyfarms.com" isExternalLink>
                          osmdairyfarms.com
                        </Link>
                      </HStack>
                    </VStack>
                  </div>
                </VStack>

                <VStack gap={2}>
                  <Text type="label" color="secondary">
                    Verified Corporate Jurisdictions
                  </Text>
                  <Text type="supporting" as="p" className="leading-relaxed">
                    Registered office clusters operate in Pune (Pimple Nilakh, Warje, Rahatani,
                    Bhosari, Pashan, Kuruli), Solapur &amp; Latur, Navi Mumbai &amp; Thane,
                    Kopargaon, Nanded, Secunderabad (Hyderabad), Bengaluru, and Surat. No single
                    consolidated group-wide telephone number is published in public directories.
                  </Text>
                </VStack>
              </VStack>
            </div>

            <div className="lg:col-span-7">
              <Card padding={6}>
                {submittedPayload ? (
                  <VStack gap={4} data-testid="enquiry-confirmation">
                    <Text type="label" color="accent">
                      Enquiry Recorded
                    </Text>
                    <Heading level={3}>Thank you, {submittedPayload.fullName}.</Heading>
                    <Text type="body" color="secondary" as="p" className="leading-relaxed">
                      Your business enquiry directed to{' '}
                      <strong className="font-semibold text-[var(--color-text-primary)]">
                        {submittedPayload.targetEntity}
                      </strong>{' '}
                      has been validated and prepared for corporate routing. For direct correspondence
                      with our verified dairy division, you may also write to{' '}
                      <Link href="mailto:info@osmdairyfarms.com">info@osmdairyfarms.com</Link>.
                    </Text>
                    <Divider />
                    <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-[var(--color-text-secondary)]">Sender Email</dt>
                        <dd className="font-medium text-[var(--color-text-primary)]">
                          {submittedPayload.email}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[var(--color-text-secondary)]">Organization</dt>
                        <dd className="font-medium text-[var(--color-text-primary)]">
                          {submittedPayload.organization || 'Individual / Independent'}
                        </dd>
                      </div>
                    </dl>
                    <div className="pt-2">
                      <Button
                        label="Submit Another Enquiry"
                        variant="secondary"
                        size="sm"
                        onClick={handleResetForm}
                      />
                    </div>
                  </VStack>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <VStack gap={4}>
                      <VStack gap={1}>
                        <Heading level={3}>Structured Business Enquiry</Heading>
                        <Text type="supporting" as="p">
                          Route commercial partnership, vendor, or institutional enquiries to a
                          specific OSM Group company or the central portfolio.
                        </Text>
                      </VStack>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <TextInput
                          label="Full Name"
                          isRequired
                          placeholder="Enter your name"
                          value={formState.fullName}
                          onChange={(fullName) => setFormState((p) => ({ ...p, fullName }))}
                          status={
                            errors.fullName
                              ? { type: 'error', message: errors.fullName }
                              : undefined
                          }
                          width="100%"
                        />
                        <TextInput
                          label="Organization"
                          isOptional
                          placeholder="Company or institution"
                          value={formState.organization}
                          onChange={(organization) =>
                            setFormState((p) => ({ ...p, organization }))
                          }
                          width="100%"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <TextInput
                          label="Email Address"
                          type="email"
                          isRequired
                          placeholder="name@company.com"
                          value={formState.email}
                          onChange={(email) => setFormState((p) => ({ ...p, email }))}
                          status={
                            errors.email ? { type: 'error', message: errors.email } : undefined
                          }
                          width="100%"
                        />
                        <Selector
                          label="Target Group Entity"
                          isRequired
                          hasSearch
                          searchPlaceholder="Search 54 companies..."
                          options={entityOptions}
                          value={formState.targetEntity}
                          onChange={(targetEntity) =>
                            setFormState((p) => ({ ...p, targetEntity }))
                          }
                          status={
                            errors.targetEntity
                              ? { type: 'error', message: errors.targetEntity }
                              : undefined
                          }
                          width="100%"
                        />
                      </div>

                      <TextArea
                        label="Enquiry Details"
                        isRequired
                        rows={4}
                        placeholder="Outline your commercial inquiry, sector focus, or requested documentation..."
                        value={formState.message}
                        onChange={(message) => setFormState((p) => ({ ...p, message }))}
                        status={
                          errors.message
                            ? { type: 'error', message: errors.message }
                            : undefined
                        }
                        width="100%"
                      />

                      <HStack gap={3} hAlign="end">
                        <Button
                          label="Reset"
                          variant="ghost"
                          type="button"
                          onClick={handleResetForm}
                        />
                        <Button label="Submit Business Enquiry" variant="primary" type="submit" />
                      </HStack>
                    </VStack>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[var(--color-background-default)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <VStack gap={3}>
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('hero');
                  }}
                  className="text-lg font-semibold tracking-tight text-[var(--color-text-primary)] no-underline"
                >
                  OSM Group
                </a>
                <Text type="supporting" as="p" className="max-w-sm leading-relaxed">
                  Corporate portfolio and 54-company registry curated from the authoritative OSM
                  Company List and public Ministry of Corporate Affairs (MCA) records.
                </Text>
                <Text type="supporting" as="p" className="text-xs leading-relaxed">
                  Internal banking details, financial figures, and personal director information are
                  strictly omitted from public publication.
                </Text>
              </VStack>
            </div>

            <div className="md:col-span-2">
              <VStack gap={2}>
                <Text type="label" color="secondary">
                  Navigation
                </Text>
                {[
                  { id: 'about', label: 'About Group' },
                  { id: 'overview', label: 'Group Overview' },
                  { id: 'industries', label: 'Industries' },
                  { id: 'directory', label: '54-Entity Directory' },
                  { id: 'ecosystem', label: 'Ecosystem' },
                  { id: 'contact', label: 'Contact' },
                ].map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-sm text-[var(--color-text-secondary)] no-underline transition-colors hover:text-[var(--color-text-primary)]"
                  >
                    {link.label}
                  </a>
                ))}
              </VStack>
            </div>

            <div className="md:col-span-3">
              <VStack gap={2}>
                <Text type="label" color="secondary">
                  Industry Verticals
                </Text>
                {SECTORS.map((sector) => (
                  <button
                    key={sector.id}
                    type="button"
                    onClick={() => onSelectSectorAndScroll(sector.id)}
                    className="text-left text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                  >
                    {sector.code}. {sector.shortName}
                  </button>
                ))}
              </VStack>
            </div>

            <div className="md:col-span-3">
              <VStack gap={2}>
                <Text type="label" color="secondary">
                  Verified Hubs &amp; Links
                </Text>
                <Text type="supporting" as="p" className="text-sm leading-relaxed">
                  ROC Pune · ROC Mumbai · ROC Bangalore · ROC Hyderabad · ROC Ahmedabad
                </Text>
                <Divider />
                <Text type="supporting" className="text-xs">
                  Verified Subsidiary Portal:
                </Text>
                <Link href="https://osmdairyfarms.com" isExternalLink>
                  osmdairyfarms.com
                </Link>
              </VStack>
            </div>
          </div>

          <Divider className="my-8" />

          <div className="flex flex-col justify-between gap-4 text-xs text-[var(--color-text-secondary)] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} OSM Group Corporate Directory. All 54 listed entities represented.</p>
            <p>Public MCA &amp; Official Portal Verification</p>
          </div>
        </div>
      </footer>
    </>
  );
}
