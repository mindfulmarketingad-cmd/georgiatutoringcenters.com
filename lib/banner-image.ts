/**
 * LCP banner helpers. Local artwork ships as JPEG plus WebP; cached listing
 * banners are same-origin WebP files.
 */

export type BannerSources = {
  webpSrcSet?: string;
  srcSet?: string;
  sizes?: string;
  preloadHref: string;
  preloadType?: string;
  preloadSrcSet?: string;
};

const LOCAL_BANNER = /^\/photos\/([a-z0-9-]+)-banner\.jpg$/;

export function bannerSources(src: string): BannerSources {
  if (src.startsWith("/listing-banners/") && src.endsWith(".webp")) {
    return {
      preloadHref: src,
      preloadType: "image/webp",
    };
  }

  const local = src.match(LOCAL_BANNER);
  if (local) {
    const name = local[1];
    const webpSrcSet = `/photos/${name}-banner-800.webp 800w, /photos/${name}-banner.webp 1800w`;
    return {
      webpSrcSet,
      srcSet: `/photos/${name}-banner-800.jpg 800w, /photos/${name}-banner.jpg 1800w`,
      sizes: "100vw",
      // WebP is the LCP candidate: smaller than JPEG, and cheaper to decode
      // than AVIF on a throttled mobile CPU.
      preloadHref: `/photos/${name}-banner-800.webp`,
      preloadType: "image/webp",
      preloadSrcSet: webpSrcSet,
    };
  }

  return { preloadHref: src };
}
