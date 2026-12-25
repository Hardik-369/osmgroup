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
import { AnimatedRule, RevealOnScroll } from './ScrollMotion';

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
        className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-muted)]/78"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <RevealOnScroll variant="left" className="lg:col-span-5">
              <VStack gap={5}>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
                  11 · Corporate Enquiry
                </p>
                <Heading
                  level={2}
                  id="contact-heading"
                  textWrap="balance"
                  className="font-editorial text-3xl leading-[1.06] sm:text-5xl"
                >
                  Connect With <span className="font-editorial-italic font-normal">OSM Group</span>
                </Heading>
                <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  Subsidiaries hold independent statutory registrations across five ROC
                  jurisdictions. Verified public contact details appear below.
                </p>

                <AnimatedRule />

                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background-surface)] p-4">
                  <VStack gap={2}>
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-[var(--color-text-secondary)] uppercase">
                      Verified Operating Contact (#53)
                    </p>
                    <h3 className="font-editorial text-xl font-medium text-[var(--color-text-primary)]">
                      OSM Integrated Dairy Farms Pvt. Ltd.
                    </h3>
                    <Text type="supporting" as="p" className="text-xs leading-relaxed">
                      Saikrupa, Indira Path, Kopargaon, Ahilyanagar, Maharashtra – 423602
                    </Text>
                    <HStack gap={4} wrap="wrap" className="pt-1 text-xs">
                      <Link href="mailto:info@osmdairyfarms.com">info@osmdairyfarms.com</Link>
                      <Link href="https://osmdairyfarms.com" isExternalLink>
                        osmdairyfarms.com
                      </Link>
                    </HStack>
                  </VStack>
                </div>
              </VStack>
            </RevealOnScroll>

            <RevealOnScroll variant="right" delay={0.08} className="lg:col-span-7">
              <Card padding={6}>
                {submittedPayload ? (
                  <VStack gap={4} data-testid="enquiry-confirmation">
                    <Text type="label" color="accent">
                      Enquiry Recorded
                    </Text>
                    <Heading level={3} className="font-editorial text-3xl">
                      Thank you, {submittedPayload.fullName}.
                    </Heading>
                    <Text type="body" color="secondary" as="p" className="text-sm leading-relaxed">
                      Your request for{' '}
                      <strong className="font-semibold text-[var(--color-text-primary)]">
                        {submittedPayload.targetEntity}
                      </strong>{' '}
                      is ready for routing. Direct dairy enquiries:{' '}
                      <Link href="mailto:info@osmdairyfarms.com">info@osmdairyfarms.com</Link>.
                    </Text>
                    <Divider />
                    <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-[var(--color-text-secondary)]">Email</dt>
                        <dd className="font-medium text-[var(--color-text-primary)]">
                          {submittedPayload.email}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[var(--color-text-secondary)]">Organization</dt>
                        <dd className="font-medium text-[var(--color-text-primary)]">
                          {submittedPayload.organization || 'Independent'}
                        </dd>
                      </div>
                    </dl>
                    <div className="pt-2">
                      <Button
                        label="New Enquiry"
                        variant="secondary"
                        size="sm"
                        onClick={handleResetForm}
                      />
                    </div>
                  </VStack>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <VStack gap={4}>
                      <h3 className="font-editorial text-2xl font-medium text-[var(--color-text-primary)]">
                        Business Enquiry
                      </h3>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <TextInput
                          label="Full Name"
                          isRequired
                          placeholder="Your name"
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
                          label="Target Entity"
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
                        label="Message"
                        isRequired
                        rows={4}
                        placeholder="Describe your partnership or documentation request..."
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
                        <Button label="Submit Enquiry" variant="primary" type="submit" />
                      </HStack>
                    </VStack>
                  </form>
                )}
              </Card>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <footer className="bg-[var(--color-background-default)]/84">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <RevealOnScroll delay={0} className="md:col-span-4">
              <VStack gap={3}>
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('hero');
                  }}
                  className="font-editorial text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] no-underline"
                >
                  OSM Group
                </a>
                <Text type="supporting" as="p" className="max-w-xs text-xs leading-relaxed">
                  54-company corporate directory curated from the authoritative roster and public
                  MCA records.
                </Text>
              </VStack>
            </RevealOnScroll>

            <RevealOnScroll delay={0.06} className="md:col-span-2">
              <VStack gap={2}>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--color-text-secondary)] uppercase">
                  Sections
                </p>
                {[
                  { id: 'about', label: 'About' },
                  { id: 'industries', label: 'Verticals' },
                  { id: 'gallery', label: '3D Gallery' },
                  { id: 'showcase', label: 'Corridor' },
                  { id: 'timeline', label: 'Timeline' },
                  { id: 'directory', label: 'Directory' },
                  { id: 'ecosystem', label: 'Ecosystem' },
                  { id: 'faq', label: 'FAQ' },
                  { id: 'contact', label: 'Contact' },
                ].map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-xs text-[var(--color-text-secondary)] no-underline transition-colors hover:text-[var(--color-text-primary)]"
                  >
                    {link.label}
                  </a>
                ))}
              </VStack>
            </RevealOnScroll>

            <RevealOnScroll delay={0.12} className="md:col-span-3">
              <VStack gap={2}>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--color-text-secondary)] uppercase">
                  Verticals
                </p>
                {SECTORS.map((sector) => (
                  <button
                    key={sector.id}
                    type="button"
                    onClick={() => onSelectSectorAndScroll(sector.id)}
                    className="text-left text-xs text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                  >
                    {sector.code}. {sector.shortName}
                  </button>
                ))}
              </VStack>
            </RevealOnScroll>

            <RevealOnScroll delay={0.18} className="md:col-span-3">
              <VStack gap={2}>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--color-text-secondary)] uppercase">
                  Jurisdictions
                </p>
                <Text type="supporting" as="p" className="text-xs leading-relaxed">
                  ROC Pune · Mumbai · Bangalore · Hyderabad · Ahmedabad
                </Text>
                <Divider />
                <Link href="https://osmdairyfarms.com" isExternalLink>
                  osmdairyfarms.com
                </Link>
              </VStack>
            </RevealOnScroll>
          </div>

          <AnimatedRule className="my-8" />

          <div className="flex flex-col justify-between gap-3 text-xs text-[var(--color-text-secondary)] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} OSM Group · 54 Listed Entities.</p>
            <p>Public MCA &amp; Official Portal Verification</p>
          </div>
        </div>
      </footer>
    </>
  );
}
