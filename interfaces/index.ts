export interface Review {
  name: string;
  avatar: string;
  rating: number;
  comment: string;
}

export interface PropertyProps {
  name: string;
  image: string;
  images?: string[];
  description: string;
  category: string[];
  rating: number;
  price: number;
  address: {
    city: string;
    country: string;
  };
  reviews: Review[]; // <-- add this
}
