'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { sendGTMEvent } from '@next/third-parties/google';
import { EventAction } from '../types/event-action';

export const ScreenViewTracker = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const hash = window.location.hash;
    const search = searchParams.toString();
    const url = `${pathname}${search ? `?${search}` : ''}${hash}`;
    console.info({ url, pathname, search, hash });
    sendGTMEvent({
      event: EventAction.SCREEN_VIEW,
      eventLabel: document.title,
      screenPath: url,
    });
  }, [pathname, searchParams]);

  return null;
};
