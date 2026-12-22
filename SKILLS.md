# Skills installés : comment ils servent au site Ascencia Digital

Ce fichier liste les skills installés pour le projet et l'usage que j'en fais à chaque étape du site.
Ils sont tous installés **globalement** (`~/.claude/skills/` ou plugins au niveau utilisateur), donc disponibles aussi dans tes autres projets.

---

## Vue d'ensemble

| Skill | Ce que tu as demandé | Source | Commande |
|---|---|---|---|
| `ui-skills-root` | Skills UI | [ibelick/skills](https://github.com/ibelick/skills) | `/ui-skills-root` |
| `baseline-ui` | Skills UI | ibelick/skills | `/baseline-ui [fichier]` |
| `fixing-accessibility` | Skills UI | ibelick/skills | `/fixing-accessibility [fichier]` |
| `fixing-metadata` | Skills UI | ibelick/skills | `/fixing-metadata [fichier]` |
| `fixing-motion-performance` | Skills UI | ibelick/skills | `/fixing-motion-performance [fichier]` |
| `improve-ui` | Skills UI | ibelick/skills | `/improve-ui` |
| `impeccable` | Impeccable | déjà installé (v4.11) | `/impeccable [commande] [cible]` |
| `ui-ux-pro-max` | UI UX Pro Max | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | `/ui-ux-pro-max` |
| `playwright-cli` | Playwright CLI | [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) (`@playwright/cli` v0.1.27) | `/playwright-cli` |
| `design-auditor` | Design auditor | [borghei/Claude-Skills](https://github.com/borghei/Claude-Skills) | `/design-auditor` |
| `unslop:unslop` (UI) | Unslop (repo GitHub) | [heydamir/unslop](https://github.com/heydamir/unslop), plugin | `/unslop:unslop` |
| `unslop` (texte) | Unslop | déjà installé (claytonkim, v2.3) | `/unslop rewrite` |
| `frontend-design` | Frontend design skills | plugin officiel Anthropic `frontend-design` | `/frontend-design` |

Il existe deux « unslop » différents :
- **`unslop:unslop`** (heydamir) nettoie l'**interface** : dégradés violets, lueurs, emojis en guise d'icônes, badges « New ✨ », espacements irréguliers.
- **`unslop`** (claytonkim) nettoie les **textes** : tournures robotiques, formules creuses, phrases qui sonnent IA.

Les deux servent, à des étapes différentes.

---

## Le rôle de chaque skill dans le projet

### 1. Cadrage et direction artistique

**`impeccable`** pilote le projet de bout en bout. Je l'utilise pour :
- `init` / `shape` : écrire le brief produit (PRODUCT.md) et le système de design (DESIGN.md) à partir du logo et de ce que fait Ascencia Digital.
- Choisir le **mode** de la page. Un site d'agence est en mode *Persuade* : le visiteur doit comprendre l'offre et prendre contact.
- Les règles de qualité (`craft-floor`) que je relis avant chaque modification d'interface.
- `audit`, `critique`, `polish` en fin de parcours.

**`frontend-design`** donne une direction visuelle propre à la marque au lieu d'un modèle générique : typographie choisie (pas Inter/Roboto par réflexe), un hero ancré dans le métier du client, des lignes de moins de 80 caractères.

**`ui-ux-pro-max`** est une base de données interrogeable (styles, palettes, 74 paires de polices, 141 règles UX). Je m'en sers pour **vérifier mes choix** de polices et de couleurs, pas pour les dicter :
```bash
python ~/.claude/skills/ui-ux-pro-max/scripts/search.py "agency" --domain typography
```
La palette de départ vient du logo : bleu nuit (≈ `#0F2A38`) et turquoise (≈ `#12A89A`).

### 2. Construction des pages

**`baseline-ui`** fixe le socle : hiérarchie, espacements, typographie, `h-dvh` au lieu de `h-screen`, `aria-label` sur les boutons icônes, erreurs de formulaire affichées à côté du champ.
> Ses règles de stack (Tailwind, `motion/react`, Base UI) ne s'appliquent que si on part sur React + Tailwind. En HTML/CSS pur, je garde ses règles de mise en page et d'interaction.

**`ui-skills-root`** sert de routeur : quand un besoin précis apparaît (formulaire, carrousel, menu mobile), il va chercher la bonne fiche dans le registre `ui-skills.com` via `npx ui-skills get <slug>`, sans tout charger.

**`fixing-motion-performance`** s'applique dès qu'il y a une animation : je n'anime que `transform` et `opacity`, pas de « layout thrashing », et je respecte `prefers-reduced-motion`.

### 3. Textes du site

**`unslop` (texte)** relit chaque texte : hero, services, à propos, appels à l'action. Le but est un français direct, qui parle comme l'agence et pas comme un générateur (« Propulsez votre présence digitale grâce à des solutions innovantes… »).

### 4. Nettoyage visuel anti-« IA »

**`unslop:unslop` (UI)** passe sur l'interface terminée et corrige dans cet ordre : espacements, couleurs, icônes, textes, typographie, mise en page, détails, visuels, animations. Il retire ce qui trahit un site généré : lueurs, texte en dégradé, emojis, labels en majuscules espacées partout.

### 5. Vérification dans un vrai navigateur

**`playwright-cli`** me permet d'ouvrir le site dans Chrome, de cliquer, remplir le formulaire de contact, tester le menu mobile et prendre des captures en largeur desktop et mobile (375 px). Je vérifie ce qui s'affiche réellement, pas seulement le code.
```bash
playwright-cli open http://localhost:5173
playwright-cli screenshot
```

### 6. Audit avant mise en ligne

| Skill | Ce qu'il vérifie |
|---|---|
| `design-auditor` | Trois notes de A à F : **Design**, **AI-slop**, **Accessibilité**. Contraste WCAG mesuré par script, détection de motifs « slop ». C'est le bulletin de notes final. |
| `fixing-accessibility` | Noms accessibles, navigation au clavier, focus visible, formulaires, contraste. |
| `fixing-metadata` | Titre, description, Open Graph (aperçu WhatsApp/Facebook/LinkedIn), favicon, JSON-LD `Organization`/`LocalBusiness`. Important pour le référencement Google. |
| `improve-ui` | Relecture d'une page déjà construite par rapport à son propre système de design ; produit des plans de correction dans `design-plans/` sans toucher au code. |
| `impeccable audit` | Deuxième regard qualitatif sur le rendu. |

---

## Ordre de travail prévu

1. **Brief** : `impeccable init` → PRODUCT.md + DESIGN.md (couleurs du logo, polices, ton).
2. **Direction** : `frontend-design` + vérification via `ui-ux-pro-max`.
3. **Code** : pages construites avec `impeccable` + règles `baseline-ui`, animations sous `fixing-motion-performance`.
4. **Textes** : passage `unslop` (texte).
5. **Interface** : passage `unslop:unslop` (UI).
6. **Contrôle visuel** : `playwright-cli` en desktop et mobile.
7. **Audit** : `design-auditor` → corrections avec `fixing-accessibility` et `fixing-metadata` → nouvelle note.
8. **Mise en ligne** : plugin Hostinger déjà installé (il faudra l'autoriser via `/mcp`).

---

## Autres skills déjà présents et utiles

- `animate`, `emil-design-eng`, `apple-design` : finition des micro-interactions (survols, transitions, menu).
- `taste-skill` : contrôle anti-générique supplémentaire pour les sites vitrines.
- `animation-performance`, `review-animations` : si une animation saccade.

## Notes techniques

- `playwright-cli` a créé un dossier `.playwright/` dans le projet (configuration locale du navigateur). Chrome est utilisé par défaut.
- `ui-ux-pro-max` et `design-auditor` utilisent Python 3 (installé : 3.12).
- Les plugins `frontend-design` et `unslop:unslop` installés pendant la session peuvent demander un redémarrage de Claude Code (ou `/reload-plugins`) pour apparaître dans la liste.
