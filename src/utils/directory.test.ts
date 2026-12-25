import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPANIES, SECTORS } from '../data/companies';
import {
  filterCompanies,
  formatSerialNumber,
  getDefaultFilters,
  getGroupStats,
  getSectorCompanyCounts,
  validateEnquiry,
} from './directory';

test('dataset contains all 54 unique companies from serial 1 to 54', () => {
  assert.equal(COMPANIES.length, 54);
  const serials = COMPANIES.map((c) => c.serialNo).sort((a, b) => a - b);
  for (let i = 0; i < 54; i++) {
    assert.equal(serials[i], i + 1);
  }
  const uniqueNames = new Set(COMPANIES.map((c) => c.name));
  assert.equal(uniqueNames.size, 54);
});

test('dataset excludes sensitive banking, account, and personal director fields', () => {
  const serialized = JSON.stringify(COMPANIES).toLowerCase();
  const forbiddenTerms = [
    'axis bank',
    'hdfc bank',
    'icici bank',
    'samarth sahakari',
    'indusind bank',
    'indian bank',
    'idbi bank',
    'solapur janata',
    'state bank of india',
    'bank of maharashtra',
    '3000',
  ];
  for (const term of forbiddenTerms) {
    assert.equal(
      serialized.includes(term),
      false,
      `Forbidden private term "${term}" must not appear in public dataset`,
    );
  }
});

test('sector counts sum to 54 across all 9 industry sectors', () => {
  const counts = getSectorCompanyCounts(COMPANIES);
  const sum = Object.values(counts).reduce((acc, n) => acc + n, 0);
  assert.equal(sum, 54);
  assert.equal(SECTORS.length, 9);
  assert.equal(counts.hospitals, 2);
  assert.equal(counts.healthcare, 4);
  assert.equal(counts.education, 0);
});

test('group stats compute verified totals accurately', () => {
  const stats = getGroupStats(COMPANIES);
  assert.equal(stats.totalCompanies, 54);
  assert.equal(stats.sectorCount, 9);
  assert.equal(stats.mcaVerifiedCount + stats.pdfOnlyCount, 54);
  assert.ok(stats.statesCount >= 3);
});

test('filterCompanies filters by sector, region, verification, and search query', () => {
  const base = getDefaultFilters();
  assert.equal(filterCompanies(COMPANIES, base).length, 54);

  const agro = filterCompanies(COMPANIES, { ...base, sectorId: 'agro-dairy' });
  assert.equal(agro.length, 10);

  const dairyQuery = filterCompanies(COMPANIES, { ...base, query: 'Kopargaon' });
  assert.equal(dairyQuery.length, 1);
  assert.equal(dairyQuery[0].serialNo, 53);

  const cinQuery = filterCompanies(COMPANIES, { ...base, query: 'U72200TG1997PLC027773' });
  assert.equal(cinQuery.length, 1);
  assert.equal(cinQuery[0].name, 'INDIA COMPUMASTER LIMITED');

  const pdfOnly = filterCompanies(COMPANIES, { ...base, verification: 'pdf-only' });
  assert.equal(pdfOnly.length, 4);
});

test('formatSerialNumber pads single digits cleanly', () => {
  assert.equal(formatSerialNumber(1), '01');
  assert.equal(formatSerialNumber(54), '54');
});

test('validateEnquiry rejects empty/invalid inputs and accepts valid enquiries', () => {
  const invalid = validateEnquiry({
    fullName: '',
    organization: '',
    email: 'invalid-email',
    targetEntity: '',
    message: 'short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.targetEntity);
  assert.ok(invalid.errors.message);

  const valid = validateEnquiry({
    fullName: 'Aarav Kulkarni',
    organization: 'Deccan Infrastructure Partners',
    email: 'aarav@example.com',
    targetEntity: 'OSM Group — General Corporate Enquiry',
    message: 'Interested in exploring commercial collaboration in dairy cold-chain logistics.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
