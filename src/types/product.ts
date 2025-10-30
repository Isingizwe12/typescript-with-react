// Enum for category types

export enum Category {
  SMARTPHONES = "Smartphones",
  LAPTOPS = "Laptops",
  FRAGRANCES = "Fragrances",
  SKINCARE = "Skincare",
}

export interface Product {
  id: number;
  title: string;
  description?: string; // optional
  price: number;
  category: Category;
  thumbnail: string;
  rating: string;
}
export type FetchStatus = "idle" | "loading" | "success" | "error";
