import { createFileRoute, Link } from "@tanstack/react-router";
import { brand, whatsappHref } from "@/lib/brand";
import { publicUrl } from "@/lib/public-url";
import { collectionImage, focusClassName, getProduct, groundClassName, type Product } from "@/lib/catalog";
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
      <section className="ph-wash relative overflow-hidden">
      <div className="ph-orb" aria-hidden="true" />
      <GlossDust />
      <div className="shell relative z-10 grid items-end gap-8 py-8 lg:grid-cols-12 lg:gap-10">
        <div className="ph-rise lg:col-span-5 lg:pb-6">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">
            Lip essentials · Ijebu Ode
          </p>
          <h1 className="mt-4 font-display text-5xl leading-tight sm:text-6xl lg:text-7xl">
            Unleash your inner <span className="ph-diva italic">diva</span> with our gloss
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
        <div className="ph-rise lg:col-span-7" style={{ animationDelay: "0.18s" }}>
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
            <p key={copy} className="px-6">
              {loop.map((product) => product.name).join("  ·  ")}
              {"  ·  "}
            </p>
          ))}
        </div>
      </div>

      <section className="shell py-16">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">{brand.collection}</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Five shades.</h2>
        </div>
        <div className="ph-stage mt-10">
          {loop.map((product, index) => (
            <ProductTile
              key={product.id}
              product={product}
              priority={product.id === pink.id}
              style={{ animationDelay: `${0.08 + index * 0.08}s` }}
            />
          ))}
        </div>
      </section>

      <section className="shell flex flex-col items-center py-16">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">If you layer</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Colour first. Oil after.</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Wear the gloss on its own, or the oil on its own. If you use both, the colour goes on
            first and the oil goes on last. You do not have to layer them.
          </p>
        </div>
        <div className="mx-auto mt-8 grid max-w-3xl items-center gap-6 sm:grid-cols-2">
          <LayerFrame product={pink} label="1 · Colour, if you layer" />
          <LayerFrame product={oil} label="2 · Then the oil" />
        </div>
        <Button className="mx-auto mt-6" onClick={() => { add(oil.id, 1); add(pink.id, 1); }}>
          Add both
        </Button>
      </section>

      <section className="shell py-4 pb-16">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">How to wear it</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Each one stands alone.</h2>
          <p className="mt-3 text-muted">
            None of these needs another product. If you layer, gloss first, then oil.
          </p>
        </div>
        <ol className="mt-8 divide-y divide-line border-y border-line">
          {[
            [oil, "On its own. Strawberry lip oil in a roller. No gloss required."],
            [clear, "An everyday clear gloss. On its own, or with a liner."],
            [pink, "Vanilla pink. On its own, or with a liner."],
            [red, "Hot red and strawberry. On its own."],
            [chocolate, "A brown shade the brand calls melanin-friendly. On its own, or with a liner."],
          ].map(([product, line], index) => {
            const item = product as Product;
            return (
              <li key={item.id}>
                <Link
                  to="/products/$slug"
                  params={{ slug: item.slug }}
                  className="ph-rise grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  style={{ animationDelay: `${index * 0.07}s` }}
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
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">The longer story is the founder’s.</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Pout Haven is a lip-essentials brand in Ijebu Ode. The mood they have asked for is
            confident, feminine and playful. Who started it, and why, is still theirs to write.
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

function GlossDust() {
  const bits = [
    [6, 0, 11, 5],
    [16, 1.4, 13, 3],
    [28, 0.6, 10, 6],
    [41, 2.1, 12, 4],
    [53, 0.2, 14, 5],
    [67, 1.8, 9, 3],
    [78, 0.9, 12, 7],
    [88, 2.6, 11, 4],
    [34, 3.2, 15, 3],
    [72, 3.8, 10, 5],
  ];
  return (
    <div className="ph-dust" aria-hidden="true">
      {bits.map(([left, delay, duration, size]) => (
        <span
          key={`${left}-${delay}`}
          style={{
            left: `${left}%`,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
            width: size,
            height: size,
          }}
        />
      ))}
    </div>
  );
}

function LayerFrame({ product, label }: { product: Product; label: string }) {
  const media = product.media[0];
  const src = media.type === "image" ? media.src : media.poster;
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className={cn("ph-frame ph-rise block rounded-3xl p-3", groundClassName(product.ground))}
    >
      <img src={src} alt={media.alt} width={1200} height={1600} className={cn("frame-photo rounded-2xl", focusClassName(product.category))} />
      <span className="mt-3 block px-1 text-center text-xs font-medium uppercase tracking-widest text-violet">
        {label}
      </span>
      <span className="mt-1 block px-1 text-center font-display text-2xl">{product.name}</span>
    </Link>
  );
}
