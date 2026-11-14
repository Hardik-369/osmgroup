import { useMemo, useState } from 'react';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Selector } from '@astryxdesign/core/Selector';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { Table, proportional, pixel, type TableColumn } from '@astryxdesign/core/Table';
import { Card } from '@astryxdesign/core/Card';
import { Button } from '@astryxdesign/core/Button';
import { Badge } from '@astryxdesign/core/Badge';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Divider } from '@astryxdesign/core/Divider';
import { SECTORS, type CompanyEntity, type RegionHub, type SectorId } from '../data/companies';
import {
  formatSerialNumber,
  getDefaultFilters,
  getVerificationLabel,
  type DirectoryFilters,
} from '../utils/directory';

interface DirectorySectionProps {
  companies: CompanyEntity[];
  filters: DirectoryFilters;
  onFiltersChange: (next: DirectoryFilters) => void;
  onInspectCompany: (company: CompanyEntity) => void;
  totalCount: number;
}

type CompanyTableRow = CompanyEntity & Record<string, unknown>;

const REGION_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'all', label: 'All Regions' },
  { value: 'Pune', label: 'Pune Hub' },
  { value: 'Solapur & Latur', label: 'Solapur & Latur' },
  { value: 'Mumbai & Thane', label: 'Mumbai & Thane' },
  { value: 'Ahmednagar & Nanded', label: 'Ahmednagar & Nanded' },
  { value: 'Other Hubs', label: 'Bengaluru, Hyderabad & Surat' },
];

