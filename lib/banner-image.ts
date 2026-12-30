/**
 * LCP banner helpers. Local artwork ships as JPEG plus WebP; remote listing
 * photos are requested at a size closer to the displayed banner.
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

  const sized = sizedRemoteBanner(src);
  return { preloadHref: sized };
}

/** Ask Google for a banner closer to a phone's pixels, without a second candidate. */
function sizedRemoteBanner(src: string): string {
  if (src.includes("streetviewpixels-pa.googleapis.com")) {
    return src.replace(/([?&]w=)\d+/i, "$1720").replace(/([?&]h=)\d+/i, "$1450");
  }
  if (/googleusercontent\.com/i.test(src) && /=w\d+-h\d+/i.test(src)) {
    return src.replace(/=w\d+-h\d+/i, "=w720-h450");
  }
  return src;
}
