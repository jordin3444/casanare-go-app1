
import { PaymentMethod } from './types';

export const FARES = {
  INTRA_MUNICIPAL_MIN: 5000,
  INTRA_MUNICIPAL_MAX: 15000,
  INTER_MUNICIPAL_MIN: 15000,
  INTER_MUNICIPAL_MAX: 25000,
};

export const DAILY_FEE = 30000;
export const ACTIVE_DURATION_MS = 24 * 60 * 60 * 1000;

export const PAYMENT_METHOD_DETAILS: Record<PaymentMethod, { name: string; icon: string }> = {
  NEQUI: { name: 'Nequi', icon: 'https://seeklogo.com/images/N/nequi-logo-5043430722-seeklogo.com.png' },
  DAVIPLATA: { name: 'Daviplata', icon: 'https://seeklogo.com/images/D/daviplata-logo-5282543389-seeklogo.com.png' },
  LITTIO: { name: 'Littio', icon: 'https://play-lh.googleusercontent.com/s4-hYEYwZ_sC6tQ4jRzvb5gKRiTylvzt-lAFhnpQBOI2b0aRtV3SGCVolz-PTWy2aQ' },
  GLOBAL66: { name: 'Global66', icon: 'https://www.global66.com/blog/wp-content/uploads/2022/02/cropped-favicon-32x32.png' },
};