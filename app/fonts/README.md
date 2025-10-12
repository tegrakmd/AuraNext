# Police Inter - Guide d'utilisation

## Fichiers téléchargés

- `Inter-Regular.ttf` - Poids 400 (normal)
- `Inter-Medium.ttf` - Poids 500 (medium)
- `Inter-SemiBold.ttf` - Poids 600 (semi-bold)
- `Inter-Bold.ttf` - Poids 700 (bold)
- `inter.css` - Configuration CSS des polices

## Utilisation

### 1. Via Next.js Google Fonts (Recommandé)

```tsx
import { Inter } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Dans votre composant
<div className="font-inter font-medium">Texte en Inter Medium</div>;
```

### 2. Via CSS Classes

```tsx
// Utilisation des classes CSS définies dans inter.css
<h1 className="font-inter font-inter-semibold">
  Titre en Inter Semi-Bold
</h1>

<p className="font-inter font-inter-regular">
  Paragraphe en Inter Regular
</p>
```

### 3. Via Tailwind CSS

```tsx
// Les classes Tailwind sont automatiquement disponibles
<h1 className="font-inter font-semibold">Titre avec Inter Semi-Bold</h1>
```

## Poids disponibles

- `font-thin` (100)
- `font-extralight` (200)
- `font-light` (300)
- `font-normal` (400) - Regular
- `font-medium` (500)
- `font-semibold` (600)
- `font-bold` (700)
- `font-extrabold` (800)
- `font-black` (900)

## Configuration actuelle

La police Inter est maintenant configurée comme police principale dans `layout.tsx` et sera utilisée par défaut dans toute l'application.
