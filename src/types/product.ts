export type Gender = 'Men' | 'Women' | 'Unisex';
export type Style = 'Casual' | 'Gym' | 'Party' | 'Formal';

export interface Product {
  _id: string;
  title: string;
  slug: string;
  category: string;
  dressStyle: Gender;
  gender: Gender;
  description: string;
  availableSizes: string[];
  availableColors: string[];
  price: number;
  oldPrice: number | null;
  rating: number;
  mainImage: string;
  otherImages: string[];
  isNewProduct: boolean;
  soldCount: number;
  isActive: boolean;
  brand: string | { _id: string; name: string; slug: string; logo: string };
}
