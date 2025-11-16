export type UserRole = 'CUSTOMER' | 'DRIVER' | 'ADMIN';
export type VehicleType = 'CAR' | 'MOTORCYCLE';
export type ServiceType = 'TRIP' | 'DELIVERY' | 'ERRAND';
export type TripStatus = 'SEARCHING' | 'ACCEPTED' | 'SHOPPING' | 'AWAITING_PAYMENT_CONFIRMATION' | 'PICKED_UP' | 'COMPLETED' | 'CANCELLED';
export type PaymentMethod = 'NEQUI' | 'DAVIPLATA' | 'LITTIO' | 'GLOBAL66';
export type ActivationPaymentStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type VerificationStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type ComplaintReason = 'OVERCHARGED' | 'DISRESPECTFUL' | 'EMERGENCY' | 'INCOMPLETE_ROUTE';
export type TripType = 'INTRA_MUNICIPAL' | 'INTER_MUNICIPAL';

export interface BaseUser {
  id: string;
  fullName: string;
  idNumber: string;
  email: string;
  password?: string;
  phone: string;
  whatsapp: string;
  address: string;
  profilePictureUrl: string;
  idPictureUrl: string;
  isBlocked: boolean;
}

export interface Customer extends BaseUser {
  role: 'CUSTOMER';
  verificationStatus: VerificationStatus;
  verificationRejectionReason?: string;
}

export interface Driver extends BaseUser {
  role: 'DRIVER';
  vehicleType: VehicleType;
  vehicleMake: string;
  vehicleModel: string;
  licensePlate: string;
  soatUrl: string;
  techReviewUrl: string;
  licenseUrl: string;
  vehiclePictureUrl: string;
  isVerified: boolean; // Retained for compatibility, but verificationStatus is primary
  verificationStatus: VerificationStatus;
  verificationRejectionReason?: string;
  isActive: boolean;
  activeUntil: number | null;
  paymentMethods: PaymentMethod[];
  ratings: { tripId: string; score: number }[];
  isThrottled: boolean;
}

export type User = Customer | Driver | (BaseUser & { role: 'ADMIN' });

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface Complaint {
    id: string;
    tripId: string;
    customerId: string;
    driverId: string;
    reason: ComplaintReason;
    timestamp: number;
    details?: string;
    emergencyLocation?: { lat: number; lng: number; };
}

export interface Trip {
  id: string;
  customerId: string;
  driverId: string | null;
  serviceType: ServiceType;
  tripType: TripType;
  pickupAddress: string;
  destinationAddress: string;
  fare: number;
  status: TripStatus;
  createdAt: number;
  acceptedAt?: number;
  pickedUpAt?: number;
  completedAt?: number;
  chat: Message[];
  rating?: number;
  pendingComplaintReason?: ComplaintReason;
  selectedPaymentMethod?: PaymentMethod;
  driverCurrentLocation?: { lat: number; lng: number; };
  // Errand specific fields
  errandDetails?: string;
  errandVoucherUrl?: string;
  errandCost?: number;
}

export interface ActivationPayment {
  id: string;
  driverId: string;
  amount: number;
  timestamp: number;
  status: ActivationPaymentStatus;
  paymentMethod: PaymentMethod;
  voucherUrl: string;
  rejectionReason?: string;
}


export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'error';
}