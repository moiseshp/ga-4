import { GoogleTagManager as GoogleTagManagerNext } from '@next/third-parties/google';
import { GTM_ID } from '../config';

export const GoogleTagManager = () => {
  if (!GTM_ID || process.env.NODE_ENV !== 'production') {
    return null;
  }

  return <GoogleTagManagerNext gtmId={GTM_ID} />;
};
