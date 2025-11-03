export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  sales: string;
  rating: number;
  shopName: string;
}

export interface Review {
  id: number;
  name: string;
  avatarUrl: string;
  item: string;
  rating: number;
  text: string;
  date: string;
}
