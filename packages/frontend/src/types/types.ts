/**
 * Type definitions for the Woovi Shop application
 */

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'CUSTOMER';
  createdAt?: string;
  updatedAt?: string;
}

// Product types
export interface Product {
  id: string;
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  stock: number;
  category: string;
  slug: string;
  isActive?: boolean;
  inStock: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Cart types
export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  stock: number;
}
