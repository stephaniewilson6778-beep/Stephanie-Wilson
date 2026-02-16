
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Nebula Wireless Headphones",
    description: "Experience sound like never before with active noise cancellation and 40-hour battery life.",
    price: 299.99,
    category: "Electronics",
    image: "https://picsum.photos/seed/headphones/600/600",
    rating: 4.8,
    reviews: 1240
  },
  {
    id: 2,
    name: "Ceramic Minimalist Vase",
    description: "Handcrafted white ceramic vase that adds a touch of elegance to any modern living space.",
    price: 45.00,
    category: "Home",
    image: "https://picsum.photos/seed/vase/600/600",
    rating: 4.5,
    reviews: 89
  },
  {
    id: 3,
    name: "Oceanic Chronograph Watch",
    description: "Water-resistant up to 100m, featuring a deep blue dial and stainless steel strap.",
    price: 189.50,
    category: "Lifestyle",
    image: "https://picsum.photos/seed/watch/600/600",
    rating: 4.7,
    reviews: 432
  },
  {
    id: 4,
    name: "Cotton Linen Overshirt",
    description: "Breathable, high-quality linen blend perfect for layering in any season.",
    price: 65.00,
    category: "Apparel",
    image: "https://picsum.photos/seed/shirt/600/600",
    rating: 4.3,
    reviews: 215
  },
  {
    id: 5,
    name: "Smart Ambient Lamp",
    description: "Voice-controlled RGB lamp with millions of colors and customizable patterns.",
    price: 89.99,
    category: "Electronics",
    image: "https://picsum.photos/seed/lamp/600/600",
    rating: 4.6,
    reviews: 567
  },
  {
    id: 6,
    name: "Suede Chelsea Boots",
    description: "Premium Italian suede boots with a flexible sole for all-day comfort.",
    price: 150.00,
    category: "Apparel",
    image: "https://picsum.photos/seed/boots/600/600",
    rating: 4.9,
    reviews: 120
  },
  {
    id: 7,
    name: "Bamboo Desktop Organizer",
    description: "Eco-friendly bamboo organizer to keep your workspace clutter-free and stylish.",
    price: 34.99,
    category: "Home",
    image: "https://picsum.photos/seed/desk/600/600",
    rating: 4.4,
    reviews: 95
  },
  {
    id: 8,
    name: "Portable Espresso Maker",
    description: "Compact hand-powered espresso machine for the ultimate coffee on the go.",
    price: 79.00,
    category: "Lifestyle",
    image: "https://picsum.photos/seed/coffee/600/600",
    rating: 4.7,
    reviews: 310
  }
];

export const CATEGORIES = ['All', 'Electronics', 'Apparel', 'Home', 'Lifestyle'];
