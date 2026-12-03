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
      <Image
        src={hero.image}
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      {/* Voile pour garantir la lisibilité du texte sur l'image */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/15 to-black/35" />

      <Container size="wide" className="relative flex flex-1 flex-col justify-between gap-10 pb-6 pt-28 sm:pb-8 lg:pt-32">
        {/* Zone haute : titre à gauche, services à droite */}
        <div className="flex flex-1 flex-col justify-center gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="mb-6 flex items-center gap-3 text-base text-white/85 sm:text-lg">
              <span className="h-5 w-px bg-white/70" />
              {hero.label}
            </p>
            <h1 className="text-[2.1rem] font-light uppercase leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.25rem]">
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
            <ul className="space-y-2 text-xl font-medium uppercase tracking-wide sm:text-2xl">
              {hero.services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="mt-5 max-w-[18rem] text-sm leading-snug text-white/75 sm:text-base">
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
