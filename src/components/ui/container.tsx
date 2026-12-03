import { cn } from "@/lib/cn";

/** Wrapper de largeur max + padding horizontal, commun à toutes les sections. */
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}
