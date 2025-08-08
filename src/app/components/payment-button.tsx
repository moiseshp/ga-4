'use client';

import { EventAction } from '@/lib/google-analytics/types';
import { trackEcommerceEvent } from '@/lib/google-analytics/events';

export const PaymentButton = () => {
  const handlePayment = () => {
    trackEcommerceEvent('add_payment_info', {
      currency: 'PEN',
      value: 25.0,
      //... otros datos de ecommerce
    });
  };

  return <button onClick={handlePayment}>Sign Up Now</button>;
};
