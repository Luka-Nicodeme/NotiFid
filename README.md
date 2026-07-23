# NotiFid — Site vitrine

Site vitrine B2B de NotiFid construit avec React + Vite.

## Lancer le projet

```bash
npm install
npm run dev
```

## Scripts utiles

- `npm run dev` : serveur local de développement
- `npm run build` : build de production
- `npm run lint` : vérification du code

## Sections implémentées

- Navbar sticky avec logo NotiFid + navigation multi-pages
- Hero section avec CTA
- Section **Comment ça marche** (3 étapes)
- Page **Tarifs** détaillée (Essentiel 29€ / Boost 49€)
- Page **Contact & Devis** (Nom, Prénom, Email, Téléphone)
- Pages **Mentions légales**, **RGPD** et **CGV** (templates à compléter)
- Footer (liens vers pages légales)

## Modifier le contenu manuellement

- **Grille tarifaire** : édite [src/data/offers.js](src/data/offers.js)  
  (prix, nom des offres, listes `shortDetails` et `fullDetails`).
- **Page Solutions** : édite [src/pages/SolutionsPage.jsx](src/pages/SolutionsPage.jsx).
- **Templates légaux** : édite [src/pages/LegalPage.jsx](src/pages/LegalPage.jsx).
