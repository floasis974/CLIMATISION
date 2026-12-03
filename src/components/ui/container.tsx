import { cn } from "@/lib/cn";

/**
 * Wrapper de largeur + padding horizontal, commun aux sections.
 * "wide" : pleine largeur avec marges réduites (éléments plus près des bords).
 */
export function Container({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "wide" }) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        size === "wide"
          ? "px-6 sm:px-12 lg:px-16 xl:px-[164px]"
          : "max-w-7xl px-4 sm:px-6 lg:px-8",
        className,
      )}
      {...props}
    />
  );
}
