export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function isGA4Enabled() {
  return GA_MEASUREMENT_ID && process.env.NODE_ENV === 'production';
}

export function isGTMEnabled() {
  return GTM_ID && process.env.NODE_ENV === 'production';
}
