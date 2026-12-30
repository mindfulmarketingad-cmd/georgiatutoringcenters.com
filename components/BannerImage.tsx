"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { bannerSources } from "@/lib/banner-image";

const DEFAULT_IMAGE = "/hero-banner.png";

export default function BannerImage({
  image,
  alt = "",
  priority = false,
}: {
  image?: string;
  alt?: string;
  priority?: boolean;
}) {
  const [src, setSrc] = useState(image || DEFAULT_IMAGE);
  const sources = bannerSources(src);
  const fallBack = () => setSrc(DEFAULT_IMAGE);
  const checkOnMount = (node: HTMLImageElement | null) => {
    if (node && node.complete && node.naturalWidth === 0) fallBack();
  };

  const img = (
    <img
      className="page-banner-img"
      src={sources.srcSet ? src : sources.preloadHref}
      srcSet={sources.srcSet}
      sizes={sources.sizes}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      width={2400}
      height={1000}
      fetchPriority={priority ? "high" : "auto"}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      ref={checkOnMount}
      onError={fallBack}
    />
  );

  return (
    <>
      {priority && sources.preloadType && (
        <link
          rel="preload"
          as="image"
          href={sources.preloadHref}
          imageSrcSet={sources.preloadSrcSet || sources.srcSet}
          imageSizes={sources.sizes}
          type={sources.preloadType}
          fetchPriority="high"
        />
      )}
      {sources.webpSrcSet ? (
        <picture>
          <source type="image/webp" srcSet={sources.webpSrcSet} sizes={sources.sizes} />
          {img}
        </picture>
      ) : (
        img
      )}
    </>
  );
}
