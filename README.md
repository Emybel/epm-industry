# EPM Industry : site vitrine

Site statique (HTML, CSS, JavaScript) avec catalogue, fiches produits, liste de devis, section fournisseurs et manomètre 3D. Anglais par défaut, français au choix. Aucune compilation ni dépendance à installer.

## Voir le site sur votre ordinateur

Double-cliquez sur `index.html`, ou lancez `npx serve` dans ce dossier.

## Mettre sur GitHub

1. Sur GitHub, créez un dépôt **privé** vide, par exemple `epm-industry`, sans README.
2. Dans ce dossier :

```bash
git init
git add .
git commit -m "Site vitrine EPM Industry"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/epm-industry.git
git push -u origin main
```

## Déployer sur Vercel

1. Sur vercel.com, créez un nouveau projet et importez le dépôt.
2. Framework Preset : **Other**. Laissez vides Build Command et Output Directory.
3. Cliquez sur **Deploy**. Chaque `git push` sur `main` met ensuite le site à jour.

## Modifier le contenu

| À modifier | Fichier |
| --- | --- |
| Produits, fiches techniques, photos | `js/products.js` |
| Textes anglais, adresse, téléphone, horaires | `index.html` |
| Textes français | `js/translations.js` |
| Couleurs | début de `css/style.css`, bloc `:root` |
| Adresse e-mail des formulaires | `index.html` et `js/app.js` (`epmindustry01@gmail.com`) |

Chaque texte traduit porte un attribut `data-t` dans `index.html`. La même clé donne le français dans `js/translations.js`. Pour le téléphone et les horaires, modifiez donc les deux fichiers (clés `x1` et `x2`).

### Produits

- **Photo :** déposez `01.jpg` dans `photos/`, puis écrivez `"photo": "photos/01.jpg"`. Sans photo, le dessin est affiché.
- **Donnée manquante :** ajoutez-la dans `specs`, puis retirez son nom de `missing`. Ce qui reste dans `missing` s'affiche « To be confirmed by EPM ».
- **Nouveau produit :** copiez un objet complet et changez ses valeurs. L'adresse de sa page est créée à partir du nom anglais.

## Avant la mise en ligne officielle

- [ ] Retirer l'en-tête `X-Robots-Tag` de `vercel.json` : il empêche Google d'indexer cette version provisoire.
- [ ] Remplacer les mentions « Design preview » et « To be provided by EPM ».
- [ ] Brancher les formulaires sur un service d'envoi : ils préparent aujourd'hui un e-mail à envoyer.
- [ ] Remplacer le logo redessiné par le fichier original.
- [ ] Relier le nom de domaine du client.

## Licences

three.js r128 (MIT), polices Saira et Instrument Sans (OFL). Les textes de licence sont dans `vendor/` et `fonts/`.
