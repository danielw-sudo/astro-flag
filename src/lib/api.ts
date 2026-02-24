import { SITE_CONFIG } from '../config';
import type { Site, SitesResponse, GalleryItem, PayloadListResponse } from './types';

const { baseUrl, endpoints } = SITE_CONFIG.api;

/** Resolve a media URL — prepends API base if the path is relative */
export function mediaUrl(path: string | undefined | null): string | undefined {
  if (!path) return undefined;
  if (path.startsWith('http')) return path;
  return `${baseUrl}${path}`;
}

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText} — ${url}`);
  }
  return res.json() as Promise<T>;
}

/** Fetch featured directory sites (uses custom endpoint) */
export async function fetchFeaturedSites(): Promise<Site[]> {
  const url = `${baseUrl}${endpoints.sites}?featured=true&limit=4`;
  const data = await fetchJSON<SitesResponse>(url);
  return data.sites;
}

/** Fetch featured gallery items (uses Payload REST API) */
export async function fetchFeaturedGalleries(): Promise<GalleryItem[]> {
  const url = `${baseUrl}${endpoints.galleries}?depth=1&where[_status][equals]=published&where[featured][equals]=true&limit=4&sort=order`;
  const data = await fetchJSON<PayloadListResponse<GalleryItem>>(url);
  return data.docs;
}

/** Get display image URL for a gallery item: coverImage → externalImageUrl → undefined */
export function getGalleryImageUrl(item: GalleryItem): string | undefined {
  if (item.coverImage) {
    const medium = item.coverImage.sizes?.medium?.url;
    return mediaUrl(medium || item.coverImage.url);
  }
  return item.externalImageUrl || undefined;
}
