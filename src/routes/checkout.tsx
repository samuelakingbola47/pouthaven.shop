import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { z } from "zod";
import { whatsappHref } from "@/lib/brand";
import { formatNgn } from "@/lib/money";
import { orderMessage, resolveLines, subtotalOf } from "@/lib/order-text";
import { countries, deliveryCopy, nigerianStates } from "@/lib/places";
import { Button } from "@/components/button";
import { Price, RateNote } from "@/components/price";
import { useMounted } from "@/components/use-mounted";
import { useCart } from "@/stores/cart";
import { usePoutMemory } from "@/stores/pout";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Pout Haven" },
      { name: "description", content: "Checkout for Pout Haven. Payment is not connected yet." },
    ],
  }),
  component: CheckoutPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.email("Enter a valid email address."),
  phone: z.string().trim().min(7, "Enter a phone number."),
  country: z.string().min(2, "Choose a country."),
  region: z.string().trim().min(2, "Enter a state or region."),
  city: z.string().trim().min(2, "Enter a city."),
  address: z.string().trim().min(5, "Enter a street address."),
  note: z.string().trim().max(400),
});

type Fields = z.infer<typeof schema>;

const empty: Fields = {
  name: "",
  email: "",
  phone: "",
  country: "Nigeria",
  region: "",
  city: "",
  address: "",
  note: "",
};

