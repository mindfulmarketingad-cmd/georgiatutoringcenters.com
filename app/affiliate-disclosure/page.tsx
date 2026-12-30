import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageBanner from "@/components/PageBanner";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { AMAZON_TAG } from "@/lib/affiliate";

export const metadata: Metadata = pageMeta({
  title: "Affiliate Disclosure | Georgia Tutoring Centers",
  description:
    "Affiliate disclosure for Georgia Tutoring Centers: Amazon Associate links, how commissions work, and how affiliate relationships relate to directory listings.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  const updated = "December 30, 2026";
  return (
    <>
      <PageBanner title="Affiliate Disclosure" eyebrow="Legal" priority>
        <ul className="banner-facts">
          <li>Last updated: {updated}</li>
        </ul>
      </PageBanner>

      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Affiliate Disclosure", path: "/affiliate-disclosure" },
        ]}
      />
      <section className="section">
        <div className="wrap prose">
          <p className="form-help">Last updated: {updated}</p>

          <p>
            As an Amazon Associate we earn from qualifying purchases. Some links are affiliate
            links. This page explains how those links work on {site.domain}.
          </p>

          <h2>Amazon Associates</h2>
          <p>
            {site.name} is a participant in the Amazon Services LLC Associates Program, an
            affiliate advertising program designed to provide a means for sites to earn advertising
            fees by advertising and linking to Amazon.com. Amazon links on this site use the
            tracking tag {AMAZON_TAG}. If you buy a qualifying product after following one of those
            links, we may earn a commission at no extra cost to you.
          </p>

          <h2>Where affiliate links appear</h2>
          <p>
            Affiliate links appear in the school supplies promotion at the top of every page and in
            buying guides on the <Link href="/blog">learning blog</Link>, including guides to SAT
            prep books, ACT prep books and study tools for tutoring. Product buttons say
            &quot;Check price on Amazon&quot; and open Amazon in a new tab. We do not invent
            product prices, ratings or review counts on those pages.
          </p>

          <h2>What affiliate links do not change</h2>
          <p>
            Affiliate relationships never affect which tutoring centers are listed, how they are
            ranked, or what our directory pages say about them. Centers cannot pay to be mentioned
            in a guide. Advertising, including Google AdSense, is described separately on our{" "}
            <Link href="/disclaimer">disclaimer</Link> and{" "}
            <Link href="/privacy">privacy policy</Link>.
          </p>

          <h2>Your choice</h2>
          <p>
            You can use the guides without following any affiliate link. Product availability,
            pricing and seller terms are controlled by Amazon and the seller, not by this site.
            Always read the current product page before you buy.
          </p>

          <h2>Questions</h2>
          <p>
            If something on this page is unclear, use the <Link href="/contact">contact page</Link>{" "}
            or email <a href={`mailto:${site.email}`}>{site.email}</a>. See also our{" "}
            <Link href="/terms">terms of use</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
