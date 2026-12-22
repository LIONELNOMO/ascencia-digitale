# Site Ascensia Digital

Site vitrine en React (Vite, React Router, Tailwind CSS v4).

## Lancer le site en local

```bash
npm install
npm run dev        # http://localhost:5173
```

## Construire pour la mise en ligne

```bash
npm run build      # produit le dossier dist/
```

Envoyez le **contenu** de `dist/` dans `public_html` sur Hostinger. Le fichier `.htaccess` (déjà inclus) fait fonctionner les adresses comme `/boost` ou `/contact`.

## Modifier les textes et les contacts

Tous les textes, le numéro WhatsApp, l'e-mail et l'adresse du site sont dans `src/content/site.js`.

| Page | Adresse | Fichier |
|---|---|---|
| Accueil | `/` | `src/pages/Home.jsx` |
| Pôles | `/boost`, `/solutions`, `/masterclass`, `/academie` | `src/pages/Pole.jsx` |
| À propos | `/a-propos` | `src/pages/About.jsx` |
| Contact | `/contact` | `src/pages/Contact.jsx` |

Le système visuel (couleurs, polices, règles) est décrit dans `../DESIGN.md`.
