import { Customer, Driver, User, Trip, ActivationPayment, Complaint } from '../types';

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'cust1',
    role: 'CUSTOMER',
    fullName: 'Ana Pérez',
    idNumber: '12345678',
    email: 'ana.perez@email.com',
    password: '123',
    phone: '3101234567',
    whatsapp: '3101234567',
    address: 'Calle 10 # 5-5, Yopal',
    profilePictureUrl: `https://picsum.photos/seed/ana/200`,
    idPictureUrl: '#',
    isBlocked: false,
    verificationStatus: 'APPROVED',
  },
];

export const MOCK_DRIVERS: Driver[] = [
  {
    id: 'driver1',
    role: 'DRIVER',
    fullName: 'Carlos Rodriguez',
    idNumber: '87654321',
    email: 'carlos.rodriguez@email.com',
    password: '123',
    phone: '3207654321',
    whatsapp: '3207654321',
    address: 'Carrera 20 # 15-1, Yopal',
    profilePictureUrl: `https://picsum.photos/seed/carlos/200`,
    idPictureUrl: '#',
    vehicleType: 'CAR',
    vehicleMake: 'Renault',
    vehicleModel: 'Logan',
    licensePlate: 'FOS123',
    soatUrl: '#',
    techReviewUrl: '#',
    licenseUrl: '#',
    vehiclePictureUrl: 'https://i.ytimg.com/vi/W-Xlju5Hj8E/maxresdefault.jpg',
    isVerified: false,
    verificationStatus: 'PENDING',
    isActive: false,
    activeUntil: null,
    paymentMethods: ['NEQUI', 'DAVIPLATA'],
    isBlocked: false,
    ratings: [],
    isThrottled: false,
  },
];

export const MOCK_ADMIN: User = {
    id: 'admin1',
    role: 'ADMIN',
    fullName: 'Admin CasanareGo',
    idNumber: '00000000',
    email: 'admin@casanarego.com',
    password: '123',
    phone: '3000000000',
    whatsapp: '3000000000',
    address: 'Admin Office, Yopal',
    profilePictureUrl: `https://picsum.photos/seed/admin/200`,
    idPictureUrl: '#',
    isBlocked: false,
};

export const MOCK_USERS: User[] = [ ...MOCK_CUSTOMERS, ...MOCK_DRIVERS, MOCK_ADMIN ];

export const MOCK_TRIPS: Trip[] = [];

export const MOCK_ACTIVATION_PAYMENTS: ActivationPayment[] = [];

export const MOCK_COMPLAINTS: Complaint[] = [];