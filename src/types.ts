export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  cuisines: string[];
  costForTwo: number;
  offer?: string;
  menu: MenuItem[];
}

export interface CartItem extends MenuItem {
  quantity: number;
  restaurantId: string;
}

export type Page = 'home' | 'listing' | 'detail' | 'cart' | 'auth' | 'confirmation' | 'profile' | 'payment' | 'order-success';

export interface User {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt?: Date;
}
