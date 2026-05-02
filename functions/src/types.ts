import { Timestamp, GeoPoint } from 'firebase-admin/firestore';

export type UserRole = 'agriculteur' | 'expert' | 'vétérinaire' | 'transporteur' | 'consommateur';

export interface UserProfile {
  uid: string;
  phoneNumber: string;
  fullName: string;
  role: UserRole;
  location: {
    region: string;
    city: string;
    coordinates?: GeoPoint;
  };
  createdAt: Timestamp;
  isVerified: boolean;
}

export interface Offer {
  offerId: string;
  sellerId: string;
  productName: string;
  category: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  status: 'available' | 'sold' | 'expired';
  images?: string[];
  createdAt: Timestamp;
}

export interface Sale {
  saleId: string;
  offerId: string;
  buyerId: string;
  sellerId: string;
  totalAmount: number;
  commissionAmount: number;
  producerAmount: number;
  status: 'pending' | 'paid' | 'confirmed' | 'delivered';
  paymentMethod: 'tmoney' | 'flooz' | 'cash';
  createdAt: Timestamp;
}

export interface Transaction {
  transactionId: string;
  type: 'payment_in' | 'payout_out';
  method: 'tmoney' | 'flooz';
  amount: number;
  phoneNumber: string;
  status: 'initiated' | 'success' | 'failed';
  providerReference?: string;
  saleId?: string;
  createdAt: Timestamp;
}
