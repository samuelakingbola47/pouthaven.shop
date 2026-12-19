import { createFileRoute, Link } from "@tanstack/react-router";
import { brand, whatsappHref } from "@/lib/brand";
import { publicUrl } from "@/lib/public-url";
import { collectionImage, getProduct, groundClassName, type Product } from "@/lib/catalog";
import { Button } from "@/components/button";
import { NewsletterForm } from "@/components/newsletter-form";
import { Price } from "@/components/price";
import { ProductTile } from "@/components/product-tile";
import { useMounted } from "@/components/use-mounted";
import { usePoutMemory } from "@/stores/pout";
import { useCart } from "@/stores/cart";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pout Haven — Unleash your inner diva" },
      {
        name: "description",
        content: "Hydrating lip oil and gloss from Pout Haven in Ijebu Ode. The Glossy Goodness Collection.",
      },
    ],
  }),
  component: Home,
});

function requireProduct(id: string): Product {
  const product = getProduct(id);
  if (!product) throw new Error(`Missing product ${id}`);
  return product;
}

function Home() {
  const oil = requireProduct("hydrating-lip-oil");
  const pink = requireProduct("pink-crush");
  const red = requireProduct("strawberry-pop");
  const clear = requireProduct("clear-glaze");
  const chocolate = requireProduct("chocolate-gloss");
  const loop = [oil, pink, red, clear, chocolate];
  const mounted = useMounted();
  const shades = usePoutMemory((state) => state.shades);
  const lastPout = mounted ? shades : [];
  const add = useCart((state) => state.add);

  return (
    <>
      <section className="ph-wash">
      <div className="shell grid items-end gap-8 py-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pb-6">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">
            Lip essentials · Ijebu Ode
          </p>
          <h1 className="mt-4 font-display text-5xl leading-tight sm:text-6xl lg:text-7xl">
            Unleash your inner <span className="italic text-magenta">diva</span> with our gloss
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Pick a shine. Wear it like you mean it. A strawberry lip oil and four glosses, made to
            be seen.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/shop">Shop the collection</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link to="/our-story">Our story</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted">{brand.location} · Nigeria-wide and international</p>
        </div>
        <div className="lg:col-span-7">
          <Link
            to="/products/$slug"
            params={{ slug: oil.slug }}
            className="ph-shine block rounded-3xl bg-lilac"
          >
            <img
              src={publicUrl("/products/lip-oil-hand.jpg")}
              alt="A hand holding a clear roller bottle of Pout Haven hydrating lip oil"
              width={1200}
              height={1600}
              fetchPriority="high"
              className="hero-photo rounded-3xl"
            />
            <span className="absolute bottom-4 left-4 z-10 right-4 flex items-end justify-between gap-3 rounded-2xl bg-paper/95 p-4 sm:right-auto sm:max-w-xs">
              <span>
                <span className="block text-xs uppercase tracking-widest text-violet">Start here</span>
                <span className="mt-1 block font-display text-2xl">Hydrating Lip Oil</span>
              </span>
              <span className="text-sm font-medium">
                <Price ngn={oil.priceNgn} />
              </span>
            </span>
          </Link>
        </div>
      </div>
      </section>

      {lastPout.length > 0 ? (
        <section className="shell pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-lilac px-5 py-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-violet">Your last pout</p>
              <p className="mt-1 font-display text-2xl">{lastPout.map((shade) => shade.name).join(" · ")}</p>
            </div>
            <Button asChild size="sm" variant="ink">
              <a
                href={whatsappHref(
                  `Hello Pout Haven, I would like to reorder: ${lastPout.map((shade) => shade.name).join(", ")}.`,
                )}
              >
                Reorder on WhatsApp
              </a>
            </Button>
          </div>
        </section>
      ) : null}

      <div className="overflow-hidden border-y border-line py-3" aria-hidden="true">
        <div className="ph-marquee flex w-max">
          {[0, 1].map((copy) => (
            <p key={copy} className="px-4 text-xs font-medium uppercase tracking-widest text-muted">
              {loop.map((product) => product.name).join("  ·  ")}
              {"  ·  "}
            </p>
          ))}
        </div>
      </div>

      <section className="shell py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-widest text-violet">{brand.collection}</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Five shades. One ritual.</h2>
          </div>
          <Link to="/shop" className="text-sm font-medium text-violet">
            View the shop
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {loop.map((product) => (
            <ProductTile key={product.id} product={product} priority={product.id === pink.id} />
          ))}
        </div>
      </section>

      <section className="shell py-16">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">Layer it</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Oil, then the colour.</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Wear the hydrating oil. Then Pink Crush.
          </p>
        </div>
        <div className="mt-8 grid items-center gap-6 sm:grid-cols-2">
          <LayerFrame product={oil} />
          <LayerFrame product={pink} />
        </div>
        <Button className="mt-6" onClick={() => { add(oil.id, 1); add(pink.id, 1); }}>
          Add both
        </Button>
      </section>

      <section className="shell py-4 pb-16">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">How to wear it</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">The ritual.</h2>
        </div>
        <ol className="mt-8 divide-y divide-line border-y border-line">
          {[
            [oil, "Under everything. The strawberry oil, before the colour."],
            [clear, "For the day. Clear on its own, or with a liner."],
            [pink, "With a liner. Vanilla pink, when you want it sweet."],
            [red, "When you want it loud. Hot red, strawberry, glossy."],
            [chocolate, "For evening. The brown shade the brand calls melanin-friendly."],
          ].map(([product, line], index) => {
            const item = product as Product;
            return (
              <li key={item.id}>
                <Link
                  to="/products/$slug"
                  params={{ slug: item.slug }}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <span className="font-display text-2xl text-violet sm:col-span-1">0{index + 1}</span>
                  <span className="font-display text-3xl sm:col-span-4">{item.name}</span>
                  <span className="text-muted sm:col-span-7">{line as string}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="shell grid items-center gap-10 py-16 lg:grid-cols-2">
        <img
          src={collectionImage.src}
          alt={collectionImage.alt}
          width={1200}
          height={1600}
          className="hero-photo rounded-3xl"
        />
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-violet">The brand</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Gloss, as a small daily ritual.</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Pout Haven is a lip-essentials brand in Ijebu Ode. The mood is confident, feminine and
            playful — approachable rather than stiff. The longer story of who started it is still
            the brand’s to tell.
          </p>
          <Button asChild className="mt-6">
            <Link to="/our-story">Read our story</Link>
          </Button>
        </div>
      </section>

      <section className="shell pb-8">
        <div className="rounded-3xl bg-lilac px-6 py-12 sm:px-10">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">Reviews</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl">Loved out loud — when the words are real.</h2>
          <p className="mt-4 max-w-xl text-muted">
            No customer reviews have been supplied yet. This space will hold them with names attached.
            We are not filling it with invented quotes or star ratings.
          </p>
          <a href={brand.instagram} className="mt-6 inline-flex text-sm font-medium text-violet">
            See {brand.instagramHandle} on Instagram
          </a>
        </div>
      </section>

      <section className="shell py-10">
        <div className="rounded-3xl bg-ink px-6 py-12 text-paper sm:px-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-lavender">The list</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">Stay in the loop. Keep your pout happy.</h2>
              <p className="mt-4 max-w-md text-paper/80">
                New shades, restocks and notes from Ijebu Ode. A mailing service is not connected yet,
                so subscribing here only checks the form.
              </p>
            </div>
            <NewsletterForm tone="dark" />
          </div>
        </div>
      </section>
    </>
  );
}

function LayerFrame({ product }: { product: Product }) {
  const media = product.media[0];
  const src = media.type === "image" ? media.src : media.poster;
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className={cn("block rounded-3xl p-3", groundClassName(product.ground))}
    >
      <img src={src} alt={media.alt} width={1200} height={1600} className="frame-photo rounded-2xl" />
      <span className="mt-3 block px-1 font-display text-2xl">{product.name}</span>
    </Link>
  );
}
