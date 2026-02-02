
export interface Product {
  id: string;
  name: string;
  category: 'MacBook' | 'iPhone';
  description: string;
  price: string;
  image: string;
  features: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
  images?: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
