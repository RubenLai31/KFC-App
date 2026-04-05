import { MenuItem, Review, Deal } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'c1',
    name: 'Zesty Crunch Bucket',
    description: '8 pieces of our signature zesty crispy chicken, perfect for sharing.',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c8d08f58?auto=format&fit=crop&w=800&q=80',
    category: 'chicken',
    isBestSeller: true,
    calories: 1200
  },
  {
    id: 'c2',
    name: 'Spicy Wing Box',
    description: '12 hot and spicy wings with our secret dipping sauce.',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80',
    category: 'chicken',
    calories: 850
  },
  {
    id: 'b1',
    name: 'The Mega Crunch Burger',
    description: 'Double crispy fillet, cheese, lettuce, and our special crunch sauce.',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    category: 'burgers',
    isBestSeller: true,
    calories: 750
  },
  {
    id: 'b2',
    name: 'Classic Fillet Burger',
    description: 'Original recipe fillet with mayo and fresh lettuce.',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    category: 'burgers',
    calories: 550
  },
  {
    id: 's1',
    name: 'Golden Fries',
    description: 'Crispy, golden, and perfectly salted.',
    price: 2.99,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    category: 'sides',
    calories: 320
  },
  {
    id: 's2',
    name: 'Creamy Coleslaw',
    description: 'Freshly prepared cabbage and carrots in a creamy dressing.',
    price: 2.49,
    image: 'https://images.unsplash.com/photo-1580013759032-c96505e24c1f?auto=format&fit=crop&w=800&q=80',
    category: 'sides',
    calories: 150
  },
  {
    id: 'd1',
    name: 'Iced Cola',
    description: 'Refreshing classic cola served with ice.',
    price: 1.99,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
    category: 'drinks',
    calories: 140
  },
  {
    id: 'd2',
    name: 'Strawberry Milkshake',
    description: 'Thick and creamy milkshake made with real strawberries.',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80',
    category: 'drinks',
    calories: 450
  }
];

export const DEALS: Deal[] = [
  {
    id: 'deal1',
    title: 'Family Feast',
    description: '12pc Chicken + 2 Large Sides + 4 Drinks',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1513185158878-8d8c182b013e?auto=format&fit=crop&w=800&q=80',
    expiryDate: new Date(Date.now() + 86400000 * 2).toISOString()
  },
  {
    id: 'deal2',
    title: 'Lunch Special',
    description: 'Burger + Fries + Drink',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    expiryDate: new Date(Date.now() + 3600000 * 5).toISOString()
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    user: 'Alex Johnson',
    rating: 5,
    comment: 'Best crispy chicken in town! The crunch is real.',
    avatar: 'https://i.pravatar.cc/150?u=alex'
  },
  {
    id: 'r2',
    user: 'Sarah Miller',
    rating: 4,
    comment: 'Fast delivery and the food was still piping hot. Love the burgers!',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  }
];
