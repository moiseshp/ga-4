import { GoogleAnalytics as GoogleAnalyticsNext } from '@next/third-parties/google';
import { GA_MEASUREMENT_ID } from '../config';

export const GoogleAnalytics = () => {
  if (!GA_MEASUREMENT_ID || process.env.NODE_ENV !== 'production') {
    return null;
  }

  return <GoogleAnalyticsNext gaId={GA_MEASUREMENT_ID} />;
};
