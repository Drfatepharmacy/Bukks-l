export type Role = 'STUDENT' | 'VENDOR' | 'FARMER' | 'RIDER' | 'ADMIN';
export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  walletBalance: number;
}
export type OrderStatus = 'PENDING' | 'ACCEPTED' | 'PREPARING' | 'RIDER_ASSIGNED' | 'PICKED_UP' | 'EN_ROUTE' | 'DELIVERED' | 'COMPLETED' | 'CANCELLED';
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  vendorId: string;
}
export type HealthTipCategory = 'nutrition' | 'hydration' | 'exercise' | 'mental';
export interface HealthTip {
  id: string;
  category: HealthTipCategory;
  tip: string;
  active: boolean;
}
