import { Container } from "@/components/ui/container";
import { NavPills } from "./nav-pills";

/** Header superposé au Hero (position absolue, texte clair). */
export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 pt-5 text-white">
      <Container className="flex items-center justify-between">
        <NavPills />
        <button
          type="button"
          aria-label="Ouvrir le menu"
          className="flex h-9 w-9 flex-col items-end justify-center gap-1.5"
        >
          <span className="h-px w-6 bg-white" />
          <span className="h-px w-6 bg-white" />
        </button>
      </Container>
    </header>
  );
}
