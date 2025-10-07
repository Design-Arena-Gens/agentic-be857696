export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 99.99,
    description: 'High-quality wireless headphones with noise cancellation.',
    image: 'https://placehold.co/600x400/EEE/31343C',
  },
  {
    id: 2,
    name: 'Smartwatch',
    price: 199.99,
    description: 'Stay connected with this stylish smartwatch.',
    image: 'https://placehold.co/600x400/EEE/31343C',
  },
  {
    id: 3,
    name: 'Coffee Maker',
    price: 49.99,
    description: 'Brew the perfect cup of coffee every morning.',
    image: 'https://placehold.co/600x400/EEE/31343C',
  },
  {
    id: 4,
    name: 'Running Shoes',
    price: 79.99,
    description: 'Comfortable and durable running shoes for all terrains.',
    image: 'https://placehold.co/600x400/EEE/31343C',
  },
  {
    id: 5,
    name: 'Backpack',
    price: 39.99,
    description: 'A spacious and stylish backpack for all your needs.',
    image: 'https://placehold.co/600x400/EEE/31343C',
  },
  {
    id: 6,
    name: 'Sunglasses',
    price: 29.99,
    description: 'Protect your eyes from the sun with these trendy sunglasses.',
    image: 'https://placehold.co/600x400/EEE/31343C',
  },
];
