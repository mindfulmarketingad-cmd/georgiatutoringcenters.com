/**
 * LCP banner helpers. Local artwork ships as JPEG plus WebP; remote listing
 * photos keep their original URL and gain a smaller candidate for phones.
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

  const remote = remoteSrcSet(src);
  if (remote) {
    return {
      srcSet: remote.srcSet,
      sizes: "100vw",
      preloadHref: remote.preloadHref,
    };
  }

  return { preloadHref: src };
}

function remoteSrcSet(src: string): { srcSet: string; preloadHref: string } | null {
  if (src.includes("streetviewpixels-pa.googleapis.com")) {
    const small = src.replace(/([?&]w=)\d+/i, "$1640").replace(/([?&]h=)\d+/i, "$1400");
    if (small === src) return { srcSet: src, preloadHref: src };
    // Keep the preload on the original candidate. Lighthouse mobile is ~721
    // device pixels wide, so a 640w preload would download twice.
    return { srcSet: `${small} 640w, ${src} 800w`, preloadHref: src };
  }

  if (/googleusercontent\.com/i.test(src) && /=w\d+-h\d+/i.test(src)) {
    const small = src.replace(/=w\d+-h\d+/i, "=w640-h400");
    return { srcSet: `${small} 640w, ${src} 800w`, preloadHref: src };
  }

  return null;
}
