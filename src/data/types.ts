export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  model: string;
  shortDescription: string;
  description: string;
  images: Array<{ src: string; alt: string }>;
  specifications: ProductSpecification[];
  features: string[];
  applications: string[];
  powerSource: string;
  relatedProductIds: string[];
  relatedServiceIds: string[];
  featured: boolean;
  published: boolean;
  isIllustrative: boolean;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  customerNeed: string;
  scope: string[];
  process: string[];
  informationToProvide: string[];
  relatedCategoryIds: string[];
  relatedProductIds: string[];
  published: boolean;
  isIllustrative: boolean;
}

export interface Application {
  id: string;
  title: string;
  description: string;
  categoryIds: string[];
  serviceIds: string[];
}
