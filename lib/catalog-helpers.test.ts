import test from 'node:test';
import assert from 'node:assert/strict';
import { filterVaccines, validateInquiryInput } from './catalog-helpers';
import type { VaccineProduct } from './vet-data';

const SAMPLE_VACCINES: VaccineProduct[] = [
  {
    id: 'v1',
    slug: 'bio-vac-lsh-120',
    name: 'BIO-VAC LSH-120 (ND+IB) — 1000 Dose',
    category: 'live',
    categoryLabel: 'Live Attenuated Vaccine',
    dosePack: '1000 Dose',
    targetSpecies: 'Poultry',
    indications: 'Prophylaxis of Newcastle disease and Infectious Bronchitis.',
    composition: ['La Sota strain of NDV', 'H120 strain of IBV'],
    properties: 'Freeze-dried live vaccine.',
    administration: 'Drinking water',
    dosage: '1 dose per bird',
    storage: '+2°C to +8°C',
  },
  {
    id: 'v2',
    slug: 'set-vac',
    name: 'Set Vac — (500+1000)',
    category: 'inactivated',
    categoryLabel: 'Inactivated Oil Emulsion',
    dosePack: '500 / 1000 Dose',
    targetSpecies: 'Poultry',
    indications: 'Prophylaxis against Salmonella enteritidis and Salmonella typhimurium.',
    composition: ['Inactivated S. enteritidis', 'Inactivated S. typhimurium'],
    properties: 'Emulsified in light mineral oil.',
    administration: 'SC, IM',
    dosage: '0.5 ml',
    storage: '+2°C to +8°C',
  },
];

test('filterVaccines filters cleanly by category and search query', () => {
  assert.equal(filterVaccines(SAMPLE_VACCINES, 'all', '').length, 2);
  assert.equal(filterVaccines(SAMPLE_VACCINES, 'live', '').length, 1);
  assert.equal(filterVaccines(SAMPLE_VACCINES, 'inactivated', '').length, 1);
  assert.equal(filterVaccines(SAMPLE_VACCINES, 'all', 'salmonella')[0]?.id, 'v2');
  assert.equal(filterVaccines(SAMPLE_VACCINES, 'live', 'salmonella').length, 0);
  assert.equal(filterVaccines(SAMPLE_VACCINES, 'all', 'la sota')[0]?.id, 'v1');
});

test('validateInquiryInput rejects invalid inputs and accepts valid inquiry', () => {
  assert.ok(validateInquiryInput({ fullName: 'A', email: 'test@spvetbd.com', details: 'Need 1000 doses of BIO-VAC.' }));
  assert.ok(validateInquiryInput({ fullName: 'Dr. Karim', email: 'invalid-email', details: 'Need 1000 doses of BIO-VAC.' }));
  assert.ok(validateInquiryInput({ fullName: 'Dr. Karim', email: 'karim@farm.bd', details: 'Short' }));
  assert.equal(
    validateInquiryInput({
      fullName: 'Dr. Karim',
      email: 'karim@farm.bd',
      details: 'Requesting cold-chain quote for 5000 doses of BIO-VAC LSH-120.',
    }),
    null
  );
});
