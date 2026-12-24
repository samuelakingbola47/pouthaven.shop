import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { focusClassName, getBySlug, groundClassName, relatedProducts, wearNote, type Product, type ProductMedia } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { Button } from "@/components/button";
import { Price, RateNote } from "@/components/price";
import { ProductTile } from "@/components/product-tile";
import { useCart } from "@/stores/cart";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => ({
    meta: [{ title: `${titleFromSlug(params.slug)} — Pout Haven` }],
  }),
  component: ProductPage,
});

function titleFromSlug(slug: string) {
  return getBySlug(slug)?.name ?? "Product";
}

function ProductPage() {
  const { slug } = Route.useParams();
  const item = getBySlug(slug);
  if (!item || item.kind !== "single") {
    return (
      <section className="shell py-10">
        <h1 className="font-display text-4xl">That product isn’t in the collection.</h1>
        <Link to="/shop" className="mt-4 inline-block text-violet">
          Back to the shop
        </Link>
      </section>
    );
  }
  return <ProductView product={item} />;
}

function ProductView({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const add = useCart((state) => state.add);
  const media = product.media[active] ?? product.media[0];
  const related = relatedProducts(product.id);
  const shadeWord = shadeWordFor(product.id);

  return (
    <article className="shell pb-16">
      <p className="text-sm text-muted">
        <Link to="/shop" className="hover:text-violet">
          Shop
        </Link>
        <span aria-hidden="true"> / </span>
        {product.name}
      </p>
      <div className="mt-6 grid items-start gap-10 lg:grid-cols-2">
        <div className="relative py-6">
          <p className="ph-shade-word" aria-hidden="true">
            {shadeWord}
          </p>
          <div className={cn("relative z-10 mx-auto mt-14 w-full max-w-md rounded-3xl p-3", groundClassName(product.ground))}>
            <Gallery media={media} focus={focusClassName(product.category)} />
          </div>
          {product.media.length > 1 ? (
            <div className="relative z-10 mt-3 flex gap-2">
              {product.media.map((entry, index) => {
                const src = entry.type === "image" ? entry.src : entry.poster;
                return (
                  <button
                    key={entry.src}
                    type="button"
                    onClick={() => setActive(index)}
                    className={`h-16 w-12 overflow-hidden rounded-xl border ${index === active ? "border-violet" : "border-line"}`}
                    aria-label={entry.type === "video" ? "Play product clip" : `Photo ${index + 1}`}
                    aria-current={index === active}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-violet">{product.collection}</p>
          <h1 className="mt-2 font-display text-5xl">{product.name}</h1>
          <div className="mt-4">
            <Price ngn={product.priceNgn} size="lg" />
          </div>
          <RateNote />
          <p className="mt-5 text-lg leading-relaxed">{product.description}</p>
          <section className="mt-6 rounded-3xl border border-line p-5">
            <h2 className="font-display text-2xl">How to wear it</h2>
            <p className="mt-2 text-sm leading-relaxed">{wearNote(product.category)}</p>
          </section>
          <p className="mt-3 text-sm text-muted">{product.available ? "In stock" : "Currently unavailable"}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm">
              Qty
              <select
                className="field w-auto"
                value={qty}
                onChange={(event) => setQty(Number(event.target.value))}
                aria-label="Quantity"
              >
                {Array.from({ length: 10 }, (_, index) => index + 1).map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
            <Button disabled={!product.available} onClick={() => add(product.id, qty)}>
              Add to bag
            </Button>
          </div>
          <section className="mt-8 rounded-3xl bg-lilac p-5">
            <h2 className="font-display text-2xl">Details</h2>
            <p className="mt-2 text-sm text-muted">
              Lines marked “To be confirmed” are placeholders. They are not ingredient or clinical claims.
            </p>
            <dl className="mt-4 space-y-3">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex items-baseline justify-between gap-4 border-b border-line/80 pb-2">
                  <dt className="text-sm text-muted">{spec.label}</dt>
                  <dd className={`text-right text-sm ${spec.confirmed ? "" : "italic text-muted"}`}>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
      <section className="mt-16">
        <h2 className="font-display text-3xl">Also in the collection</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductTile key={item.id} product={item} />
          ))}
        </div>
      </section>
    </article>
  );
}

function shadeWordFor(id: string) {
  if (id === "hydrating-lip-oil") return "Oil";
  if (id === "pink-crush") return "Pink";
  if (id === "strawberry-pop") return "Pop";
  if (id === "clear-glaze") return "Clear";
  return "Chocolate";
}

function Gallery({ media, focus }: { media: ProductMedia | undefined; focus: string }) {
  if (!media) return null;
  if (media.type === "video") {
    return (
      <video
        key={media.src}
        controls
        playsInline
        poster={media.poster}
        className={cn("product-photo rounded-2xl bg-paper/40 object-cover", focus)}
      >
        <source src={media.src} type="video/mp4" />
      </video>
    );
  }
  return (
    <img
      key={media.src}
      src={media.src}
      alt={media.alt}
      width={1200}
      height={1600}
      className={cn("product-photo rounded-2xl object-cover", focus)}
    />
  );
}
