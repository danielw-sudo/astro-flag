/* --- Shared --- */

export interface MediaImage {
  id: number;
  url: string;
  alt?: string;
  filename?: string;
  sizes?: Record<string, { url?: string; width?: number; height?: number }>;
}

/* --- Directory (Sites) --- */

export interface Category {
  id: number;
  title: string;
  slug: string;
}

export interface SiteTag {
  id: number;
  tag: string;
}

export interface Site {
  id: number;
  title: string;
  slug: string;
  url: string;
  shortDesc?: string;
  coverImage?: MediaImage | null;
  thumbnailImage?: MediaImage | null;
  category?: Category | null;
  featured?: boolean;
  tags?: SiteTag[];
}

export interface SitesResponse {
  sites: Site[];
  totalDocs: number;
}

/* --- Gallery --- */

export interface Style {
  id: number;
  title: string;
  slug: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  slug: string;
  shortDesc?: string;
  coverImage?: MediaImage | null;
  externalImageUrl?: string;
  styles?: Style[];
  featured?: boolean;
}

export interface PayloadListResponse<T> {
  docs: T[];
  totalDocs: number;
  totalPages: number;
  page: number;
}
