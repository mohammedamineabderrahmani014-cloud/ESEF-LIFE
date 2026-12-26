# ESEF LIFE - Explore Your University

## Resume

ESEF LIFE est une maquette universitaire interactive realisee uniquement avec HTML, CSS et JavaScript. Elle presente l'établissement, les formations, la vie etudiante, les evenements, la bibliotheque, les clubs, les conseils, une galerie, un espace d'inscription de demonstration et un formulaire de contact.

Les formations, les dates, les lieux, les clubs et les informations administratives sont des exemples. Ils ne doivent pas etre presentes comme officiels sans verification aupres de l'ESEF concernee. Les formulaires restent dans le navigateur : ils ne transmettent ni candidature ni message a un serveur.

## Structure

```text
ESEF-LIFE/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
└── README.md
```

## Lancer le projet

1. Ouvre le dossier `ESEF-LIFE` dans VS Code.
2. Installe ou active l'extension Live Server si necessaire.
3. Clique avec le bouton droit sur `index.html`.
4. Choisis `Open with Live Server`.
5. Le site peut aussi etre ouvert directement dans un navigateur en ouvrant `index.html`.

## Fonctionnalites

- Navigation interne fluide et menu mobile.
- Horloge et date dynamiques.
- Mode sombre avec memoire dans `localStorage`.
- Recherche dans les formations, evenements et ressources.
- Filtres par categorie.
- Panneaux de details pour les formations et evenements.
- Affichage ou masquage des mots de passe.
- Validation de l'inscription et du contact.
- Bouton retour en haut.
- Animations au defilement avec solution de repli.
- Mise en page responsive pour ordinateur, tablette et telephone.

## HTML

### Structure generale

- `html` represente l'ensemble du document. La langue est definie avec `lang="fr"`.
- `head` contient les informations techniques non visibles.
- `meta` definit l'encodage, l'affichage mobile et la description.
- `title` donne le titre de l'onglet.
- `link` relie le fichier CSS.
- `script` charge le JavaScript avec `defer`, donc apres le chargement du document.
- `body` contient tous les elements visibles.

### Organisation du contenu

- `header` contient le logo et la navigation.
- `nav` regroupe les liens vers les sections.
- `main` contient le contenu principal unique.
- `section` regroupe chaque grande partie : accueil, a propos, formations, vie etudiante, evenements, etc.
- `article` represente une carte autonome comme une formation, un evenement ou un club.
- `aside` presente une note complementaire sur la confidentialite.
- `footer` contient les informations finales et le lien de retour.
- `h1` est le titre principal de la page.
- `h2` titre les grandes sections.
- `h3` titre les cartes.
- `p` ajoute des paragraphes.
- `em` met en valeur une partie du titre.
- `strong` indique une information importante.
- `small` presente une precision secondaire.
- `a` permet les liens internes comme `#formations`.
- `br` n'est pas indispensable ici; aucune utilisation artificielle n'a ete faite.

### Images et conteneurs

- `img` affiche les illustrations du dossier `images`.
- `div` organise les grilles et les groupes visuels.
- `span` cree de petits elements neutres, par exemple des categories ou des dates.

### Formulaires

- `form` regroupe les champs.
- `label` associe un texte a un champ.
- `input` recueille le texte, l'e-mail, le telephone, les mots de passe ou la case de confirmation.
- `select` et `option` proposent des choix de filiere et de niveau.
- `textarea` permet un message sur plusieurs lignes.
- `button` declenche les actions JavaScript.

### Balises autorisées utilisées

