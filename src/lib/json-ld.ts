export interface OrgSchemaInput {
  name: string;
  url: string;
  logo: string;
  telephone: string;
  email: string;
  address: {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  sameAs: string[];
}

export interface EducationalOrgSchema {
  '@context': 'https://schema.org';
  '@type': 'EducationalOrganization';
  name: string;
  url: string;
  logo: string;
  telephone: string;
  email: string;
  address: {
    '@type': 'PostalAddress';
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo: {
    '@type': 'GeoCoordinates';
    latitude: number;
    longitude: number;
  };
  sameAs?: string[];
}

export const buildEducationalOrgSchema = (input: OrgSchemaInput): EducationalOrgSchema => {
  const schema: EducationalOrgSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: input.name,
    url: input.url,
    logo: input.logo,
    telephone: input.telephone,
    email: input.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: input.address.street,
      addressLocality: input.address.locality,
      addressRegion: input.address.region,
      postalCode: input.address.postalCode,
      addressCountry: input.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: input.geo.latitude,
      longitude: input.geo.longitude,
    },
  };
  if (input.sameAs.length > 0) {
    schema.sameAs = input.sameAs;
  }
  return schema;
};
