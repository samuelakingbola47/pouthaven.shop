import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { brand } from "@/lib/brand";
import { collectionImage, products, type Category } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { shopFaqs } from "@/lib/places";
import { ProductTile } from "@/components/product-tile";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Pout Haven" },
      {
        name: "description",
        content: "Shop The Glossy Goodness Collection: hydrating lip oil and four Pout Haven glosses.",
      },
    ],
  }),
  component: ShopPage,
});

type Filter = "all" | Category;
type Sort = "featured" | "price-asc" | "price-desc" | "name";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "lip-oil", label: "Lip oil" },
  { id: "gloss", label: "Gloss" },
];

function ShopPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("featured");

  const visible = useMemo(() => {
    const list = products.filter((product) => filter === "all" || product.category === filter);
    const copy = [...list];
    if (sort === "price-asc") copy.sort((a, b) => a.priceNgn - b.priceNgn);
    if (sort === "price-desc") copy.sort((a, b) => b.priceNgn - a.priceNgn);
    if (sort === "name") copy.sort((a, b) => a.name.localeCompare(b.name));
    return copy;
  }, [filter, sort]);

  return (
    <>
      <section className="shell pb-10 text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-violet">{brand.collection}</p>
        <div className="mx-auto mt-3 max-w-2xl text-center">
          <h1 className="font-display text-5xl leading-tight sm:text-6xl">Choose your shade.</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Oil, or one of four glosses. The colour is the clue. Prices stay in naira.
          </p>
        </div>
        <div className="mt-8 flex flex-col items-center gap-4 border-t border-line pt-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter products">
            {filters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    "min-h-11 rounded-full px-4 text-sm",
                    active ? "bg-ink text-paper" : "bg-lilac text-ink",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <label className="flex items-center gap-2 text-sm text-muted">
            Sort
            <select
              className="field min-h-11 w-auto"
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="name">Name</option>
            </select>
          </label>
        </div>
        <p className="mt-4 text-sm text-muted">
          {visible.length} {visible.length === 1 ? "product" : "products"}
        </p>
      </section>

      {visible.length === 0 ? (
        <section className="shell pb-16">
          <p className="font-display text-3xl">Nothing in this filter.</p>
        </section>
      ) : (
        <>
        <section className="shell pb-12">
          <div className="overflow-hidden rounded-3xl bg-lilac">
            <img src={collectionImage.src} alt={collectionImage.alt} className="ph-stage-banner" />
          </div>
        </section>
        <section className="shell ph-stage pb-16">
          {visible.map((product, index) => (
            <ProductTile key={product.id} product={product} priority={index === 0} />
          ))}
        </section>
        </>
      )}

      <section className="shell pb-8">
        <div className="rounded-3xl bg-cream px-6 py-10 sm:px-10">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">Good to know</p>
          <h2 className="mt-3 font-display text-4xl">Lip care, answered</h2>
          <div className="mt-6 divide-y divide-line">
            {shopFaqs.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {item.q}
                  <span className="text-violet" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