Les fichiers utilisent uniquement : `html`, `head`, `meta`, `title`, `link`, `script`, `body`, `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `h1`, `h2`, `h3`, `p`, `strong`, `em`, `small`, `a`, `img`, `form`, `label`, `input`, `select`, `option`, `textarea`, `button`, `div` et `span`.

La declaration `<!DOCTYPE html>` indique au navigateur qu'il doit lire le document en HTML moderne. Elle n'est pas une balise appartenant au contenu HTML autorisé.

## CSS

### Variables et couleurs

`:root` declare les couleurs principales. `var(--navy)` reutilise une couleur sans la recopier. Le mode sombre change les variables sur `body.dark-theme`, donc l'ensemble du site change d'apparence sans modifier le HTML.

### Mise en page

- `margin` ajoute un espace exterieur.
- `padding` ajoute un espace interieur.
- `width`, `height` et `min-height` fixent les dimensions.
- `border`, `border-radius` et `box-shadow` dessinent les contours arrondis et les ombres.
- `display: flex` aligne les elements sur une ligne ou en colonne.
- `display: grid` organise les cartes en colonnes.
- `position: sticky`, `position: fixed` et `position: absolute` positionnent l'en-tete, le bouton flottant ou les decorations.
- `transition` rend les transformations progressives.
- `transform` deplace ou agrandit un element au survol.
- `@keyframes gentleFloat` produit une animation verticale lente.
- `@media` adapate les colonnes et le menu aux petits ecrans.
- `prefers-reduced-motion` reduit les animations pour les utilisateurs qui le demandent.

### Responsive

Sous 900 pixels, la navigation devient un menu déroulant. Sous 680 pixels, les grilles passent generalement sur une seule colonne et le titre devient plus petit.

## JavaScript

### Variables

Une variable stocke une valeur. Exemple : `const menuToggle` conserve le bouton du menu afin de pouvoir lui ajouter un evenement.

### Fonctions

- `setTheme(isDark)` active ou desactive le mode sombre.
- `updateDateTime()` actualise la date et l'heure.
- `applySearchAndFilter(...)` lie une barre de recherche aux cartes et aux filtres.
- `showFieldError(inputId, message)` affiche une erreur sous un champ.
- `clearRegistrationErrors()` efface les erreurs precedentes.
- `validateRegistration()` verifie tous les champs d'inscription.

### Evenements

`addEventListener("click", ...)` reagit au clic. `addEventListener("submit", ...)` reagit a l'envoi du formulaire. `addEventListener("input", ...)` reagit a une saisie. `window.addEventListener("scroll", ...)` reagit au defilement.

### Conditions

Les structures `if` choisissent le resultat selon une condition. Exemple : si les mots de passe sont differents, une erreur est affichee.

### Boucles

`forEach` parcourt les boutons, cartes ou champs pour appliquer la meme action a chacun.

### Validation

- Les noms doivent avoir au moins 3 caracteres.
- L'e-mail est teste avec la propriiete `validity.valid`.
- Le telephone doit contenir au moins 8 chiffres.
- Le mot de passe exige 8 caracteres, une majuscule, une minuscule et un chiffre.
- Le message doit avoir au moins 10 caracteres.
- Aucun mot de passe ni aucune donnée n'est conserve ou envoyé.

## Architecture

Le HTML donne la structure, le CSS la presentation et le JavaScript les interactions. `index.html` charge `css/style.css` et `js/script.js`. Les trois fichiers doivent rester dans le meme dossier principal. Aucun framework ni serveur n'est necessaire.

## Controle rapide

1. Cliquer sur chaque lien du menu.
2. Tester le menu sur une largeur telephone.
3. Activer le mode sombre.
4. Rechercher une formation, un evenement ou une ressource.
5. Cliquer sur les filtres et les boutons Voir les details.
6. Envoyer les formulaires avec des valeurs invalides puis valides.
7. Utiliser le bouton Haut.
8. Verifier que la console ne contient pas d'erreur.

## Resume oral

Bonjour, je presente ESEF LIFE. Il s'agit d'une maquette interactive pour decouvrir l'ESEF et la vie universitaire. Le HTML organise le contenu en sections sémantiques. Le CSS cree l'identite bleue et adapate les pages aux petits écrans. Le JavaScript ajoute le menu, le theme, les recherches, les filtres, les details, les animations et la validation des formulaires. Les inscriptions et les messages sont uniquement des simulations front-end, donc aucune donnée n'est envoye. Les informations officielles doivent etre confirmees aupres de l'établissement.

## Questions possibles

**Pourquoi separer les technologies ?**  
Le contenu, l'apparence et les interactions sont plus faciles a lire, modifier et verifier.

**Est-ce une vraie inscription ?**  
Non. Il n'y a ni base de données, ni API, ni serveur.

**Ou sont conserves les mots de passe ?**  
Nulle part. JavaScript les compare pendant la validation puis le formulaire est reinitialise.

**Pourquoi le mot de passe demande-t-il une majuscule, une minuscule et un chiffre ?**  
Cette regle simple montre une validation plus complete et rend les donnees de demonstration plus robustes.

**Pourquoi utiliser CSS Grid et Flexbox ?**  
Grid organise les cartes en colonnes. Flexbox aligne les menus, boutons et blocs sur une ligne ou une colonne.

**Pourquoi verifier les listes autorisees ?**  
Le projet respecte les contraintes du cours et n'utilise pas de balises hors de la liste fournie.
