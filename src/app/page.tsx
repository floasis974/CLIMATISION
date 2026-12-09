import { Hero } from "@/components/sections/hero";

/**
 * Page d'accueil : assemblage des sections, dans l'ordre.
 * Chaque bloc vit dans src/components/sections/ et s'ajoute ici.
 */
export default function Home() {
  return (
    <>
      <Hero />
    </>
  );
}