export function DirectorySection({
  companies,
  filters,
  onFiltersChange,
  onInspectCompany,
  totalCount,
}: DirectorySectionProps) {
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  const sectorNameMap = useMemo(() => {
    const map = new Map<SectorId, string>();
    for (const s of SECTORS) {
      map.set(s.id, s.shortName);
    }
    return map;
  }, []);

  const sectorOptions = useMemo(
    () => [
      { value: 'all', label: `All 7 Sectors (${totalCount})` },
      ...SECTORS.map((s) => ({
        value: s.id,
        label: `${s.code}. ${s.shortName}`,
      })),
    ],
    [totalCount],
  );

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.sectorId !== 'all' ||
    filters.regionHub !== 'all' ||
    filters.verification !== 'all';

  const columns: TableColumn<CompanyTableRow>[] = useMemo(
    () => [
      {
        key: 'serialNo',
        header: 'No.',
        width: pixel(64),
        renderCell: (row) => (
          <span className="font-tabular-mono text-xs text-[var(--color-text-secondary)]">
            {formatSerialNumber(row.serialNo)}
          </span>
        ),
      },
      {
        key: 'name',
        header: 'Registered / Listed Entity',
        width: proportional(2.2, { minWidth: 240 }),
        renderCell: (row) => (
          <VStack gap={0.5}>
            <button
              type="button"
              onClick={() => onInspectCompany(row)}
              className="text-left text-sm font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-text-accent)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--color-border-blue)]"
            >
              {row.name}
            </button>
            <Text type="supporting" className="text-xs">
              {row.cinOrLlpin ? (
                <span className="font-tabular-mono">{row.cinOrLlpin}</span>
              ) : (
                'Group Roster Entity'
              )}
              <span aria-hidden="true"> · </span>
              <span>{row.entityType}</span>
            </Text>
          </VStack>
        ),
      },
      {
        key: 'sectorId',
        header: 'Industry Vertical',
        width: proportional(1.4, { minWidth: 160 }),
        renderCell: (row) => (
          <Text type="supporting" className="text-sm text-[var(--color-text-primary)]">
            {sectorNameMap.get(row.sectorId) ?? row.sectorId}
          </Text>
        ),
      },
      {
        key: 'location',
        header: 'Jurisdiction / Location',
        width: proportional(1.4, { minWidth: 160 }),
        renderCell: (row) => (
          <VStack gap={0.5}>
            <Text type="body" className="text-sm">
              {row.location}
            </Text>
            <Text type="supporting" className="text-xs">
              {row.roc ? `${row.roc} · ${row.state}` : row.state}
            </Text>
          </VStack>
        ),
      },
      {
        key: 'verificationStatus',
        header: 'Provenance',
        width: proportional(1.2, { minWidth: 150 }),
        renderCell: (row) => (
          <Badge
            label={
              row.verificationStatus === 'verified-web'
                ? 'MCA + Official Web'
                : row.verificationStatus === 'verified-mca'
                  ? 'Verified MCA'
                  : 'Group List'
            }
            variant={
              row.verificationStatus === 'verified-web'
                ? 'blue'
                : row.verificationStatus === 'verified-mca'
                  ? 'teal'
                  : 'neutral'
            }
          />
        ),
      },
      {
        key: 'actions',
        header: 'Profile',
        width: pixel(148),
        align: 'end',
        renderCell: (row) => (
          <Button
            label="View Profile"
            variant="secondary"
            size="sm"
            onClick={() => onInspectCompany(row)}
          />
        ),
      },
    ],
    [onInspectCompany, sectorNameMap],
  );

  const tableRows: CompanyTableRow[] = useMemo(
    () => companies.map((c) => ({ ...c })),
    [companies],
  );

  return (
    <section
      id="directory"
      aria-labelledby="directory-heading"
      className="scroll-mt-16 border-b border-[var(--color-border)] bg-[var(--color-background-muted)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <VStack gap={3} className="max-w-2xl">
            <Text type="label" color="secondary">
              04 · Authoritative Company Registry
            </Text>
            <Heading level={2} id="directory-heading" textWrap="balance" className="font-editorial text-3xl sm:text-4xl">
              Complete 54-Company Directory
            </Heading>
            <Text type="body" color="secondary" as="p" className="leading-relaxed">
              Search, filter by industry or location, and open any company profile to inspect
              verified MCA identifiers alongside clearly separated sector context.
            </Text>
          </VStack>

          <div className="flex flex-wrap items-center gap-3">
            <Text type="supporting" hasTabularNumbers aria-live="polite">
              Showing {companies.length} of {totalCount} entities
            </Text>
            <SegmentedControl
              label="Directory display view"
              value={viewMode}
              onChange={(val) => setViewMode(val === 'cards' ? 'cards' : 'table')}
              size="sm"
            >
              <SegmentedControlItem value="table" label="Registry Table" />
              <SegmentedControlItem value="cards" label="Profile Cards" />
            </SegmentedControl>
          </div>
        </div>

        <div className="mb-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-background-surface)] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <TextInput
                label="Search companies, CIN, city, or activity"
                type="search"
                enterKeyHint="search"
                placeholder="e.g. Dairy, Pune, U46101, OSM-SUMA..."
                startIcon="search"
                hasClear
                value={filters.query}
                onChange={(query) => onFiltersChange({ ...filters, query })}
                width="100%"
              />
            </div>

            <div className="md:col-span-4">
              <Selector
                label="Industry Vertical"
                options={sectorOptions}
                value={filters.sectorId}
                onChange={(val) =>
                  onFiltersChange({
                    ...filters,
                    sectorId: (val || 'all') as SectorId | 'all',
                  })
                }
                width="100%"
              />
            </div>

            <div className="md:col-span-3">
              <Selector
                label="Regional Hub"
                options={REGION_OPTIONS}
                value={filters.regionHub}
                onChange={(val) =>
                  onFiltersChange({
                    ...filters,
                    regionHub: (val || 'all') as RegionHub | 'all',
                  })
                }
                width="100%"
              />
            </div>
          </div>

          <Divider className="my-4" />

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <HStack gap={3} wrap="wrap" vAlign="center">
              <Text type="supporting">Provenance Filter:</Text>
              <SegmentedControl
                label="Filter by verification provenance"
                value={filters.verification}
                onChange={(val) =>
                  onFiltersChange({
                    ...filters,
                    verification: val as DirectoryFilters['verification'],
                  })
                }
                size="sm"
              >
                <SegmentedControlItem value="all" label="All (54)" />
                <SegmentedControlItem value="verified" label="Verified MCA" />
                <SegmentedControlItem value="pdf-only" label="Group List Only" />
              </SegmentedControl>
            </HStack>

            {hasActiveFilters ? (
              <Button
                label="Reset All Filters"
                variant="ghost"
                size="sm"
                onClick={() => onFiltersChange(getDefaultFilters())}
              />
            ) : null}
          </div>
        </div>

        {companies.length === 0 ? (
          <Card padding={8} className="text-center">
            <VStack gap={3} hAlign="center">
              <Heading level={3}>No matching entities found</Heading>
              <Text type="supporting" as="p" className="max-w-md">
                No companies in the 54-entity OSM Group directory matched your current search or
                filter criteria.
              </Text>
              <Button
                label="Clear Filters & Show All 54 Companies"
                variant="primary"
                size="sm"
                onClick={() => onFiltersChange(getDefaultFilters())}
              />
            </VStack>
          </Card>
        ) : viewMode === 'table' ? (
          <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-background-surface)]">
            <Table
              data={tableRows}
              columns={columns}
              idKey="id"
              density="balanced"
              dividers="rows"
              hasHover
              rowCount={companies.length}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {companies.map((company) => (
              <Card key={company.id} padding={5} className="flex flex-col justify-between">
                <VStack gap={3}>
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--color-text-secondary)]">
                    <span className="font-tabular-mono">
                      Entity #{formatSerialNumber(company.serialNo)} · {company.location}
                    </span>
                    <span>{sectorNameMap.get(company.sectorId)}</span>
                  </div>

                  <Heading level={4} textWrap="balance">
                    {company.name}
                  </Heading>

                  <Text type="supporting" as="p" maxLines={3} className="leading-relaxed">
                    {company.verifiedActivity ?? company.inferredContext}
                  </Text>
                </VStack>

                <div className="mt-5">
                  <Divider className="mb-3" />
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-tabular-mono truncate text-xs font-medium text-[var(--color-text-primary)]">
                        {company.cinOrLlpin ?? getVerificationLabel(company.verificationStatus)}
                      </p>
                      <Text type="supporting" className="text-xs">
                        {company.roc ?? company.entityType}
                      </Text>
                    </div>
                    <Button
                      label="View Profile"
                      variant="secondary"
                      size="sm"
                      onClick={() => onInspectCompany(company)}
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
