/**
 * Configuration centrale du site.
 * Toutes les infos business (nom, contact, zone, liens) vivent ici :
 * les composants les lisent, rien n'est codé en dur ailleurs.
 */
export const site = {
  name: "Climatision",
  tagline: "À définir",
  description: "À définir",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "fr_FR",
  contact: {
    phone: "",
    email: "",
    address: "",
    zone: "",
  },
  social: {} as Record<string, string>,
} as const;

/** Navigation principale (ancres ou routes). Remplie au fil des blocs. */
export const nav: { label: string; href: string }[] = [
  { label: "Accueil", href: "/" },
  { label: "Projets", href: "#cases" },
  { label: "Services", href: "#service" },
  { label: "À propos", href: "#about" },
];
