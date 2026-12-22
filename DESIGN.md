---
name: Ascensia Digital
description: L'ascension — un site qui monte, du chargement du logo jusqu'à la conversation WhatsApp
colors:
  marine: "#102e3d"
  marine-deep: "#0a1f29"
  marine-line: "#2a5266"
  turquoise: "#11b3a4"
  turquoise-light: "#3cc6b9"
  paper: "#f4f3ef"
  paper-shade: "#e7e4da"
  mist: "#b9c9cf"
  slate: "#3d5866"
  error: "#a1302a"
typography:
  hero:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(3.2rem, 5.3vw, 5.8rem)"
    fontWeight: 650
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  display:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(2.1rem, 4.4vw, 3.7rem)"
    fontWeight: 650
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.2
  lead:
    fontFamily: "DM Sans Variable, DM Sans, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "DM Sans Variable, DM Sans, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  card: "1.6rem"
  photo: "2rem"
  field: "1rem"
  pill: "999px"
spacing:
  container: "90rem"
  gutter: "20px"
  gutter-lg: "48px"
  section: "128px"
  section-mobile: "96px"
components:
  pill-whatsapp:
    backgroundColor: "{colors.turquoise}"
    textColor: "{colors.marine}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "48px"
  pill-whatsapp-hover:
    backgroundColor: "{colors.turquoise-light}"
  pill-ghost:
    textColor: "{colors.marine}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  nav-pill:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.marine}"
    rounded: "{rounded.pill}"
    height: "64px"
  step-card:
    backgroundColor: "{colors.marine}"
    textColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "32px"
  field:
    backgroundColor: "#ffffff"
    textColor: "{colors.marine}"
    rounded: "{rounded.field}"
    padding: "16px 20px"
---

# Design System: Ascensia Digital

## Overview

**Creative North Star: "L'ascension"**

Tout le site raconte une montée. Au chargement, le « A » du logo se remplit de bas en haut pendant que le compteur grimpe de 000 à 100, puis il s'envole et devient la fenêtre du héros, ouverte sur la ville. Ensuite, chaque titre monte ligne par ligne, les images se révèlent de bas en haut et les marches du parcours s'élèvent. Le mur blanc cassé alterne avec la nuit marine ; le turquoise ne sert qu'à l'action et à ce qui monte.

Références épinglées par le client : le chargement d'itsoffbrand.com (logo qui se remplit), les animations et le relief de lusion.co, la présentation des projets d'activetheory.net/work, les titres géants avec lettre-masque photo et les photos plein cadre.

**Key Characteristics:**
- Titres Montserrat 650 en casse normale, interligne 1,04, grands mais calmes ; « monter » en vraie italique.
- Le « A » du logo utilisé comme masque photo, comme chargeur et en relief 3D.
- Photos plein cadre assombries de marine, avec titre posé en bas.
- Pilule de navigation flottante, pilules d'action turquoise.
- Défilement doux (Lenis) et animations liées au défilement (GSAP ScrollTrigger).

## Colors

### Primary
- **Marine** (marine) : texte courant, sections sombres, cartes du parcours, voile sur les photos.
- **Marine profond** (marine-deep) : pied de page, section du A en relief, cadre du téléphone.

### Secondary
- **Turquoise** (turquoise) : pilules WhatsApp, trait du logo, autocollant, bandeau défilant, chiffres des marches sur marine. Jamais en texte sur blanc cassé (2,4:1).

### Neutral
- **Blanc cassé** (paper) : fond principal. **Blanc ombré** (paper-shade) : sections de respiration.
- **Brume** (mist) : texte secondaire sur marine. **Ardoise** (slate) : texte secondaire sur blanc cassé.

### Named Rules
**The Climbing Paint Rule.** Le turquoise ne colore que ce qui se clique ou ce qui monte.

**The Dark Veil Rule.** Tout texte posé sur une photo passe sur un voile marine (dégradé de bas en haut ou à 55 % uniforme).

## Typography

**Display Font:** Montserrat Variable (imposée, proche du logo), droite et italique.
**Body Font:** DM Sans Variable (imposée).

