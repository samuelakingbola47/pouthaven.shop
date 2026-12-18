import { createFileRoute, Link } from "@tanstack/react-router";
import { brand } from "@/lib/brand";
import { publicUrl } from "@/lib/public-url";
import { collectionImage } from "@/lib/catalog";
import { Button } from "@/components/button";

export const Route = createFileRoute("/our-story")({
  head: () => ({
    meta: [
      { title: "Our Story — Pout Haven" },
      {
        name: "description",
        content: "Pout Haven makes playful, feminine lip essentials in Ijebu Ode, Ogun State.",
      },
    ],
  }),
  component: StoryPage,
});

function StoryPage() {
  return (
    <>
      <section className="shell pb-12">
        <p className="text-xs font-medium uppercase tracking-widest text-violet">Our story</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight sm:text-6xl">
          Beauty is a daily ritual. The rest is still being written.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Pout Haven makes lip essentials — gloss and lip oil — for people who want that ritual to
          feel confident, feminine and a little bit playful. The brand is based in {brand.location}.
        </p>
      </section>

      <section className="shell pb-16">
        <img
          src={collectionImage.src}
          alt={collectionImage.alt}
          width={1200}
          height={1600}
          className="max-h-screen w-full rounded-3xl object-cover object-top"
        />
      </section>

      <section className="bg-lilac">
        <div className="shell grid gap-10 py-16 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-violet">The point of view</p>
            <h2 className="mt-3 font-display text-4xl">Gloss as self-expression.</h2>
            <p className="mt-4 leading-relaxed text-muted">
              The tagline says it plainly: unleash your inner diva with our gloss. Pout Haven treats
              lip colour as something you put on for yourself — a small, glossy decision in an
              ordinary day.
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-violet">How the products are talked about</p>
            <h2 className="mt-3 font-display text-4xl">Hydration, scent, shade.</h2>
            <p className="mt-4 leading-relaxed text-muted">
              The first collection is The Glossy Goodness Collection. Descriptions stay with what the
              brand has actually said: hydrating and soothing oil, vanilla pink, strawberry red, an
              everyday clear glaze, and a chocolate shade called melanin-friendly. Ingredients,
              volume and certifications are not published until they are confirmed.
            </p>
          </div>
        </div>
      </section>

      <section className="shell grid items-center gap-10 py-16 lg:grid-cols-2">
        <img
          src={publicUrl("/products/clear-glaze-display.jpg")}
          alt="A tray of Pout Haven clear hydrating lip gloss tubes"
          width={1200}
          height={1600}
          className="aspect-portrait w-full rounded-3xl object-cover"
        />
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-violet">From here</p>
          <h2 className="mt-3 font-display text-4xl">Ijebu Ode, then further.</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Orders go across Nigeria. International delivery is part of the plan. Nigerian timing is
            a provisional 2–5 days, up to 7 days for some nationwide stops. Fees outside that note
            are not guessed.
          </p>
        </div>
      </section>

      <section className="shell pb-8">
        <div className="rounded-3xl border border-line p-6 sm:p-10">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">Left open on purpose</p>
          <h2 className="mt-3 font-display text-4xl">The founder’s story is not invented here.</h2>
          <ul className="mt-5 space-y-2 text-muted">
            <li>Who started Pout Haven</li>
            <li>When the brand began</li>
            <li>How the name was chosen</li>
          </ul>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            Those lines stay blank until the brand writes them. What you can shop today is the
            collection itself.
          </p>
          <Button asChild className="mt-6">
            <Link to="/shop">Shop the collection</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
