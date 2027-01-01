const ROUTES_WITH_ADMISSIONS = new Set(['/', '/admissions']);

const normalize = (path: string): string => {
  if (path === '/') return '/';
  return path.replace(/\/+$/, '');
};

export const resolveApplyNowHref = (currentPath: string): string => {
  const path = normalize(currentPath);
  if (!ROUTES_WITH_ADMISSIONS.has(path)) {
    return '/admissions#application-form';
  }
  return path === '/admissions' ? '#application-form' : '#admissions';
};
