# Guide de démarrage — MB Groupe

## 1. Ce qu'il te faut sur l'ordinateur
- **Node.js 20 ou plus** (vérifie avec `node -v` dans un terminal). Tu l'as déjà.
- **VS Code** (ou Cursor) pour modifier les fichiers.
- Un navigateur (Chrome ou Edge). Internet est nécessaire à l'installation et pour les polices Google.

## 2. Lancer le site chez toi
1. Décompresse le dossier, puis ouvre un terminal **dans ce dossier**.
2. `npm install` (une seule fois, quelques minutes).
3. `npm run dev` puis ouvre http://localhost:3000 : le site s'affiche et se met à jour à chaque sauvegarde.
4. `npm run build` vérifie que tout est prêt pour la mise en ligne.

## 3. Où modifier les textes, numéros et photos
- **Textes, numéro WhatsApp, modèles/services :** fichier `data/site.js` (ligne commençant par ✏️). Modifie seulement ce qui est entre guillemets.
- **Photos :** copie-les dans `public/images/`, puis écris leur nom dans `data/site.js` (ex. `/images/tailleur.jpg`). Format conseillé : JPG, **moins de 300 Ko**, largeur 1200 px maximum. Compresse sur squoosh.app ou tinypng.com.
- **Couleurs et styles :** fichier `app/globals.css` (en haut, les variables `--olive`, `--gold`, etc.).
- **Titre Google et description :** fichier `app/layout.js` (`metadata`).

## 4. Où chercher manuellement
- **Photos gratuites provisoires :** unsplash.com et pexels.com (mais utilise les vraies photos du client pour la version finale).
- **Polices :** fonts.google.com
- **Icônes :** lucide.dev ou heroicons.com
- **Compression des images/vidéos :** squoosh.app, tinypng.com, handbrake.fr
- **Numéro WhatsApp :** indicatif du pays + numéro, sans + ni espaces (ex. 2250700000000 pour +225 07 00 00 00 00).

## 5. Mettre en ligne
- **Vercel** (vercel.com, gratuit) : crée un compte, importe le projet depuis GitHub, clique sur Deploy.
- **Nom de domaine** (.com, .ci) : chez Namecheap, OVH ou un registrar ivoirien, puis relie-le dans Vercel (Settings > Domains).

## 6. Mises à jour avec Claude
Envoie-moi ce que tu veux changer (textes, photos, nouvelle section) et, si besoin, le contenu du fichier concerné. Je te renvoie le fichier modifié : tu le remplaces dans ton dossier et le site se met à jour.
