// Category data and types
export const categories = ["All", "Hoodies", "Tees", "Outerwear", "Accessories"] as const;
export type Category = (typeof categories)[number];
export type ProductCategory = Exclude<Category, "All">;

// Product color
export interface ProductColor {
  name: string;
  hex: string;
}

// Product interface
export interface Product {
    id: string;
    name: string;
    description: string;
    category: ProductCategory;
    price: number;
    originalPrice?: number;
    discount?: string;
    rating: number;
    reviews: number;
    image: string;
    isNew?: boolean;
    colors: ProductColor[];
    sizes: string[];
}
