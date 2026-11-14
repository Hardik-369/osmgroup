import { Drawer, DrawerHeader } from '@astryxdesign/core/Drawer';
import { Layout, LayoutContent, LayoutFooter } from '@astryxdesign/core/Layout';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Divider } from '@astryxdesign/core/Divider';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Link } from '@astryxdesign/core/Link';
import { SECTORS, type CompanyEntity } from '../data/companies';
import { formatSerialNumber, getVerificationLabel } from '../utils/directory';

interface CompanyProfileDrawerProps {
  company: CompanyEntity | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onEnquireCompany: (company: CompanyEntity) => void;
}

export function CompanyProfileDrawer({
  company,
  isOpen,
  onOpenChange,
  onEnquireCompany,
}: CompanyProfileDrawerProps) {
  if (!company) {
    return (
      <Drawer
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        label="Company Profile"
        side="end"
        width={480}
      >
        <Layout
          header={<DrawerHeader title="Company Profile" onOpenChange={onOpenChange} />}
          content={
            <LayoutContent>
              <Text type="supporting">Select an entity from the directory to view details.</Text>
            </LayoutContent>
          }
        />
      </Drawer>
    );
  }

  const sector = SECTORS.find((s) => s.id === company.sectorId);
  const badgeVariant =
    company.verificationStatus === 'verified-web'
      ? 'blue'
      : company.verificationStatus === 'verified-mca'
        ? 'teal'
        : 'neutral';

  return (
    <Drawer
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      label={`${company.name} profile`}
      side="end"
      width={520}
    >
      <Layout
        defaultHasDividers
        header={
          <DrawerHeader
            title={company.name}
            subtitle={`Entity #${formatSerialNumber(company.serialNo)} · ${sector?.name ?? ''}`}
            endContent={
              <Badge label={getVerificationLabel(company.verificationStatus)} variant={badgeVariant} />
            }
            onOpenChange={onOpenChange}
          />
        }
        content={
          <LayoutContent>
            <VStack gap={5}>
              <div>
                <Text type="label" color="secondary" as="p" className="mb-2">
                  Corporate Registry &amp; Jurisdiction
                </Text>
                <dl className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] text-sm">
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[var(--color-text-secondary)]">Authoritative Serial</dt>
                    <dd className="font-tabular-mono font-medium text-[var(--color-text-primary)]">
                      #{formatSerialNumber(company.serialNo)} of 54
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[var(--color-text-secondary)]">Legal Structure</dt>
                    <dd className="font-medium text-[var(--color-text-primary)]">{company.entityType}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[var(--color-text-secondary)]">CIN / LLPIN</dt>
                    <dd className="font-tabular-mono font-medium text-[var(--color-text-primary)]">
                      {company.cinOrLlpin ?? 'Not publicly indexed'}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[var(--color-text-secondary)]">Incorporation</dt>
                    <dd className="font-medium text-[var(--color-text-primary)]">
                      {company.incorporationDate ?? 'Not published in public index'}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[var(--color-text-secondary)]">Registrar (ROC)</dt>
                    <dd className="font-medium text-[var(--color-text-primary)]">
                      {company.roc ?? 'Non-corporate / Unindexed'}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[var(--color-text-secondary)]">Location</dt>
                    <dd className="text-right font-medium text-[var(--color-text-primary)]">
                      {company.location}, {company.state}
                    </dd>
                  </div>
                </dl>
              </div>

              {company.verifiedActivity ? (
                <VStack gap={2}>
                  <Heading level={4}>Verified Public Activity (MCA / Official Record)</Heading>
                  <Text type="body" color="secondary" as="p" className="leading-relaxed">
                    {company.verifiedActivity}
                  </Text>
                </VStack>
              ) : null}

              <VStack gap={2}>
                <Heading level={4}>Inferred Sector &amp; Group Context</Heading>
                <Text type="body" color="secondary" as="p" className="leading-relaxed">
                  {company.inferredContext}
                </Text>
              </VStack>

              <Divider />

              <VStack gap={2}>
                <Heading level={4}>Public Contact &amp; Digital Presence</Heading>
                {company.website || company.publicEmail || company.officialAddress ? (
                  <VStack gap={2}>
                    {company.website ? (
                      <div className="flex items-baseline justify-between gap-4 text-sm">
                        <Text type="supporting">Official Website</Text>
                        <Link href={company.website} isExternalLink>
                          {company.website.replace(/^https?:\/\//, '')}
                        </Link>
                      </div>
                    ) : null}
                    {company.publicEmail ? (
                      <div className="flex items-baseline justify-between gap-4 text-sm">
                        <Text type="supporting">Public Email</Text>
                        <Link href={`mailto:${company.publicEmail}`}>{company.publicEmail}</Link>
                      </div>
                    ) : null}
                    {company.officialAddress ? (
                      <div className="mt-1">
                        <Text type="supporting" as="p">
                          Published Office Address: {company.officialAddress}
                        </Text>
                      </div>
                    ) : null}
                  </VStack>
                ) : (
                  <Text type="supporting" as="p" className="leading-relaxed">
                    No standalone public website, email, or street address is published in verified
                    open directories for this entity. Use the corporate enquiry channel below for
                    verified routing.
                  </Text>
                )}
              </VStack>

              <Divider />

              <VStack gap={1}>
                <Text type="label" color="secondary">
                  Data Provenance &amp; Privacy Notice
                </Text>
                <Text type="supporting" as="p" className="leading-relaxed">
                  Source: {company.sourceNotes} Internal banking details, financial entries, and
                  personal director records are intentionally excluded from public display.
                </Text>
              </VStack>
            </VStack>
          </LayoutContent>
        }
        footer={
          <LayoutFooter>
            <HStack gap={2} hAlign="end">
              <Button
                label="Close"
                variant="secondary"
                onClick={() => onOpenChange(false)}
              />
              <Button
                label="Enquire About Entity"
                variant="primary"
                onClick={() => {
                  onOpenChange(false);
                  onEnquireCompany(company);
                }}
              />
            </HStack>
          </LayoutFooter>
        }
      />
    </Drawer>
  );
}
