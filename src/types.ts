export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'chicken' | 'burgers' | 'sides' | 'drinks' | 'desserts';
  isBestSeller?: boolean;
  isNew?: boolean;
  calories?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
  customization?: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  avatar: string;
}

export interface Deal {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  expiryDate: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'preparing' | 'delivered';
}

export interface PaymentInfo {
  cardNumber: string;
  expiry: string;
  cvv: string;
  name: string;
}
