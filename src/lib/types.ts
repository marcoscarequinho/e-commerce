export type Category = {
  slug: string;
  name: string;
  icon: string;
  description: string;
};

export type Brand = {
  slug: string;
  name: string;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  originalPrice?: number;
  installments: number;
  images: string[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  stock: number;
  colors?: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isFlashDeal?: boolean;
  flashDealEndsAt?: string;
  shortDescription: string;
  description: string;
  specs: { label: string; value: string }[];
  freeShipping?: boolean;
};

export type CartItem = {
  productId: string;
  quantity: number;
};