function CheckoutPage() {
  const mounted = useMounted();
  const lines = useCart((state) => state.lines);
  const resolved = useMemo(() => (mounted ? resolveLines(lines) : []), [mounted, lines]);
  const remember = usePoutMemory((state) => state.remember);
  const subtotal = subtotalOf(resolved);
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [whatsapp, setWhatsapp] = useState("");

  if (!mounted) {
    return (
      <section className="shell py-8">
        <p className="text-muted">Loading your bag…</p>
      </section>
    );
  }

  if (resolved.length === 0) {
    return (
      <section className="shell max-w-xl py-8">
        <h1 className="font-display text-5xl">Your bag is empty.</h1>
        <p className="mt-4 text-muted">Add a gloss before checkout. Nothing is reserved.</p>
        <Button asChild className="mt-6">
          <Link to="/shop">Shop the collection</Link>
        </Button>
      </section>
    );
  }

  const nigeria = values.country === "Nigeria";
  const method = nigeria ? deliveryCopy.nigeria : deliveryCopy.international;

  function set<K extends keyof Fields>(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setWhatsapp("");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<keyof Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !next[key as keyof Fields]) next[key as keyof Fields] = issue.message;
      }
      setErrors(next);
      setWhatsapp("");
      return;
    }
    setErrors({});
    remember(resolved.map((line) => ({ id: line.id, name: line.name })));
    const href = whatsappHref(
      orderMessage(resolved, {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        address: [parsed.data.address, parsed.data.note].filter(Boolean).join(" · "),
        city: parsed.data.city,
        region: parsed.data.region,
        country: parsed.data.country,
        method: method.label,
      }),
    );
    setWhatsapp(href);
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="shell grid gap-10 pb-8 lg:grid-cols-12">
      <form onSubmit={onSubmit} noValidate className="space-y-8 lg:col-span-7">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-violet">Checkout</p>
          <h1 className="mt-2 font-display text-5xl">Delivery details</h1>
          <p className="mt-3 text-muted">
            Payment is not connected. This page does not charge a card or confirm an order.
          </p>
        </div>
        <fieldset className="space-y-4">
          <legend className="font-display text-2xl">Contact</legend>
          <Field label="Full name" name="name" value={values.name} error={errors.name} autoComplete="name" onChange={(value) => set("name", value)} />
          <Field label="Email" name="email" type="email" value={values.email} error={errors.email} autoComplete="email" onChange={(value) => set("email", value)} />
          <Field label="Phone" name="phone" type="tel" value={values.phone} error={errors.phone} autoComplete="tel" onChange={(value) => set("phone", value)} />
        </fieldset>
        <fieldset className="space-y-4">
          <legend className="font-display text-2xl">Address</legend>
          <label className="block text-sm">
            Country
            <select
              className="field mt-2"
              value={values.country}
              autoComplete="country-name"
              onChange={(event) => {
                set("country", event.target.value);
                set("region", "");
              }}
            >
              {countries.map((country) => (
                <option key={country}>{country}</option>
              ))}
            </select>
          </label>
          {nigeria ? (
            <label className="block text-sm">
              State
              <select className="field mt-2" value={values.region} onChange={(event) => set("region", event.target.value)} aria-invalid={errors.region ? true : undefined}>
                <option value="">Select a state</option>
                {nigerianStates.map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </select>
              {errors.region ? <span className="mt-1 block text-sm text-magenta">{errors.region}</span> : null}
            </label>
          ) : (
            <Field label="State or region" name="region" value={values.region} error={errors.region} autoComplete="address-level1" onChange={(value) => set("region", value)} />
          )}
          <Field label="City" name="city" value={values.city} error={errors.city} autoComplete="address-level2" onChange={(value) => set("city", value)} />
          <Field label="Street address" name="address" value={values.address} error={errors.address} autoComplete="street-address" onChange={(value) => set("address", value)} />
          <label className="block text-sm">
            Delivery note <span className="text-muted">(optional)</span>
            <textarea className="field-area mt-2" value={values.note} onChange={(event) => set("note", event.target.value)} />
          </label>
        </fieldset>
        <fieldset className="rounded-3xl bg-cream p-5">
          <legend className="font-display text-2xl">Delivery</legend>
          <p className="mt-3 font-medium">{method.label}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{method.detail}</p>
          <p className="mt-2 text-sm">Fee: {method.fee}</p>
          <p className="mt-2 text-sm text-muted">Ships from {deliveryCopy.origin}.</p>
        </fieldset>
        <fieldset className="rounded-3xl border border-line p-5">
          <legend className="font-display text-2xl">Payment</legend>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Checkout UI is in place. A payment provider — Paystack or similar — is not connected, so
            there is no pay button and no success screen. Nothing is charged.
          </p>
          <p className="mt-3 text-sm">You can send this order on WhatsApp. That is a message, not a paid order.</p>
        </fieldset>
        <Button type="submit">Send this order on WhatsApp</Button>
        {whatsapp ? (
          <p role="status" className="text-sm">
            WhatsApp should have opened. If it didn’t,{" "}
            <a href={whatsapp} className="text-violet underline">
              open the message
            </a>
            . Payment has not been taken.
          </p>
        ) : null}
      </form>
      <aside className="h-fit rounded-3xl bg-lilac p-5 lg:col-span-5">
        <h2 className="font-display text-3xl">Order summary</h2>
        <ul className="mt-4 space-y-3">
          {resolved.map((line) => (
            <li key={line.id} className="flex items-start justify-between gap-3 text-sm">
              <span>
                {line.name}
                <span className="text-muted"> × {line.qty}</span>
              </span>
              <Price ngn={line.total} />
            </li>
          ))}
        </ul>
        <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>
              <Price ngn={subtotal} />
            </dd>
          </div>
          <div className="flex justify-between">
            <dt>Delivery</dt>
            <dd>To be confirmed</dd>
          </div>
          <div className="flex justify-between font-medium">
            <dt>Total due now</dt>
            <dd>{formatNgn(0)} — payment pending</dd>
          </div>
        </dl>
        <div className="mt-3">
          <RateNote />
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          The subtotal is shown for reference. Because payment is not connected, the amount due on
          this website is zero.
        </p>
      </aside>
    </section>
  );
}

function Field({
  label,
  name,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm" htmlFor={name}>
      {label}
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="field mt-2"
        aria-invalid={error ? true : undefined}
      />
      {error ? <span className="mt-1 block text-sm text-magenta">{error}</span> : null}
    </label>
  );
}
