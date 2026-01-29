export interface City {
  id: number;
  name: string;
}

export interface Area {
  id: number;
  name: string;
  is_covered: boolean;
  location_polygon: string;
  cities: City;
}

export interface StoreArea {
  area_id: number;
  same_day_delivery: boolean;
}

export interface Store {
  id: number;
  name: string;
  description: string;
  store_type: string;
  same_day_delivery: boolean;
  delivery_charges: number;
  min_order_value: number;
  free_delivery_threshold: number;
  store_areas: StoreArea[];
  slug: string;
}

export interface ProductImage {
  id: string;
  alt: string;
  src: string;
  type: string;
  width: number;
  height: number;
  sort_order: number;
}

export interface Category {
  id: number | null;
  name: string | null;
  parent_id: number | null;
}

export interface Brand {
  id: number | null;
  name: string | null;
}

export interface Product {
  id: number;
  store_id: number;
  title: string;
  description: string | null;
  price: number;
  images: ProductImage[];
  category_chain: Category[];
  brand: Brand;
  review_count: number;
  average_rating: number;
  effective_stock: number;
  is_less_than_10: boolean;
  in_stock: boolean;
}

export interface ProductResponse {
  data: Product[];
  count: number;
}
