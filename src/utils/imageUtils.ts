/**
 * Utility functions for handling product images
 */

// Cache version - increment this when you need to bust cache globally
const CACHE_VERSION = '1';

/**
 * Get stable image URL with cache control
 * Uses a stable cache version instead of timestamp to prevent infinite reloads
 */
export const getCacheBustedImageUrl = (url: string): string => {
  if (!url) return '';
  
  try {
    const urlObj = new URL(url);
    // Use stable cache version instead of Date.now()
    urlObj.searchParams.set('v', CACHE_VERSION);
    return urlObj.toString();
  } catch {
    // If URL parsing fails, use simple approach
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}v=${CACHE_VERSION}`;
  }
};

/**
 * Get optimized image URL with cache control
 */
export const getOptimizedImageUrl = (url: string, options?: {
  width?: number;
  height?: number;
  quality?: number;
}): string => {
  if (!url) return '';
  
  try {
    const urlObj = new URL(url);
    
    // Use stable cache version
    urlObj.searchParams.set('v', CACHE_VERSION);
    
    // Add optimization parameters if supported
    if (options?.width) {
      urlObj.searchParams.set('width', options.width.toString());
    }
    if (options?.height) {
      urlObj.searchParams.set('height', options.height.toString());
    }
    if (options?.quality) {
      urlObj.searchParams.set('quality', options.quality.toString());
    }
    
    return urlObj.toString();
  } catch {
    return getCacheBustedImageUrl(url);
  }
};

/**
 * Preload image to ensure it's loaded before display
 */
export const preloadImage = (url: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    img.src = url;
  });
};

/**
 * Get fallback SVG data URL for broken images
 */
export const getFallbackImageUrl = (text: string = 'No Image'): string => {
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23f3f4f6' width='400' height='400'/%3E%3Ctext fill='%239ca3af' font-family='Arial' font-size='20' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3E${encodeURIComponent(text)}%3C/text%3E%3C/svg%3E`;
};
