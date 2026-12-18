import { publicUrl } from "@/lib/public-url";

export const brand = {
  name: "Pout Haven",
  tagline: "Unleash your inner diva with our gloss",
  announcement: "Ijebu Ode · Nigeria-wide and international delivery",
  collection: "The Glossy Goodness Collection",
  instagram: "https://www.instagram.com/thepouthaven/",
  instagramHandle: "@thepouthaven",
  whatsapp: "https://wa.me/2348162831760",
  phoneDisplay: "+234 816 283 1760",
  location: "Ijebu Ode, Ogun State, Nigeria",
  logo: publicUrl("/brand/logo.png"),
  logoAlt: "Pout Haven logo",
} as const;

export function whatsappHref(text?: string) {
  if (!text) return brand.whatsapp;
  return `${brand.whatsapp}?text=${encodeURIComponent(text)}`;
}
