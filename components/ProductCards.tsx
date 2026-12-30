import { AFFILIATE_REL, amazonSearchUrl } from "@/lib/affiliate";
import type { ProductCard } from "@/lib/content/types";

export default function ProductCards({ products }: { products: ProductCard[] }) {
  if (!products.length) return null;

  return (
    <div className="product-grid">
      {products.map((product) => (
        <article className="product-card" key={product.name}>
          <h3>{product.name}</h3>
          <p className="product-card-meta">Best for: {product.bestFor}</p>
          <ul>
            {product.lookFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a
            className="btn btn--sm"
            href={amazonSearchUrl(product.amazonQuery)}
            rel={AFFILIATE_REL}
            target="_blank"
          >
            Check price on Amazon
          </a>
        </article>
      ))}
    </div>
  );
}
