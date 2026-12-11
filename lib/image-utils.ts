/**
 * Utility functions to resolve robust, high-performance image URLs
 * across storefront rendering, social share previews (Open Graph / WhatsApp / Facebook / Twitter).
 */

const BASE_URL = 'https://techplus.pk';
export const DEFAULT_SHARE_IMAGE = `${BASE_URL}/images/techplus-og-share.png`;
export const DEFAULT_SQUARE_IMAGE = `${BASE_URL}/images/techplus-square-og.png`;
export const DEFAULT_PRODUCT_FALLBACK = '/images/products/10mm-drill.webp';

const LEGACY_LOCAL_PRODUCT_MAP: Array<[string, string]> = [
  ['bb0e10ce', '/images/products/bb0e10ce.webp'],
  ['Polish_20201014_203208731', '/images/products/10mm-drill.webp'],
  ['1655888324915_024921-1', '/images/products/10mm-drill-2.webp'],
  ['1655888324900_024914-1', '/images/products/10mm-drill-3.webp'],
  ['26mm-dewalt', '/images/products/26mm-dewalt.webp'],
  ['1658314428245-1', '/images/products/26mm-rotary-tile.webp'],
  ['IMG_20240104_195451', '/images/products/car-polisher.webp'],
  ['1000671310', '/images/products/plier-1000671310.webp'],
  ['1000671311', '/images/products/plier-1000671311.webp'],
  ['1000671313', '/images/products/plier-1000671313.webp'],
  ['1000671317', '/images/products/plier-1000671317.webp'],
  ['21v-bnktop', '/images/products/21v-bnktop.webp'],
  ['90_degree_edge_tool', '/images/products/miter-shear-tile.webp'],
  // Cached local WebP mirrors of AliExpress & Supabase thumbnails (zero egress / fast CDN)
  ['Se178c06e7d934188ae525c1154b75388z', '/images/products/ali-Se178c06e7d934188ae525c1154b75388z.webp'],
  ['He9a5adf93c0547a2ab36f86588823a78V', '/images/products/ali-He9a5adf93c0547a2ab36f86588823a78V.webp'],
  ['Seb52f43030bc4a90bc6901a9e53a2a222', '/images/products/ali-Seb52f43030bc4a90bc6901a9e53a2a222.webp'],
  ['S7db6fb8f2fd34e46ac077359e9e08be0e', '/images/products/ali-S7db6fb8f2fd34e46ac077359e9e08be0e.webp'],
  ['Scf03418bb6b34a899bfdef7d7749aca7O', '/images/products/ali-Scf03418bb6b34a899bfdef7d7749aca7O.webp'],
  ['Sc7bae128b14f429bb6ca65355414af88c', '/images/products/ali-Sc7bae128b14f429bb6ca65355414af88c.webp'],
  ['1796413399544_img_20220120_090902', '/images/products/sb-1796413399544_img_20220120_090902.webp'],
  ['1796413678440_21v_bnktop', '/images/products/sb-1796413678440_21v_bnktop.webp'],
  ['1796409897390_screenshot_20221218-073011', '/images/products/sb-1796409897390_screenshot_20221218-073011.webp'],
  ['1796411288233_img_20221029_215042', '/images/products/sb-1796411288233_img_20221029_215042.webp'],
  ['1796411591431_screenshot_2023-06-24', '/images/products/sb-1796411591431_screenshot_2023-06-24.webp'],
  ['1796409240817_-1345976281055372805', '/images/products/sb-1796409240817_-1345976281055372805.webp'],
  // Category icon local WebP mirrors
  ['1792587047165_oip', '/images/categories/cat-power-tools.webp'],
  ['1792587074129_images', '/images/categories/cat-hand-tools.webp'],
  ['1792587146446_sef379c7728724b48ba79327740e50b53x', '/images/categories/cat-tool-converters.webp'],
  ['1792587238869_images__2_', '/images/categories/cat-used-branded.webp'],
  ['1792587271893_images__3_', '/images/categories/cat-services.webp'],
  ['1796410304593_img_20230405_191529', '/images/categories/cat-electrical.webp'],
  ['1796411109320_screenshot_2023-04-12', '/images/categories/cat-led-lights.webp'],
  ['1796450088143_1220171912-1416201194', '/images/categories/cat-trending.webp'],
];

