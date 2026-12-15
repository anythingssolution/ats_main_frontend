// Full document links keep the marketing pages independent of the homepage scroll timeline.
export const productPaths = ['clinic-management-software', 'krishi-udhar'] as const;
export const customPaths = ['homeopathy-software', 'cinema-management-software', 'inventory-management-software', 'billing-software-development', 'custom-erp-development'] as const;
export const catalogPaths = ['products', ...productPaths, ...customPaths] as const;
export type CatalogPath = typeof catalogPaths[number];
export type DetailPath = Exclude<CatalogPath, 'products'>;
export function isCatalogPath(path: string): path is CatalogPath {
  return catalogPaths.some(slug => slug === path);
}
