# CHANGELOG AMELIORATIONS — NGONDO DIGITAL
> Session : 2026-05-29 — Élévation Design/UX

---

## PHASE A — ACCESSIBILITÉ

### `src/components/NavBar.jsx`
- Ajout `role="navigation"` et `aria-label="Sélection de présentation"` sur `<nav>`
- Ajout `role="tablist"` sur le conteneur des onglets
- Ajout `role="tab"` + `aria-selected` + `aria-current` sur chaque bouton de présentation
- Bouton fullscreen : `aria-pressed={isFullscreen}` + label dynamique ("Passer en plein écran" / "Quitter le plein écran")
- Alt text logo corrigé : "Logo Ngondo"

### `src/App.jsx`
- Slide-container : `role="region"` + `aria-label` dynamique (nom présentation + numéro slide)
- Boutons Précédent/Suivant : `aria-label` explicites avec numéro de slide
- Groupe nav-controls : `role="group"` + `aria-label`
- (Note : skip-link et prefers-reduced-motion étaient déjà en place dans global.css)

### `src/styles/global.css`
- Ajout section responsive `.screen-warning` avec media query `max-width: 1023px`

---

## PHASE B — REFACTORING SVG

### `src/components/svg/WouriWaves.jsx`
**Avant :** 3 sinusoïdes basiques, couleur fixe, pas de filtre.
**Après :**
- 5 couches de vagues avec opacités étagées (0.12 → 0.72) et durées différentes (3.5s–14s)
- Filtre `feGaussianBlur + feMerge` sur la couche de surface (effet brume)
- 7 ellipses d'écume animées (`<animateMotion>` horizontal + `opacity` pulsante)
- Dégradé `linearGradient` bleu-deep → transparent pour la profondeur
- Attribut `aria-hidden="true"` ajouté

### `src/components/svg/WorldMap.jsx`
**Avant :** Continents en formes géométriques simples (6 ellipses), lignes droites vers villes.
**Après :**
- Paths de continents refaits avec polygones multi-points reconnaissables (Amérique du Nord/Sud, Europe, Afrique, Asie, Australie, péninsule arabique, Inde, Asie du Sud-Est, Japon)
- **Arcs quadratiques bézier** remplacent les lignes droites : point de contrôle calculé pour simuler un grand-cercle (lift = 35% de la distance)
- Labels de villes repositionnés avec `labelDx/labelDy` individuels pour éviter les chevauchements
- Cascade temporelle : chaque arc se dessine avec 200ms d'écart
- Filtre glow `feGaussianBlur + feMerge` sur les nœuds diaspora
- `aria-label` descriptif sur le SVG

### `src/components/svg/TriangleNetwork.jsx`
**Avant :** 3 lignes + 3 nœuds avec halo radial simple.
**Après :**
- Filtre `feGaussianBlur + feMerge` (double pass) sur les nœuds → glow externe réaliste
- **Particules animées** sur chaque arête via `<animateMotion path=...>` (3 flux de données)
- Filtre glow léger sur les arêtes elles-mêmes
- Anneau pulsant externe sur chaque nœud (scale + opacity)
- Sous-labels repositionnés correctement (haut pour `top`, bas pour `left`/`right`)

### `src/components/svg/SawaPirogue.jsx` — NOUVEAU
- Silhouette pirogue Sawa stylisée (coque, proue élevée, poupe, pagaie)
- Animation de balancement ±2° via `<animateTransform>` en 4s boucle
- Reflet de surface + ondulation d'eau animée sous la coque
- Paramètres : `width`, `color`, `opacity`

### `src/components/svg/SawaPattern.jsx` — NOUVEAU
- Motif géométrique losanges entrelacés inspiré des textiles Sawa
- Deux modes : `"pattern"` (injecte un `<defs><pattern id="sawaPattern">` réutilisable) ou `"tile"` (rendu direct 3×3)
- Usage arrière-plan : `<SawaPattern mode="pattern" />` puis `fill="url(#sawaPattern)" opacity={0.06}`
- Paramètres : `mode`, `tileSize`, `color`

---

## PHASE C — MOCKUPS RÉALISTES

### `src/presentations/P2_Plateforme/S3_Vitrine.jsx`
- Titre communiqué complet : "CALENDRIER OFFICIEL DES CÉRÉMONIES DU NGONDO 2026"
- Breadcrumb : `Accueil > Communiqués > 2026-03`
- Méta-données : "Secrétariat Général du Ngondo — 12 mars 2026" + badge REF
- QR code refait avec **vrais finder patterns** (3 carrés de coin 7×7 + centres) et modules de données
- SHA-256 : `a4f3c812...c721e98a` avec ellipse de troncature réaliste
- **Mini-timeline** des 3 dernières publications (N°2026-01, 02, 03) avec point orange actif
- Hover sur les features avec `translateX(4px)` micro-transition
- Card de bas de page avec fond teinté et box-shadow

