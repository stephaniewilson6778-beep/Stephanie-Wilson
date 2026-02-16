
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'Electronics' | 'Apparel' | 'Home' | 'Lifestyle';
  image: string;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
