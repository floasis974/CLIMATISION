# Climatision

Site vitrine. Next.js 16 (App Router) + TypeScript + Tailwind CSS v4, déployé sur Vercel.

## Démarrer

```bash
npm install
npm run dev
```

## Structure

```
src/
  app/
    layout.tsx        Layout racine (fonts, metadata, Header/Footer)
    page.tsx          Accueil : assemble les sections
    globals.css       Design tokens (couleurs, fonts)
    sitemap.ts        Sitemap généré
    robots.ts         robots.txt généré
  components/
    layout/           Header, Footer
    sections/         Un fichier par bloc de page (Hero, Services, ...)
    ui/               Composants réutilisables (Container, Button, ...)
  lib/
    site.ts           Infos business centralisées (nom, contact, nav)
public/images/        Assets
```

## Workflow

Construction bloc par bloc à partir de screens. Chaque bloc = un composant dans `components/sections/`, ajouté dans `app/page.tsx`.

## Déploiement Vercel

- Framework preset : Next.js (auto-détecté)
- Variable d'env : `NEXT_PUBLIC_SITE_URL`
