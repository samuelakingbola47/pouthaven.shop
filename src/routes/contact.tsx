import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { brand } from "@/lib/brand";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Pout Haven" },
      { name: "description", content: "Contact Pout Haven in Ijebu Ode on Instagram or WhatsApp." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.email("Enter a valid email address."),
  subject: z.string().trim().min(3, "Add a short subject."),
  message: z.string().trim().min(10, "Write at least a short message."),
});

type Fields = z.infer<typeof schema>;

function ContactPage() {
  const [values, setValues] = useState<Fields>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [done, setDone] = useState(false);

  function set<K extends keyof Fields>(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setDone(false);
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
      setDone(false);
      return;
    }
    setErrors({});
    setDone(true);
    setValues({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <section className="shell grid gap-12 pb-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="text-xs font-medium uppercase tracking-widest text-violet">Contact</p>
        <h1 className="mt-3 font-display text-5xl">Come say hello.</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Questions about a shade, an order, or delivery — reach Pout Haven directly. The form on
          this page does not send email until a service is connected.
        </p>
        <dl className="mt-8 space-y-5">
          <div>
            <dt className="text-xs uppercase tracking-widest text-violet">Studio</dt>
            <dd className="mt-1">{brand.location}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-violet">WhatsApp</dt>
            <dd className="mt-1">
              <a href={brand.whatsapp} className="underline decoration-lavender underline-offset-4">
                {brand.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-violet">Instagram</dt>
            <dd className="mt-1">
              <a href={brand.instagram} className="underline decoration-lavender underline-offset-4">
                {brand.instagramHandle}
              </a>
            </dd>
          </div>
        </dl>
      </div>
      <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-3xl bg-lilac p-5 sm:p-8 lg:col-span-7">
        <Field label="Name" name="name" value={values.name} error={errors.name} onChange={(value) => set("name", value)} autoComplete="name" />
        <Field label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={(value) => set("email", value)} autoComplete="email" />
        <Field label="Subject" name="subject" value={values.subject} error={errors.subject} onChange={(value) => set("subject", value)} />
        <label className="block text-sm">
          Message
          <textarea
            className="field-area mt-2"
            value={values.message}
            onChange={(event) => set("message", event.target.value)}
            aria-invalid={errors.message ? true : undefined}
          />
          {errors.message ? <span className="mt-1 block text-sm text-magenta">{errors.message}</span> : null}
        </label>
        <button type="submit" className="inline-flex min-h-11 items-center rounded-full bg-violet px-5 text-sm font-medium text-paper">
          Send message
        </button>
        {done ? (
          <p role="status" className="text-sm">
            Thanks — the form checked out. It was not emailed. Message {brand.instagramHandle} or
            WhatsApp {brand.phoneDisplay} and it will actually arrive.
          </p>
        ) : null}
      </form>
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
