import { Link, useRouterState } from "@tanstack/react-router";
import { Instagram, Menu, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { create } from "zustand";
import { brand, whatsappHref } from "@/lib/brand";
import { cn } from "@/lib/cn";
import { orderMessage, resolveLines, subtotalOf } from "@/lib/order-text";
import { Button } from "@/components/button";
import { CurrencySelect } from "@/components/currency-select";
import { NewsletterForm } from "@/components/newsletter-form";
import { Price, RateLoader } from "@/components/price";
import { useMounted } from "@/components/use-mounted";
import { useCart } from "@/stores/cart";
import { usePoutMemory } from "@/stores/pout";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/our-story", label: "Our Story" },
  { to: "/contact", label: "Contact" },
] as const;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M20.5 3.5A11 11 0 0 0 2.1 16.8L1 22.5l5.9-1.1A11 11 0 0 0 12 23a11 11 0 0 0 8.5-19.5zM12 21a9 9 0 0 1-4.6-1.3l-.3-.2-3.5.6.7-3.4-.2-.3A9 9 0 1 1 12 21zm4.7-6.7c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a7.4 7.4 0 0 1-3.6-3.1c-.2-.3 0-.4.1-.6l.5-.6.2-.4c0-.1 0-.3-.1-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.8 4.8 0 0 0 1 2.6 11 11 0 0 0 4.2 3.7c.6.2 1 .4 1.4.5a3.3 3.3 0 0 0 1.6.1 2.5 2.5 0 0 0 1.7-1.1 2 2 0 0 0 .1-1.2c-.1-.1-.2-.2-.4-.3z" />
    </svg>
  );
}

function useDialogLock(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
}

const useMenuStore = create<{ open: boolean; setOpen: (open: boolean) => void }>((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));

