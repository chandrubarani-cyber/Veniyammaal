export interface SEODefaults {
  siteName: string;
  titleTemplate: string;
  defaultTitle: string;
  defaultDescription: string;
  siteUrl: string;
  ogImage: string;
  twitterHandle: string;
}

export interface PageMetaInput {
  pathname: string;
  title?: string;
  description?: string;
  image?: string;
}

export interface ResolvedMeta {
  title: string;
  description: string;
  canonical: string;
  og: {
    title: string;
    description: string;
    url: string;
    image: string;
    type: 'website';
    siteName: string;
  };
  twitter: {
    card: 'summary_large_image';
    site: string;
    title: string;
    description: string;
    image: string;
  };
}

const stripTrailingSlash = (path: string): string => {
  if (path === '/') return '/';
  return path.replace(/\/+$/, '');
};

const absoluteUrl = (siteUrl: string, pathOrUrl: string): string => {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const base = siteUrl.replace(/\/+$/, '');
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${path}`;
};

export const buildMeta = (input: PageMetaInput, defaults: SEODefaults): ResolvedMeta => {
  const rawTitle = input.title ?? defaults.defaultTitle;
  const title = input.title
    ? defaults.titleTemplate.replace('%s', rawTitle)
    : defaults.defaultTitle;
  const description = input.description ?? defaults.defaultDescription;
  const pathname = stripTrailingSlash(input.pathname);
  const canonical = absoluteUrl(defaults.siteUrl, pathname === '/' ? '/' : pathname);
  const image = absoluteUrl(defaults.siteUrl, input.image ?? defaults.ogImage);

  return {
    title,
    description,
    canonical,
    og: {
      title,
      description,
      url: canonical,
      image,
      type: 'website',
      siteName: defaults.siteName,
    },
    twitter: {
      card: 'summary_large_image',
      site: defaults.twitterHandle,
      title,
      description,
      image,
    },
  };
};
