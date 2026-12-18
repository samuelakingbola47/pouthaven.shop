import { createRootRoute, HeadContent, Link, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SiteChrome } from "@/components/site-chrome";
import appCss from "../styles.css?url";
import { publicUrl } from "@/lib/public-url";

const fontHref =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,520;0,9..144,640;1,9..144,520&family=Outfit:wght@300;400;500;600&display=swap";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Pout Haven" },
      {
        name: "description",
        content:
          "Pout Haven — playful, feminine lip essentials from Ijebu Ode. Unleash your inner diva with our gloss.",
      },
      { name: "theme-color", content: "#5423A5" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: publicUrl("/favicon.svg") },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: fontHref },
      { rel: "manifest", href: publicUrl("/__grok/manifest.webmanifest") },
      { rel: "apple-touch-icon", href: publicUrl("/__grok/icon-180.png") },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <SiteChrome>
            <Outlet />
          </SiteChrome>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}

function NotFound() {
  return (
    <section className="shell py-16">
      <p className="text-xs font-medium uppercase tracking-widest text-violet">404</p>
      <h1 className="mt-3 font-display text-5xl">This page isn’t in the collection.</h1>
      <p className="mt-4 max-w-md text-muted">The link may be old. The gloss is still in the shop.</p>
      <Link
        to="/shop"
        className="mt-6 inline-flex min-h-11 items-center rounded-full bg-violet px-5 text-sm text-paper"
      >
        Shop the collection
      </Link>
    </section>
  );
}
