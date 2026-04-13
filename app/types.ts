export type Category = 'Food & Restaurants' | 'Products';

export interface Entry {
  id: string;
  name: string;
  category: Category;
  experience: string;
  tip: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
}
