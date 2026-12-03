import Image from "next/image";
import { Container } from "@/components/ui/container";
import {
  ArrowUpRight,
  DribbbleIcon,
  LinkedInIcon,
  Spinner,
  XIcon,
} from "@/components/ui/icons";
import { hero } from "@/content/hero";

const socialIcons = {
  X: XIcon,
  Dribbble: DribbbleIcon,
  LinkedIn: LinkedInIcon,
} as const;

const glass = "border border-white/20 bg-white/10 backdrop-blur-md";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#030401] text-white">
      {/* Mobile : plein cadre. Desktop : image à son ratio, centrée, fondue sur les côtés. */}
      <div className="absolute inset-0 -z-10 md:inset-y-0 md:left-1/2 md:right-auto md:aspect-[736/1308] md:-translate-x-1/2 md:[mask-image:linear-gradient(to_right,transparent,black_30%,black_70%,transparent)]">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="(min-width: 768px) 50vh, 100vw"
          className="object-cover object-center"
        />
      </div>
      {/* Voile pour garantir la lisibilité du texte sur l'image */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/30 via-transparent to-black/20" />

      <Container className="relative flex flex-1 flex-col justify-between gap-10 pb-6 pt-28 sm:pb-8 lg:pt-32">
        {/* Zone haute : titre à gauche, services à droite */}
        <div className="flex flex-1 flex-col justify-center gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="mb-5 flex items-center gap-2 text-xs text-white/80">
              <span className="h-3 w-px bg-white/70" />
              {hero.label}
            </p>
            <h1 className="text-4xl font-light uppercase leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.25rem]">
              {hero.title.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i === hero.title.length - 1 && (
                    <a
                      href={hero.cta.href}
                      aria-label={hero.cta.label}
                      className="ml-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/40 align-middle text-white/90 transition-colors hover:bg-white hover:text-black"
                    >
                      <ArrowUpRight width={20} height={20} />
                    </a>
                  )}
                </span>
              ))}
            </h1>
          </div>

          <div className="lg:self-center lg:text-left">
            <ul className="space-y-1.5 text-sm font-medium uppercase tracking-wide sm:text-base">
              {hero.services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="mt-4 max-w-[14rem] text-xs leading-snug text-white/70">
              {hero.pitch}
            </p>
          </div>
        </div>

        {/* Zone basse : cartes à gauche, réseaux à droite */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex gap-3">
            <div
              className={`${glass} flex h-32 w-28 flex-col justify-between rounded-2xl p-3 text-[10px] leading-tight text-white/80 sm:h-36 sm:w-32`}
            >
              <div className="flex items-start justify-between gap-2">
                <span>{hero.cards.identity.title}</span>
                <Spinner width={20} height={20} className="shrink-0 text-white" />
              </div>
              <span>{hero.cards.identity.caption}</span>
            </div>
            <div
              className={`${glass} flex h-32 w-32 flex-col justify-between rounded-2xl p-3 sm:h-36 sm:w-36`}
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl font-light sm:text-4xl">
                  {hero.cards.stat.value}
                </span>
                <ArrowUpRight width={12} height={12} className="text-white/70" />
              </div>
              <span className="text-[10px] text-white/80">
                {hero.cards.stat.caption}
              </span>
            </div>
          </div>

          <ul className={`${glass} flex items-center gap-4 rounded-full px-5 py-3`}>
            {hero.socials.map(({ name, href }) => {
              const Icon = socialIcons[name];
              return (
                <li key={name}>
                  <a href={href} aria-label={name} className="block text-white/90 hover:text-white">
                    <Icon width={18} height={18} />
                  </a>
                </li>
              );
            })}
            <li aria-hidden className="h-1.5 w-1.5 rounded-full bg-white/80" />
          </ul>
        </div>
      </Container>
    </section>
  );
}
