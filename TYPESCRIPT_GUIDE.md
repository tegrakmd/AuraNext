# Guide TypeScript - Tegra Portfolio

## 🚀 Optimisations Implementées

### 1. Configuration TypeScript Stricte

- **Mode strict activé** avec toutes les options de sécurité
- **Vérifications avancées** pour détecter les erreurs potentielles
- **Optimisations de performance** pour des builds plus rapides

### 2. Types Personnalisés

- **Types globaux** dans `src/types/global.d.ts`
- **Types de composants** dans `src/types/index.ts`
- **Support des images et assets** avec déclarations de modules

### 3. Scripts de Développement

```bash
# Vérification des types
npm run type-check          # Vérification standard
npm run type-check:watch    # Mode watch pour le développement
npm run type-check:strict   # Vérification stricte

# Linting
npm run lint                # Vérification ESLint
npm run lint:fix           # Correction automatique

# Vérifications complètes
npm run check-all          # Types + Linting
npm run pre-commit         # Pour les hooks git
```

### 4. Alias de Chemins Améliorés

```typescript
import { Component } from "@/components/ui/button";
import { utils } from "@/lib/utils";
import { paths } from "@/config/paths";
```

### 5. Configuration Multi-Environnement

- `tsconfig.json` - Configuration principale
- `tsconfig.dev.json` - Configuration développement
- `tsconfig.build.json` - Configuration production

## 🛠️ Utilisation

### Types Disponibles

```typescript
import type {
  BaseComponentProps,
  Project,
  SocialLink,
  Theme,
  ContactFormData,
  SeoData,
} from "@/types";
```

### Helpers de Chemins

```typescript
import { getComponentPath, getUIPath } from "@/config/paths";

// Utilisation
const buttonPath = getUIPath("button");
const componentPath = getComponentPath("header");
```

## 🔧 Configuration Recommandée

### VS Code Settings

Ajoutez dans `.vscode/settings.json`:

```json
{
  "typescript.preferences.includePackageJsonAutoImports": "auto",
  "typescript.suggest.autoImports": true,
  "typescript.updateImportsOnFileMove.enabled": "always",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true,
    "source.organizeImports": true
  }
}
```

### Extensions Recommandées

- TypeScript Importer
- Auto Rename Tag
- Bracket Pair Colorizer
- Error Lens

## 📋 Checklist de Qualité

- [ ] Types stricts activés
- [ ] Pas d'erreurs TypeScript (`npm run type-check`)
- [ ] Pas d'erreurs ESLint (`npm run lint`)
- [ ] Types personnalisés utilisés
- [ ] Alias de chemins cohérents
- [ ] Documentation des types complexes

## 🚨 Bonnes Pratiques

1. **Toujours typer les props** de composants
2. **Utiliser les types personnalisés** plutôt que `any`
3. **Vérifier les types** avant chaque commit
4. **Documenter les types complexes** avec des commentaires
5. **Utiliser les alias de chemins** pour l'importation

## 🔍 Dépannage

### Erreurs Courantes

```bash
# Réinitialiser la cache TypeScript
npm run clean
npm run type-check

# Vérifier la configuration
npx tsc --showConfig
```

### Performance

- Les builds sont optimisés avec `assumeChangesOnlyAffectDirectDependencies`
- Mode watch activé pour le développement
- Cache incrémentale activée
