import { describe, it, expect } from 'vitest';
import { buildEducationalOrgSchema } from './json-ld';

const siteData = {
  name: 'Sri Veniyammaal Matric Hr. Sec. School',
  url: 'https://sriveniyammaal.edu.in',
  logo: 'https://sriveniyammaal.edu.in/logo.png',
  telephone: '+91 44 2345 6789',
  email: 'info@sriveniyammaal.edu.in',
  address: {
    street: 'Krishnaveni Street, Thirumalai Nagar',
    locality: 'Chennai',
    region: 'Tamil Nadu',
    postalCode: '600001',
    country: 'IN',
  },
  geo: {
    latitude: 13.0827,
    longitude: 80.2707,
  },
  sameAs: [
    'https://facebook.com/sriveniyammaal',
    'https://instagram.com/sriveniyammaal',
  ],
};

describe('buildEducationalOrgSchema', () => {
  it('produces a valid schema.org EducationalOrganization', () => {
    const schema = buildEducationalOrgSchema(siteData);
    expect(schema['@context']).toBe('https://schema.org');
    expect(schema['@type']).toBe('EducationalOrganization');
    expect(schema.name).toBe(siteData.name);
    expect(schema.url).toBe(siteData.url);
    expect(schema.logo).toBe(siteData.logo);
  });

  it('includes a nested PostalAddress', () => {
    const schema = buildEducationalOrgSchema(siteData);
    expect(schema.address['@type']).toBe('PostalAddress');
    expect(schema.address.streetAddress).toBe(siteData.address.street);
    expect(schema.address.addressLocality).toBe('Chennai');
    expect(schema.address.addressRegion).toBe('Tamil Nadu');
    expect(schema.address.postalCode).toBe('600001');
    expect(schema.address.addressCountry).toBe('IN');
  });

  it('includes GeoCoordinates', () => {
    const schema = buildEducationalOrgSchema(siteData);
    expect(schema.geo['@type']).toBe('GeoCoordinates');
    expect(schema.geo.latitude).toBe(13.0827);
    expect(schema.geo.longitude).toBe(80.2707);
  });

  it('includes sameAs array for social profiles', () => {
    const schema = buildEducationalOrgSchema(siteData);
    expect(schema.sameAs).toEqual(siteData.sameAs);
  });

  it('omits sameAs when no social profiles are provided', () => {
    const schema = buildEducationalOrgSchema({ ...siteData, sameAs: [] });
    expect(schema.sameAs).toBeUndefined();
  });
});
