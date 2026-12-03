/**
 * Contenu du bloc Hero. Textes provisoires repris du screen :
 * à remplacer par le vrai copy. L'image se change via `image`.
 */
export const hero = {
  /** Remplacer par public/images/hero.jpg (ou .webp) quand l'asset est fourni. */
  image: "/images/hero.svg",
  imageAlt: "",
  label: "Creative agency",
  title: ["Design that", "captivates today", "& inspires", "tomorrow."],
  cta: { href: "#cases", label: "Découvrir" },
  services: ["Branding", "Art direction", "Digital identity"],
  pitch: "Architecting bold visual languages for growth",
  cards: {
    identity: {
      title: "Define your identity.",
      caption: "Evolving design intelligence",
    },
    stat: { value: "95%", caption: "Conversion-led design" },
  },
  socials: [
    { name: "X", href: "#" },
    { name: "Dribbble", href: "#" },
    { name: "LinkedIn", href: "#" },
  ],
} as const;
