import BannerImage from "@/components/BannerImage";
import BannerVideo from "@/components/BannerVideo";

const DEFAULT_IMAGE = "/hero-banner.png";

type Props = {
  title: string;
  eyebrow?: string;
  /** Banner artwork. Business photos from the import fall back to the site artwork. */
  image?: string;
  alt?: string;
  priority?: boolean;
  /**
   * Optional looping background video. The image stays underneath as the
   * poster, and CSS hides the video for visitors who prefer reduced motion.
   */
  video?: string;
  /** Short key facts or a call to action, shown in the panel below the title. */
  children?: React.ReactNode;
};

export default function PageBanner({
  title,
  eyebrow,
  image,
  alt = "",
  priority = false,
  video,
  children,
}: Props) {
  const poster = image || DEFAULT_IMAGE;

  return (
    <section className="page-banner">
      <BannerImage image={image} alt={alt} priority={priority} />
      {video && <BannerVideo src={video} poster={poster} />}
      <div className="page-banner-inner">
        <div className="page-banner-bar">
          {eyebrow && <span className="page-banner-eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
        </div>
        {children && <div className="page-banner-panel">{children}</div>}
      </div>
    </section>
  );
}
