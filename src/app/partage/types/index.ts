// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  count?: number;
  message?: string;
}

// Shop Model
export type ShopStatus = 'active' | 'disabled';

export interface Shop {
  _id: string;
  shopName: string;
  email: string;
  status: ShopStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateShopDto {
  shopName: string;
  email: string;
  password: string;
  status?: ShopStatus;
}

export interface UpdateShopDto {
  shopName?: string;
  email?: string;
  password?: string;
  status?: ShopStatus;
}

// Client Model
export interface Client {
  _id: string;
  shopId: string | Shop;
  fullName: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClientDto {
  shopId: string;
  fullName: string;
  phone: string;
}

export interface UpdateClientDto {
  fullName?: string;
  phone?: string;
}

// User Model (Admin/Driver)
export type UserRole = 'ADMIN' | 'DRIVER';
export type DriverAvailability = 'available' | 'busy' | 'offline';

export interface User {
  _id: string;
  fullName: string;
  email: string;
  role: UserRole;
  status: 'active' | 'disabled';
  driverProfile?: {
    availability: DriverAvailability;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserDto {
  fullName: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  status?: 'active' | 'disabled';
  driverProfile?: {
    availability: DriverAvailability;
  };
}

export interface UpdateUserDto {
  fullName?: string;
  email?: string;
  status?: 'active' | 'disabled';
  driverProfile?: {
    availability: DriverAvailability;
  };
}

// Vehicle Model
export interface Vehicle {
  _id: string;
  plateNumber: string;
  type: string;
  status: 'active' | 'inactive';
  assignedDriverUserId?: string | User;
  createdAt: string;
  updatedAt: string;
}

export interface CreateVehicleDto {
  plateNumber: string;
  type: string;
  status?: 'active' | 'inactive';
  assignedDriverUserId?: string;
}

export interface UpdateVehicleDto {
  plateNumber?: string;
  type?: string;
  status?: 'active' | 'inactive';
  assignedDriverUserId?: string;
}

// Colis Model
export type ColisStatus =
  | 'demande'
  | 'affecte'
  | 'ramasse'
  | 'en_route'
  | 'livre'
  | 'echec'
  | 'annule';

// Status labels (French)
export const COLIS_STATUS_LABELS: Record<ColisStatus, string> = {
  demande: 'Demande',
  affecte: 'Affecté',
  ramasse: 'Ramassé',
  en_route: 'En route',
  livre: 'Livré',
  echec: 'Échec',
  annule: 'Annulé',
};

export interface ColisAddress {
  address: string;
  contactName: string;
  contactPhone: string;
}

export interface ColisPackage {
  weight: number;
}

export interface Colis {
  _id: string;
  shopId: string | Shop;
  clientId: string | Client;
  pickup: ColisAddress;
  dropoff: ColisAddress;
  package: ColisPackage;
  assignedDriverUserId?: string | User;
  assignedByAdminUserId?: string | User;
  status: ColisStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateColisDto {
  shopId: string;
  clientId: string;
  pickup: ColisAddress;
  dropoff: ColisAddress;
  package: ColisPackage;
}

export interface UpdateColisDto {
  pickup?: ColisAddress;
  dropoff?: ColisAddress;
  package?: ColisPackage;
}

export interface AssignDriverDto {
  driverId: string;
  adminId: string;
}

export interface UpdateColisStatusDto {
  status: ColisStatus;
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: User | Shop;
    token: string;
    role: 'SHOP' | 'ADMIN' | 'DRIVER';
  };
}

// Query params
export interface ColisQueryParams {
  shopId?: string;
  status?: ColisStatus;
  driverId?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface ClientQueryParams {
  shopId?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface UserQueryParams {
  role?: UserRole;
  status?: 'active' | 'disabled';
  search?: string;
  page?: number;
  limit?: number;
}
