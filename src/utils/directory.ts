import {
  COMPANIES,
  SECTORS,
  type CompanyEntity,
  type RegionHub,
  type SectorId,
  type VerificationStatus,
} from '../data/companies';

export interface DirectoryFilters {
  query: string;
  sectorId: SectorId | 'all';
  regionHub: RegionHub | 'all';
  verification: 'all' | 'verified' | 'pdf-only';
}

export interface GroupStats {
  totalCompanies: number;
  sectorCount: number;
  mcaVerifiedCount: number;
  webVerifiedCount: number;
  pdfOnlyCount: number;
  statesCount: number;
  earliestYear: number;
  latestYear: number;
}

export interface EnquiryPayload {
  fullName: string;
  organization: string;
  email: string;
  targetEntity: string;
  message: string;
}

export interface EnquiryValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof EnquiryPayload, string>>;
}

export function isVerifiedRecord(status: VerificationStatus): boolean {
  return status === 'verified-mca' || status === 'verified-web';
}

export function filterCompanies(
  companies: readonly CompanyEntity[],
  filters: DirectoryFilters,
): CompanyEntity[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return companies.filter((company) => {
    if (filters.sectorId !== 'all' && company.sectorId !== filters.sectorId) {
      return false;
    }

    if (filters.regionHub !== 'all' && company.regionHub !== filters.regionHub) {
      return false;
    }

    if (filters.verification === 'verified' && !isVerifiedRecord(company.verificationStatus)) {
      return false;
    }

    if (filters.verification === 'pdf-only' && company.verificationStatus !== 'pdf-only') {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const sector = SECTORS.find((s) => s.id === company.sectorId);
    const haystack = [
      company.name,
      String(company.serialNo),
      company.cinOrLlpin ?? '',
      company.location,
      company.state,
      company.roc ?? '',
      company.verifiedActivity ?? '',
      company.inferredContext,
      sector?.name ?? '',
      sector?.shortName ?? '',
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getSectorCompanyCounts(
  companies: readonly CompanyEntity[],
): Record<SectorId, number> {
  const counts: Record<SectorId, number> = {
    infrastructure: 0,
    'agro-dairy': 0,
    technology: 0,
    hospitals: 0,
    healthcare: 0,
    education: 0,
    'energy-chemicals': 0,
    'textiles-manufacturing': 0,
    'logistics-services': 0,
  };

  for (const company of companies) {
    counts[company.sectorId] += 1;
  }

  return counts;
}

export function getGroupStats(companies: readonly CompanyEntity[]): GroupStats {
  const states = new Set(companies.map((c) => c.state));
  let mcaVerifiedCount = 0;
  let webVerifiedCount = 0;
  let pdfOnlyCount = 0;

  for (const company of companies) {
    if (company.verificationStatus === 'verified-mca') {
      mcaVerifiedCount += 1;
    } else if (company.verificationStatus === 'verified-web') {
      webVerifiedCount += 1;
      mcaVerifiedCount += 1;
    } else {
      pdfOnlyCount += 1;
    }
  }

  return {
    totalCompanies: companies.length,
    sectorCount: SECTORS.length,
    mcaVerifiedCount,
    webVerifiedCount,
    pdfOnlyCount,
    statesCount: states.size,
    earliestYear: 1997,
    latestYear: 2023,
  };
}

export function formatSerialNumber(serialNo: number): string {
  return String(serialNo).padStart(2, '0');
}

export function getVerificationLabel(status: VerificationStatus): string {
  switch (status) {
    case 'verified-web':
      return 'Verified MCA + Official Web';
    case 'verified-mca':
      return 'Verified MCA Registry';
    case 'pdf-only':
      return 'Group List Record';
  }
}

export function validateEnquiry(payload: EnquiryPayload): EnquiryValidationResult {
  const errors: Partial<Record<keyof EnquiryPayload, string>> = {};

  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!payload.email.trim() || !emailPattern.test(payload.email.trim())) {
    errors.email = 'Please enter a valid corporate or personal email address.';
  }

  if (!payload.targetEntity.trim()) {
    errors.targetEntity = 'Please select a division or company entity.';
  }

  if (!payload.message.trim() || payload.message.trim().length < 15) {
    errors.message = 'Please provide at least 15 characters describing your business enquiry.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getDefaultFilters(): DirectoryFilters {
  return {
    query: '',
    sectorId: 'all',
    regionHub: 'all',
    verification: 'all',
  };
}

export { COMPANIES, SECTORS };
