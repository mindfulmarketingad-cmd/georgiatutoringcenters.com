import Link from "next/link";
import { AFFILIATE_REL, isAmazonHref } from "@/lib/affiliate";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/**
 * Renders a paragraph that may contain [label](href) links.
 * Amazon destinations always open in a new tab with sponsored nofollow.
 */
export default function RichText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(LINK)) {
    const [full, label, href] = match;
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(text.slice(cursor, index));

    if (isAmazonHref(href) || href.startsWith("https://")) {
      nodes.push(
        <a key={`${href}-${index}`} href={href} rel={AFFILIATE_REL} target="_blank">
          {label}
        </a>
      );
    } else {
      nodes.push(
        <Link key={`${href}-${index}`} href={href}>
          {label}
        </Link>
      );
    }
    cursor = index + full.length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}
