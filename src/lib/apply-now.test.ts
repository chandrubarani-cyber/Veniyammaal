import { describe, it, expect } from 'vitest';
import { resolveApplyNowHref } from './apply-now';

describe('resolveApplyNowHref', () => {
  it('returns an in-page anchor when on a route that renders the admissions section', () => {
    expect(resolveApplyNowHref('/')).toBe('#admissions');
    expect(resolveApplyNowHref('/admissions')).toBe('#application-form');
  });

  it('returns a cross-page link for routes without the admissions section', () => {
    expect(resolveApplyNowHref('/about')).toBe('/admissions#application-form');
    expect(resolveApplyNowHref('/leadership')).toBe('/admissions#application-form');
    expect(resolveApplyNowHref('/gallery')).toBe('/admissions#application-form');
    expect(resolveApplyNowHref('/contact')).toBe('/admissions#application-form');
  });

  it('normalizes trailing slashes', () => {
    expect(resolveApplyNowHref('/about/')).toBe('/admissions#application-form');
    expect(resolveApplyNowHref('/admissions/')).toBe('#application-form');
  });

  it('falls back to the cross-page link for unknown routes', () => {
    expect(resolveApplyNowHref('/does-not-exist')).toBe('/admissions#application-form');
  });
});