### Hierarchy
- **Hero** (650, jusqu'à 5,8rem, interligne 1,04) : un seul par page, deux lignes, coupé en lignes masquées.
- **Display** (650, jusqu'à 3,7rem) : titres de section, casse normale.
- **Title** (600, 1,25 à 1,5rem) : titres de ligne, de marche, d'offre.
- **Lead** (400, 1,25rem) : chapeaux, 40 à 48 caractères de large.
- **Body** (400, 1,0625rem) : texte courant.

### Named Rules
**The Calm Size Rule.** Les titres restent grands mais jamais criards : pas de capitales, pas de graisse 900, et le titre se dimensionne sur son mot le plus long pour ne jamais toucher le bord. Le client a jugé la version géante en capitales « agressive ».

**The No Eyebrow Rule.** Pas de petit libellé au-dessus d'un titre ; un nom de sous-marque entre dans le titre (« Ascensia » plus petit, puis le pôle).

## Layout

Conteneur de 90rem, marges de 20px (mobile), 32px (tablette), 48px (desktop). Sections de 96 à 128px. Grilles asymétriques (1,05fr / 0,95fr dans le héros, le A débordant à droite). Sections épinglées : la grande idée (220vh), les activités (85vh par pôle, desktop), le parcours horizontal (desktop). Sur mobile et tablette, tout redevient vertical ; le A passe au-dessus du titre et la pilule WhatsApp reste dans le premier écran.

## Elevation & Depth

Peu d'ombres : une seule, douce et décalée, sous la pilule de navigation et sous le téléphone de démonstration. La profondeur vient des photos plein cadre, du parallaxe et du A en relief (three.js, chargé à la demande, jamais si l'utilisateur réduit les animations).

## Shapes

Pilules entièrement arrondies pour la navigation et les actions ; cartes à 1,6rem ; photos à 2rem ; champs à 1rem. Le A du logo est la seule forme décorative.

## Components

### Buttons
- **Pilule WhatsApp** : turquoise, texte marine Montserrat 800, icône WhatsApp ; survol turquoise éclairci, pression à 97 %.
- **Pilule contour** : bordure 2px de la couleur du texte, fond teinté à 10 % au survol.

### Navigation
Pilule flottante blanc cassé centrée en haut, qui se cache en descendant et revient en remontant. Liens complets dès 1280px ; en dessous, un bouton menu ouvre un écran marine aux liens géants (focus piégé, Échap pour fermer).

### Chargement et transitions
Chargeur marine : A fantôme qui se remplit, compteur géant en bas à gauche. Entre deux pages, un rideau marine avec le A remonte.

### Présentation des pôles
Desktop : liste géante à gauche (pôle actif en blanc, autres à 25 %), photo à droite révélée de bas en haut, nom recomposé lettre à lettre. Mobile : cartes photo 4:5 avec le nom en bas.

### Photos vivantes
Pendant le défilement, sur téléphone comme sur ordinateur, chaque photo réagit à la vitesse : elle se plie (le centre traîne derrière le mouvement, 10 % de sa hauteur au plus), ondule comme une surface liquide, sépare légèrement ses couleurs dans le sens du mouvement et glisse dans son cadre (parallaxe). Au survol de la souris, une onde douce part du curseur. Tout revient au calme à l'arrêt. Un seul contexte WebGL dessine chaque photo visible dans son propre canvas ; l'image normale reste en dessous pour le chargement et le référencement. Désactivé si l'utilisateur réduit les animations ou si WebGL manque. Le A en 3D tourne sur lui-même quand on glisse et revient comme un ressort.

### Page qui se plie
Pendant le défilement, tous les blocs de contenu (titres, paragraphes, cartes, images, boutons) suivent une courbe : le centre de l'écran traîne derrière le mouvement (jusqu'à 8,5 % de la hauteur de l'écran), chaque bloc s'incline selon la pente de la courbe à sa place, et les grands titres laissent un écho turquoise dans le sens du mouvement. La vitesse réagit vite à l'accélération du doigt et relâche lentement : l'effet est élastique. Les fonds des sections restent droits. Tout revient en place à l'arrêt. Désactivé si l'utilisateur réduit les animations.

### Téléphone de démonstration
Écran de logiciel en trois onglets (Stock, Ventes, Finances), données fictives signalées « Exemple ».

## Do's and Don'ts

### Do:
- **Do** garder la pilule WhatsApp visible dans le premier écran de chaque page.
- **Do** signaler toute démonstration comme exemple et toute photo provisoire comme illustration.
- **Do** respecter « réduire les animations » : pas de défilement doux, pas d'épinglage, pas de 3D.

### Don't:
- **Don't** écrire en turquoise sur le blanc cassé.
- **Don't** poser du texte sur une photo sans voile marine.
- **Don't** ajouter de libellé au-dessus d'un titre.
- **Don't** présenter les personnes des photos Pexels comme des clients.
