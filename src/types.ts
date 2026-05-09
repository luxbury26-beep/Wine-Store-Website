export interface Product {
  id: string;
  name: string;
  producer: string;
  region: string;
  vintage: string;
  price: number;
  type: 'Red' | 'White' | 'Rosé' | 'Sparkling' | 'Spirit';
  description: string;
  image: string;
  staffPick?: boolean;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  price: number;
  description: string;
}
