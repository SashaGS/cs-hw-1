export interface CamperListItem {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  description: string;
  form: string;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: string;
  engine: string;
  amenities: string[];
  coverImage?: string;
  totalReviews: number;
  gallery?: GalleryItem[];
}

export interface CamperListResponse {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  campers: CamperListItem[];
}

export interface FilterValues {
  location: string;
  camperType: string;
  engineType: string;
  transmissionType: string;
}

export interface FiltersResponse {
  forms: string[];
  transmissions: string[];
  engines: string[];
  [key: string]: string[]; // Разрешает любые будущие категории
}

export interface GalleryItem {
  id: string;
  camperId: string;
  thumb: string;
  original: string;
  order: number;
}

export interface CamperReviews {
  id: string;
  camperId: string;
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
}
