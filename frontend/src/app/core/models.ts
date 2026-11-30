export type ProductCategory = 'BULK' | 'WEFT' | 'CLOSURE' | 'FRONTAL' | 'WIG';

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  texture: string;
  origin: string;
  lengths: string;
  colors: string;
  minOrder: string;
  description: string;
  image: string;
  featured: boolean;
  highlights: string[];
}

export interface EnquiryRequest {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  country: string;
  productInterest?: string;
  quantity?: string;
  message: string;
  website?: string;
}

export interface EnquiryResponse {
  reference: string;
  receivedAt: string;
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  BULK: 'Bulk Hair',
  WEFT: 'Wefts',
  CLOSURE: 'Closures',
  FRONTAL: 'Frontals',
  WIG: 'Wigs',
};
