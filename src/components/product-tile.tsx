import { Link } from "@tanstack/react-router";
import { groundClassName, focusClassName, posterOf, type Product } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { Button } from "@/components/button";
import { Price } from "@/components/price";
import { useCart } from "@/stores/cart";
import type { CSSProperties } from "react";

export function ProductTile({
  product,
  imageIndex = 0,
  showDescription = false,
  priority = false,
  className,
  style,
}: {
  product: Product;
  imageIndex?: number;
  showDescription?: boolean;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const add = useCart((state) => state.add);
  const media = product.media[imageIndex] ?? product.media[0];
  const src = media ? (media.type === "image" ? media.src : media.poster) : posterOf(product);
  const alt = media?.alt ?? product.name;

  return (
    <article className={cn("ph-rise flex h-full flex-col text-center", className)} style={style}>
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className={cn("ph-frame block rounded-3xl p-2.5", groundClassName(product.ground))}
      >
        <img
          src={src}
          alt={alt}
          width={1200}
          height={1600}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className={cn("frame-photo rounded-2xl bg-paper/50", focusClassName(product.category))}
        />
      </Link>
      <div className="flex flex-1 flex-col items-center gap-2 px-1 pt-3">
        <p className="text-xs font-medium uppercase tracking-widest text-violet">{product.scent}</p>
        <h3 className="font-display text-xl leading-tight">
          <Link to="/products/$slug" params={{ slug: product.slug }}>
            {product.name}
          </Link>
        </h3>
        <Price ngn={product.priceNgn} />
        {showDescription ? (
          <p className="line-clamp-2 text-sm leading-relaxed text-muted">{product.description}</p>
        ) : null}
        <div className="mt-auto pt-1">
          <Button
            size="sm"
            variant="ghost"
            disabled={!product.available}
            onClick={() => add(product.id, 1)}
            aria-label={`Add ${product.name} to bag`}
          >
            {product.available ? "Add" : "Unavailable"}
          </Button>
        </div>
      </div>
    </article>
  );
}
