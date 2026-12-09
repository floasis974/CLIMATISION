/**
 * Contenu du bloc Hero. Textes provisoires repris du screen :
 * à remplacer par le vrai copy. L'image se change via `image`.
 */
export const hero = {
  /** Photo de fond (public/images/hero-sunset.webp). */
  image: "/images/hero-sunset.webp",
  imageAlt: "",
  label: "Agence créative",
  title: ["Un design qui captive", "aujourd'hui et inspire", "demain."],
  cta: { href: "#cases", label: "Découvrir" },
  services: ["Branding", "Direction artistique", "Identité digitale"],
  pitch: "Des langages visuels audacieux pour accélérer votre croissance",
  cards: {
    identity: {
      title: "Définissez votre identité.",
      caption: "Une intelligence du design en évolution",
    },
    stat: { value: "95%", caption: "Un design pensé pour convertir" },
  },
  socials: [
    { name: "X", href: "#" },
    { name: "Dribbble", href: "#" },
    { name: "LinkedIn", href: "#" },
  ],
} as const;
