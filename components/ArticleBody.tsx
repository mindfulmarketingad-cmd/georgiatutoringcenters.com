import { titleCase } from "@/lib/text";
import type { Section } from "@/lib/content/types";
import ProductCards from "@/components/ProductCards";
import RichText from "@/components/RichText";

export default function ArticleBody({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.h2}>
          <h2>{titleCase(section.h2)}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>
              <RichText text={paragraph} />
            </p>
          ))}
          {section.list && (
            <ul>
              {section.list.map((item) => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          )}
          {section.subsections?.map((sub) => (
            <div key={sub.h3}>
              <h3>{titleCase(sub.h3)}</h3>
              {sub.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>
                  <RichText text={paragraph} />
                </p>
              ))}
              {sub.list && (
                <ul>
                  {sub.list.map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {section.products && <ProductCards products={section.products} />}
        </section>
      ))}
    </>
  );
}
