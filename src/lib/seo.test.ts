import { describe, it, expect } from 'vitest';
import { buildMeta } from './seo';

const defaults = {
  siteName: 'Sri Veniyammaal School',
  titleTemplate: '%s | Sri Veniyammaal School',
  defaultTitle: 'Sri Veniyammaal Matric Hr. Sec. School',
  defaultDescription: 'Nurturing Excellence, Building Character.',
  siteUrl: 'https://sriveniyammaal.edu.in',
  ogImage: '/og-image.jpg',
  twitterHandle: '@sriveniyammaal',
};

describe('buildMeta', () => {
  it('uses defaults when no page overrides are given', () => {
    const meta = buildMeta({ pathname: '/' }, defaults);
    expect(meta.title).toBe('Sri Veniyammaal Matric Hr. Sec. School');
    expect(meta.description).toBe('Nurturing Excellence, Building Character.');
    expect(meta.canonical).toBe('https://sriveniyammaal.edu.in/');
    expect(meta.og.image).toBe('https://sriveniyammaal.edu.in/og-image.jpg');
  });

  it('applies the title template to a page-specific title', () => {
    const meta = buildMeta({ pathname: '/about', title: 'About Us' }, defaults);
    expect(meta.title).toBe('About Us | Sri Veniyammaal School');
  });

  it('computes canonical URL from pathname', () => {
    const meta = buildMeta({ pathname: '/admissions' }, defaults);
    expect(meta.canonical).toBe('https://sriveniyammaal.edu.in/admissions');
  });

  it('strips trailing slash from non-root canonicals', () => {
    const meta = buildMeta({ pathname: '/about/' }, defaults);
    expect(meta.canonical).toBe('https://sriveniyammaal.edu.in/about');
  });

  it('includes open graph and twitter card blocks', () => {
    const meta = buildMeta(
      { pathname: '/gallery', title: 'Gallery', description: 'Campus photos' },
      defaults,
    );
    expect(meta.og.title).toBe('Gallery | Sri Veniyammaal School');
    expect(meta.og.description).toBe('Campus photos');
    expect(meta.og.type).toBe('website');
    expect(meta.twitter.card).toBe('summary_large_image');
    expect(meta.twitter.site).toBe('@sriveniyammaal');
  });
});
