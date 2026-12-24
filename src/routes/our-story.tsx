import { createFileRoute, Link } from "@tanstack/react-router";
import { brand } from "@/lib/brand";
import { publicUrl } from "@/lib/public-url";
import { collectionImage } from "@/lib/catalog";
import { founderPrompts, founderStory } from "@/lib/founder";
import { Button } from "@/components/button";

export const Route = createFileRoute("/our-story")({
  head: () => ({
    meta: [
      { title: "Our Story — Pout Haven" },
      {
        name: "description",
        content: "The founder’s story of Pout Haven, from Ijebu Ode. Unwritten parts stay blank.",
      },
    ],
  }),
  component: StoryPage,
});

function StoryPage() {
  const name = founderStory.name.trim();
  return (
    <>
      <section className="shell pb-12">
        <p className="text-xs font-medium uppercase tracking-widest text-violet">Our story</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight sm:text-6xl">
          {name ? `${name}, on Pout Haven.` : "In the founder’s own words."}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Pout Haven is a lip-essentials brand in {brand.location}. Their line is “{brand.tagline}”.
          The story of who started it is only published when the founder writes it.
        </p>
      </section>

      <section className="shell pb-16">
        <img
          src={collectionImage.src}
          alt={collectionImage.alt}
          width={1200}
          height={1600}
          className="ph-stage-banner rounded-3xl"
        />
      </section>

      <section className="shell pb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-violet">For the founder</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl">Tell it the way it happened.</h2>
        <p className="mt-4 max-w-2xl text-muted">
          These four notes are empty on purpose. They stay blank until the founder writes them.
          Nothing below is guessed.
        </p>
        <div className="mt-8 grid gap-4">
          {founderPrompts.map((prompt) => {
            const answer = founderStory[prompt.key].trim();
            return (
              <article key={prompt.key} className="rounded-3xl bg-lilac px-6 py-6 sm:px-8">
                <h3 className="font-display text-2xl">{prompt.question}</h3>
                {answer ? (
                  <p className="mt-3 max-w-2xl text-lg leading-relaxed">{answer}</p>
                ) : (
                  <p className="mt-3 text-sm italic text-muted">Still to be written by the founder.</p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="shell grid items-center gap-10 pb-16 lg:grid-cols-2">
        <img
          src={publicUrl("/products/clear-glaze-display.jpg")}
          alt="A tray of Pout Haven clear hydrating lip gloss tubes"
          width={1200}
          height={1600}
          className="product-photo rounded-3xl"
        />
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-violet">What is already known</p>
          <h2 className="mt-3 font-display text-4xl">Five lip essentials, from Ijebu Ode.</h2>
          <p className="mt-4 leading-relaxed text-muted">
            The Glossy Goodness Collection is a hydrating lip oil and four glosses. Each one can be
            worn on its own. If someone layers them, the gloss goes on first and the oil goes on
            last. Orders go across Nigeria, and international delivery is offered. Fees and timing
            outside the provisional Nigerian window are not guessed.
          </p>
          <Button asChild className="mt-6">
            <Link to="/shop">Shop the collection</Link>
          </Button>
        </div>
      </section>
    </>
  );
}