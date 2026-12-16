import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/button";

const schema = z.object({
  email: z.email("Enter a valid email address."),
});

export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse({ email });
    if (!parsed.success) {
      setDone(false);
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
    setEmail("");
  }

  const inputClass =
    tone === "dark"
      ? "field border-white/20 bg-white/10 text-paper placeholder:text-paper/60"
      : "field";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor={`newsletter-${tone}`}>
          Email address
        </label>
        <input
          id={`newsletter-${tone}`}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setDone(false);
          }}
          className={inputClass}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || done ? `newsletter-note-${tone}` : undefined}
        />
        <Button type="submit" variant={tone === "dark" ? "light" : "solid"}>
          Subscribe
        </Button>
      </div>
      {error ? (
        <p id={`newsletter-note-${tone}`} role="alert" className="text-sm text-magenta">
          {error}
        </p>
      ) : null}
      {done ? (
        <p id={`newsletter-note-${tone}`} role="status" className="text-sm">
          The form is working. A mailing service is not connected yet, so this email was not
          stored or sent.
        </p>
      ) : null}
    </form>
  );
}