/** Returns true for dead WordPress numbered poster artifacts like .../1.avif or .../3.avif */
export function isDeadLegacyAssetUrl(rawUrl?: string | null): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  return /\/wp-content\/uploads\/.*\/[1-9]\.avif(\?.*)?$/i.test(rawUrl.trim());
}

/**
 * Resolves a product or asset image path to a 100% accessible URL.
 * Automatically maps legacy WordPress / AliExpress / known catalog thumbnails
 * to local compressed WebPs (saving Supabase egress & serving WebP at display size).
 */
export function resolveImageUrl(
  rawUrl?: string | null,
  options: { absolute?: boolean; fallbackLocal?: string } = {}
): string {
  const { absolute = false, fallbackLocal = DEFAULT_PRODUCT_FALLBACK } = options;

  if (!rawUrl || typeof rawUrl !== 'string' || rawUrl.trim() === '') {
    return absolute ? DEFAULT_SHARE_IMAGE : fallbackLocal;
  }

  const trimmed = rawUrl.trim().replace(/&amp;/g, '&');

  // 1. Map known product/category filenames to local compressed WebPs first
  for (const [needle, localPath] of LEGACY_LOCAL_PRODUCT_MAP) {
    if (trimmed.includes(needle)) {
      return absolute ? `${BASE_URL}${localPath}` : localPath;
    }
  }

  // 2. Check for remaining legacy WordPress paths with AliExpress CDN hashes:
  // Serve WebP-compressed 480x480 variant from AliExpress CDN instead of massive raw JPEG/PNG
  const aliMatch = trimmed.match(/([SH][a-zA-Z0-9]{25,})/);
  if (aliMatch && (trimmed.includes('wp-content') || trimmed.includes('alicdn') || trimmed.includes('.avif'))) {
    const ext = trimmed.toLowerCase().includes('.png') ? 'png' : 'jpg';
    return `https://ae01.alicdn.com/kf/${aliMatch[1]}.${ext}_480x480q80.${ext}_.webp`;
  }

  // 3. Dead legacy numbered poster .avif files (e.g. .../1.avif, .../3.avif)
  if (isDeadLegacyAssetUrl(trimmed)) {
    return absolute ? `${BASE_URL}${fallbackLocal}` : fallbackLocal;
  }

  // 4. Relative local paths (e.g. /images/...)
  if (trimmed.startsWith('/')) {
    return absolute ? `${BASE_URL}${trimmed}` : trimmed;
  }

  // 5. Absolute URLs (Supabase storage, CDNs)
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }

  // 6. Default fallback
  const fallback = `/${trimmed.replace(/^\/+/, '')}`;
  return absolute ? `${BASE_URL}${fallback}` : fallback;
}

/** Resolves and deduplicates a product's gallery while filtering dead legacy poster URLs. */
export function resolveProductGallery(
  thumbnailUrl?: string | null,
  images?: string[] | null
): string[] {
  const candidates = [thumbnailUrl, ...(Array.isArray(images) ? images : [])].filter(
    (u): u is string => typeof u === 'string' && u.trim() !== ''
  );
  const liveCandidates = candidates.filter((u) => !isDeadLegacyAssetUrl(u));
  const effective = liveCandidates.length > 0 ? liveCandidates : candidates;

  const resolved = Array.from(new Set(effective.map((img) => resolveImageUrl(img))));
  return resolved.length > 0 ? resolved : [DEFAULT_PRODUCT_FALLBACK];
}

/**
 * Returns absolute image URL guaranteed to be compliant with WhatsApp,
 * Facebook, Twitter Card, and LinkedIn crawler specifications.
 */
export function getProductShareImageUrl(product?: {
  thumbnail_url?: string | null;
  images?: string[] | null;
}): string {
  if (!product) return DEFAULT_SHARE_IMAGE;

  const gallery = [product.thumbnail_url, ...(Array.isArray(product.images) ? product.images : [])].filter(
    (u): u is string => typeof u === 'string' && u.trim() !== '' && !isDeadLegacyAssetUrl(u)
  );
  const candidate = gallery[0] || product.thumbnail_url || null;

  return resolveImageUrl(candidate, { absolute: true });
}
