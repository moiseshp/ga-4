/**
 * Helper function to safely push events to the dataLayer.
 * This is the primary way to communicate with Google Tag Manager.
 */
const pushToDataLayer = (payload: object) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push(payload);
  } else {
    if (process.env.NODE_ENV === 'development') {
      console.warn('GTM dataLayer is not available. Events will not be sent.');
    }
  }
};

/**
 * Tracks a screen view event. This is a custom event that GTM will listen for.
 * @param screenPath - The path of the screen being viewed.
 * @param eventLabel - A human-readable name for the screen.
 */
export const trackScreenView = (screenPath: string, eventLabel: string) => {
  pushToDataLayer({
    event: 'screen_view', // This 'event' key is what triggers things in GTM
    screenPath,
    eventLabel,
  });
};

/**
 * Tracks a generic custom event.
 * @param eventName - The name of the event for GTM.
 * @param eventProperties - An object with additional data.
 */
export const trackEvent = (eventName: string, eventProperties: object) => {
  pushToDataLayer({
    event: eventName,
    ...eventProperties,
  });
};

/**
 * Tracks an e-commerce event, including the recommended ecommerce:null reset.
 * @param eventName - The name of the e-commerce event (e.g., 'add_payment_info').
 * @param ecommerceData - The ecommerce object payload.
 */
export const trackEcommerceEvent = (
  eventName: string,
  ecommerceData: object,
) => {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: eventName,
    ecommerce: ecommerceData,
  });
};
