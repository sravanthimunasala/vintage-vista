/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: "Denim Jackets" | "Retro Tees" | "Oversized Hoodies" | "Vintage Sunglasses" | "Leather Accessories";
  price: number;
  originalPrice: number;
  discount: number; // e.g. 15 for 15% off
  rating: number;
  ratingCount: number;
  image: string;
  images: string[]; // multi-image gallery
  description: string;
  features: string[];
  specifications: Record<string, string>;
  colors: string[]; // hex codes or labels
  sizes?: string[]; // optionally for fashion/accessories
  reviews: Review[];
  stock: number;
  isTrending?: boolean;
  isBestSeller?: boolean;
  flashDealEndTime?: string; // ISO date string if a flash deal
  tag?: string; // e.g. "Limited Stock", "Clearance", "New Year Deal"
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

export interface CartItem {
  id: string; // combination of product.id + selectedColor + selectedSize
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled";

export interface Order {
  id: string;
  items: {
    productName: string;
    image: string;
    quantity: number;
    price: number;
    color: string;
    size: string;
  }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  date: string;
  status: OrderStatus;
  shippingAddress: Address;
  paymentMethod: string;
  tracking: {
    checkpoint: string;
    date: string;
    status: string;
  }[];
}

export interface Address {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  isDefault?: boolean;
}

export interface PaymentCard {
  id: string;
  holderName: string;
  cardNumber: string; // masked, e.g. **** **** **** 4920
  cardType: "visa" | "mastercard" | "amex";
  expiry: string;
  isDefault?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  memberSince: string;
  savedAddresses: Address[];
  savedCards: PaymentCard[];
}

export interface PromoOffer {
  id: string;
  title: string;
  description: string;
  discountBadge: string;
  code: string;
  endsAt: string; // ISO string for countdown
  category: "Denim Jackets" | "Retro Tees" | "Oversized Hoodies" | "Vintage Sunglasses" | "Leather Accessories" | "Clearance" | "Bundle";
  bgGradient: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Orders" | "Shipping" | "Returns" | "Payments" | "Account";
}
