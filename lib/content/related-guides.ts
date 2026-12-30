import type { FindPage } from "@/lib/content/find";

export type GuideLink = { href: string; label: string; note?: string };

const SAT_BOOKS: GuideLink = {
  href: "/blog/best-sat-prep-books",
  label: "Best SAT Prep Books",
  note: "What to buy before or after a prep class",
};
const ACT_BOOKS: GuideLink = {
  href: "/blog/best-act-prep-books",
  label: "Best ACT Prep Books",
  note: "Official guides, practice tests and section workbooks",
};
const STUDY_TOOLS: GuideLink = {
  href: "/blog/best-study-tools-for-tutoring",
  label: "Best Study Tools for Tutoring",
  note: "Calculators, planners, timers and desk gear",
};
const TIMELINE: GuideLink = {
  href: "/blog/sat-and-act-prep-timeline-for-georgia-students",
  label: "SAT and ACT Prep Timeline for Georgia Students",
  note: "When to test and how many hours to plan",
};

/** Guides that belong on a Find page without changing that page's SEO tags. */
export function guidesForFindPage(page: FindPage): GuideLink[] {
  const haystack = `${page.slug} ${page.key} ${page.label}`.toLowerCase();
  const testPrep =
    haystack.includes("test-prep") ||
    haystack.includes("sat") ||
    haystack.includes("act") ||
    haystack.includes("test prep");
  const math = haystack.includes("math");
  const reading = haystack.includes("reading") || haystack.includes("english");

  if (testPrep) return [SAT_BOOKS, ACT_BOOKS, TIMELINE, STUDY_TOOLS];
  if (math || reading) return [STUDY_TOOLS, SAT_BOOKS, ACT_BOOKS];
  if (page.kind === "city" || page.kind === "county" || page.kind === "zip") {
    return [STUDY_TOOLS, SAT_BOOKS, ACT_BOOKS];
  }
  return [STUDY_TOOLS];
}

export const FIND_HUB_GUIDES: GuideLink[] = [SAT_BOOKS, ACT_BOOKS, STUDY_TOOLS, TIMELINE];