export function SiteChrome({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const cartOpen = useCart((state) => state.open);
  const setCartOpen = useCart((state) => state.setOpen);
  const menu = useMenuStore((state) => state.open);
  const setMenu = useMenuStore((state) => state.setOpen);

  useEffect(() => {
    setMenu(false);
    setCartOpen(false);
  }, [path, setCartOpen, setMenu]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <RateLoader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Announcement />
      <Header
        path={path}
        onMenu={() => {
          setCartOpen(false);
          setMenu(true);
        }}
        onCart={() => {
          setMenu(false);
          setCartOpen(true);
        }}
      />
      <main id="main" className="pt-32">{children}</main>
      <Footer />
      <MobileNav open={menu} onClose={() => setMenu(false)} path={path} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

function Announcement() {
  return (
    <div className="fixed inset-x-0 top-0 z-40 bg-ink text-paper">
      <p className="px-4 py-2 text-center text-xs tracking-wide">{brand.announcement}</p>
    </div>
  );
}

function Header({
  path,
  onMenu,
  onCart,
}: {
  path: string;
  onMenu: () => void;
  onCart: () => void;
}) {
  const mounted = useMounted();
  const lines = useCart((state) => state.lines);
  const count = mounted ? lines.reduce((sum, line) => sum + line.qty, 0) : 0;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-9 z-40 px-3 pt-3 sm:px-5">
      <div className="pointer-events-auto mx-auto flex max-w-6xl items-center gap-3 rounded-full border border-line bg-paper/95 px-3 py-2 shadow-lg backdrop-blur-md">
        <Link to="/" className="flex shrink-0 items-center gap-2 pr-1" aria-label="Pout Haven home">
          <img src={brand.logo} alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
          <span className="hidden font-display text-lg leading-none sm:inline">Pout Haven</span>
        </Link>
        <nav className="mx-auto hidden items-center gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active =
              item.to === "/"
                ? path === "/"
                : path === item.to || (item.to === "/shop" && path.startsWith("/products"));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "text-sm tracking-wide hover:text-violet",
                  active ? "text-violet" : "text-ink",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <span className="hidden sm:inline">
            <CurrencySelect id="header-currency" />
          </span>
          <button
            type="button"
            onClick={onCart}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-lilac"
            aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 ? (
            <span className="absolute right-1 top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-violet px-1 text-xs text-paper tabular-nums">
              {count}
            </span>
          ) : null}
          </button>
          <button
            type="button"
            onClick={onMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-lilac lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileNav({
  open,
  onClose,
  path,
}: {
  open: boolean;
  onClose: () => void;
  path: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialogLock(open, onClose);
  useEffect(() => {
    if (open) panelRef.current?.querySelector("button")?.focus();
  }, [open]);

  return (
    <div className={cn("fixed inset-0 z-50", open ? "" : "pointer-events-none")} inert={!open}>
      <button
        type="button"
        aria-label="Close menu"
        className={cn(
          "absolute inset-0 bg-ink/40 motion-safe:transition-opacity",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-paper shadow-lg motion-safe:transition-transform motion-safe:duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <img src={brand.logo} alt={brand.logoAlt} className="h-12 w-12 rounded-full" />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-lilac"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-5" aria-label="Mobile">
          {nav.map((item) => {
            const active = item.to === "/" ? path === "/" : path === item.to || (item.to === "/shop" && path.startsWith("/products"));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "border-b border-line py-4 font-display text-3xl",
                  active ? "text-violet" : "text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="space-y-4 px-5 py-6">
          <CurrencySelect id="drawer-currency" />
          <div className="flex gap-4">
            <a href={brand.instagram} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-lilac" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={brand.whatsapp} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-lilac" aria-label="WhatsApp">
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const mounted = useMounted();
  const lines = useCart((state) => state.lines);
  const setQty = useCart((state) => state.setQty);
  const remove = useCart((state) => state.remove);
  const resolved = mounted ? resolveLines(lines) : [];
  const subtotal = subtotalOf(resolved);
  const remember = usePoutMemory((state) => state.remember);
  useDialogLock(open, onClose);
  useEffect(() => {
    if (open) panelRef.current?.querySelector("button")?.focus();
  }, [open]);

  return (
    <div className={cn("fixed inset-0 z-50", open ? "" : "pointer-events-none")} inert={!open}>
      <button
        type="button"
        className={cn("absolute inset-0 bg-ink/40 motion-safe:transition-opacity", open ? "opacity-100" : "opacity-0")}
        aria-label="Close bag"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-paper shadow-lg motion-safe:transition-transform motion-safe:duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-2xl">Your bag</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-lilac"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {resolved.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-4 px-5">
            <p className="font-display text-3xl">Nothing in here yet.</p>
            <p className="text-sm text-muted">The Glossy Goodness Collection is waiting.</p>
            <Button asChild variant="solid">
              <Link to="/shop" onClick={onClose}>
                Shop gloss
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {resolved.map((line) => (
                <li key={line.id} className="flex gap-3 border-b border-line pb-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{line.name}</p>
                    <Price ngn={line.unit} className="text-sm text-muted" />
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line"
                        aria-label={`Decrease ${line.name}`}
                        onClick={() => setQty(line.id, line.qty - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-6 text-center tabular-nums">{line.qty}</span>
                      <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line"
                        aria-label={`Increase ${line.name}`}
                        onClick={() => setQty(line.id, line.qty + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        className="ml-auto text-sm text-muted underline-offset-2 hover:text-ink hover:underline"
                        onClick={() => remove(line.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <Price ngn={line.total} />
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-line px-5 py-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Subtotal</span>
                <Price ngn={subtotal} />
              </div>
              <p className="text-xs text-muted">Delivery is confirmed at the next step. Not charged yet.</p>
              <Button asChild variant="solid" className="w-full">
                <Link to="/checkout" onClick={onClose}>
                  Checkout
                </Link>
              </Button>
              <Button asChild variant="ghost" className="w-full">
                <a
                  href={whatsappHref(orderMessage(resolved))}
                  onClick={() => remember(resolved.map((line) => ({ id: line.id, name: line.name })))}
                >
                  Order on WhatsApp
                </a>
              </Button>
              <button type="button" onClick={onClose} className="w-full py-2 text-sm text-muted">
                Continue shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="shell grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <img src={brand.logo} alt={brand.logoAlt} className="h-16 w-16 rounded-full" />
          <p className="mt-4 max-w-xs font-display text-2xl leading-snug">{brand.tagline}</p>
          <div className="mt-5 flex gap-3">
            <a href={brand.instagram} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-lilac" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={brand.whatsapp} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-lilac" aria-label="WhatsApp">
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div className="md:col-span-2">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">Visit</p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-violet">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">Care</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{brand.location}</p>
          <p className="mt-2 text-sm text-muted">
            <a href={brand.whatsapp} className="hover:text-violet">
              {brand.phoneDisplay}
            </a>
          </p>
          <div className="mt-4">
            <CurrencySelect id="footer-currency" />
          </div>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs font-medium uppercase tracking-widest text-violet">The list</p>
          <p className="mt-3 text-sm text-muted">Stay in the loop. Keep your pout happy.</p>
          <div className="mt-3">
            <NewsletterForm />
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="shell py-4 text-xs text-muted">© {new Date().getFullYear()} Pout Haven. All rights reserved.</p>
      </div>
    </footer>
  );
}
