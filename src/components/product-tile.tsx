import { Link } from "@tanstack/react-router";
import { groundClassName, posterOf, type Product } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { Button } from "@/components/button";
import { Price } from "@/components/price";
import { useCart } from "@/stores/cart";

export function ProductTile({
  product,
  imageIndex = 0,
  showDescription = false,
  priority = false,
  className,
}: {
  product: Product;
  imageIndex?: number;
  showDescription?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const add = useCart((state) => state.add);
  const media = product.media[imageIndex] ?? product.media[0];
  const src = media ? (media.type === "image" ? media.src : media.poster) : posterOf(product);
  const alt = media?.alt ?? product.name;

  return (
    <article className={cn("flex h-full flex-col overflow-hidden rounded-3xl", groundClassName(product.ground), className)}>
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="block overflow-hidden"
      >
        <img
          src={src}
          alt={alt}
          width={1200}
          height={1600}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="aspect-portrait w-full object-cover motion-safe:transition motion-safe:duration-500 hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-violet">{product.scent}</p>
            <h3 className="mt-1 font-display text-2xl leading-tight">
              <Link to="/products/$slug" params={{ slug: product.slug }}>
                {product.name}
              </Link>
            </h3>
          </div>
          <Price ngn={product.priceNgn} />
        </div>
        {showDescription ? (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted">{product.description}</p>
        ) : null}
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <p className="text-xs text-muted">{product.available ? "In stock" : "Unavailable"}</p>
          <Button
            size="sm"
            variant="ink"
            disabled={!product.available}
            onClick={() => add(product.id, 1)}
            aria-label={`Add ${product.name} to bag`}
          >
            Add
          </Button>
        </div>
      </div>
    </article>
  );
}