### `src/presentations/P3_Diaspora/S8_LivePremium.jsx`
- Labels caméra réalistes : "CAM 1 — WOURI", "CAM 2 — BERGE", "CAM 3 — PIROGUES", "CAM 4 — TRIBUNE OFFICIELLE"
- Badge LIVE avec cercle rouge pulsant amélioré
- Compteur viewers : "1 247 spectateurs" en en-tête
- **Barre de progression** vidéo avec scrubber orange (38:12 / 1:44:30)
- **Sélecteur qualité** : 480p / 720p / 1080p (actif) / 4K avec boutons inline
- **3 messages chat** avec prénoms Sawa : @Mukala, @Ekambi, @Njoh — fade-in en cascade
- Lignes de scan horizontales dans les vignettes (effet broadcast)

---

## PHASE D — PERTINENCE CULTURELLE SAWA

### `src/presentations/P1_Problematique/S2_Realite.jsx`
- Ajout d'une **frise temporelle horizontale SVG** en bas de slide avec 4 jalons :
  - `~XVIIIe s.` — Fondation des premiers lignages Sawa
  - `1884` — Traité de protectorat germano-douala
  - `1960` — Indépendance du Cameroun
  - `1991` — Premier Ngondo officiel post-indépendance
- Jalon final en orange pour marquer le moment contemporain
- **TODO_LINGUISTIQUE :** Dates à valider avec la cellule informatique Ngondo

### `src/presentations/P3_Diaspora/S4_Onboarding.jsx`
- Première notification : `"Mbolo ! Bienvenue. Quel est ton nom Sawa ?"`
- **TODO_LINGUISTIQUE :** "Mbolo" — salutation en douala à valider avec la cellule Ngondo

### `src/presentations/P3_Diaspora/S12_CloturGlobale.jsx`
- Phrase en douala sous le logo : *"Mbamba na Ngondo e di na bele"*
- Traduction : *"L'autorité du Ngondo vit dans le coeur du peuple"*
- **TODO_LINGUISTIQUE :** Phrase complète et traduction à valider avec la cellule Ngondo

---

## PHASE E — POLISH FIN

### `src/presentations/P1_Problematique/S6_PontCulturel.jsx`
**Problème :** Jonction diagonale trop brutale.
**Solution :**
- Ajout d'un `linearGradient` de fondu sur 40px à la jonction (bleu-deep → transparent)
- Ligne orange principale avec filtre `feGaussianBlur` pour un glow doux
- Ligne secondaire légère en parallèle (opacité 0.4) pour la profondeur

### `src/presentations/P1_Problematique/S7_Perennisation.jsx`
**Problème :** Cercle décoratif trop simple.
**Solution — Mandala Sawa SVG :**
- 4 couches concentriques avec rotations indépendantes (80s, 40s, 24s, 16s)
- Anneau extérieur : 12 marques de graduation, rotation lente
- Anneau médian : 6 pétales-losanges Sawa calculés par trigonométrie, rotation inverse
- Anneau intérieur : 6 nœuds avec cercles, rotation rapide
- Coeur : losange central + croix, rotation inverse + point central immobile

### `src/presentations/P3_Diaspora/S1_Ouverture.jsx`
**Problème :** Pas de contexte nocturne pour la carte mondiale.
**Solution :**
- 50 étoiles statiques (`aria-hidden`) avec positions déterministes (tableau fixe)
- Opacité 0.09 — très subtiles, ne perturbent pas la lisibilité
- Bande étoilée en haut de slide uniquement (h=80px SVG)

---

## PHASE F — PERFORMANCE

### `src/App.jsx`
- P2 et P3 migrés en `React.lazy()` (import dynamique)
- Wrapping dans `<Suspense fallback={<SlideSpinner />}>`
- Spinner SVG natif orange animé (`animateTransform` rotate) — aucune dépendance externe

---

## PHASE G — RESPONSIVE

### `src/styles/global.css` + `src/App.jsx`
- Overlay `.screen-warning` affiché sur `max-width: 1023px`
- Message clair : "Présentation optimisée pour grand écran. Utilisez un écran ≥ 1280px ou faites pivoter votre tablette."
- Icône SVG monitor avec triangle d'alerte intégré
- Typographie : Oswald pour le titre, Barlow Condensed pour le corps

---

## ARBITRAGES DE DESIGN PRIS

| Décision | Raison |
|---|---|
| 5 couches de vagues au lieu de 3 | Profondeur visuelle sans surcharge CPU (SVG SMIL natif) |
| Arcs bézier grands-cercles via point de contrôle | Réalisme géographique sans librairie de projection |
| Positions d'étoiles hardcodées | Pas de `Math.random()` en render → zéro re-render parasite |
| `React.lazy` sur P2/P3 seulement | P1 est la présentation par défaut, doit être instantané |
| Overlay 1024px plutôt que 1280px | Marge de sécurité — les tablettes 1280px paysage peuvent afficher |
| Mandala à 4 couches + rotations CSS | Évite les `<animateTransform>` imbriqués complexes, CSS `animation` est GPU-accelerated |

---

## TODO_LINGUISTIQUE À VALIDER

Tous les éléments suivants doivent être soumis à la cellule informatique du Ngondo avant publication :

1. **P3-S12** : "Mbamba na Ngondo e di na bele" — phrase en douala + traduction
2. **P3-S4** : "Mbolo !" — salutation en douala (à confirmer orthographe)
3. **P1-S2** : Dates de la frise historique (notamment 1991 pour le premier Ngondo officiel post-indépendance)

---

*Généré le 2026-05-29 — Session d'élévation Design/UX Ngondo Digital*
