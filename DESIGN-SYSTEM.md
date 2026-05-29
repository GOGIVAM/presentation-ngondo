# Design System — Ngondo Platforms

## 🎨 Système de Design Global

Voici la documentation complète du style et design des plateformes frontend Ngondo (`ngondo-web` et `ngondo-diaspora`). Ce guide est préparé pour être transmis à Claude Code afin de créer une nouvelle plateforme de présentation du projet.

---

## 1️⃣ Palette de Couleurs

### Ratio de Couleurs
- **60% Neutre** : Base principale
- **30% Bleu** : Accents interactifs
- **10% Orange** : Emphatique et appels à l'action

### Couleurs Principales

| Couleur | Valeur | Usage |
|---------|--------|-------|
| **Bleu Primaire** | `#1655C0` | Boutons, liens, accents |
| **Bleu Foncé** | `#0d2a5e` | Hover des boutons bleus |
| **Bleu Profond** | `#071228` | Fonds des sections sombres |
| **Orange** | `#E87722` | CTA, emphatique |
| **Orange Foncé** | `#c5621a` | Hover de l'orange |
| **Texte Primaire** | `#0d1b2e` | Texte sur fond clair |
| **Texte Muted** | `rgba(13,27,46,0.55)` | Texte secondaire, descriptions |
| **Blanc** | `#FFFFFF` | Fond, texte sur bleu |
| **Off-white** | `#F5F7FA` | Fonds légers |
| **Bordure** | `rgba(22,85,192,0.14)` | Lignes séparatrices |

### Variantes Supplémentaires
- **Vert** : `#2E7D32` (réservé pour statuts)
- **Ocre** : `#A0522D` (textures/accents)

---

## 2️⃣ Typographie

### Polices

| Élément | Police | Poids | Cas |
|---------|--------|-------|-----|
| **Titres (Display)** | Oswald | 700 | MAJUSCULES |
| **Titres Sections** | Oswald | 700 | MAJUSCULES |
| **Corps/Labels** | Barlow Condensed | 400-700 | Mixte |
| **Nav/Boutons** | Barlow Condensed | 700 | MAJUSCULES |

### Hiérarchie Typographique

#### Titres de Section (`.section-title`)
- **Taille** : `clamp(2rem, 4vw, 3.4rem)`
- **Police** : Oswald, 700
- **Casse** : MAJUSCULES
- **Letter-spacing** : 0.04em
- **Line-height** : 1.05
- **Couleur** : `var(--text)` (#0d1b2e)
- **Accent** : `<span>` en bleu (#1655C0)

```
Exemple : "DÉCOUVREZ <span>NGONDO</span>"
```

#### Eyebrow (`.eyebrow`)
- **Taille** : 0.9rem
- **Police** : Barlow Condensed, 700
- **Letter-spacing** : 0.28em (très spaced)
- **Casse** : MAJUSCULES
- **Couleur** : Bleu (#1655C0) sur fond clair, Orange (#E87722) sur fond sombre
- **Marge inférieure** : 16px

#### Sous-titre Section (`.section-sub`)
- **Taille** : 1.1rem
- **Police** : Barlow Condensed, 400
- **Couleur** : `var(--text-muted)` (gris 55%)
- **Line-height** : 1.6
- **Max-width** : 680px

#### Texte Corps
- **Taille** : 1rem
- **Police** : Barlow Condensed
- **Line-height** : 1.6
- **Poids** : 400-500

#### Navigation (`.navLink`)
- **Taille** : 0.88rem
- **Police** : Barlow Condensed, 700
- **Letter-spacing** : 0.1em
- **Casse** : MAJUSCULES

---

## 3️⃣ Boutons

### `.btn-primary` (Bleu)
```
Padding: 12px 34px
Background: #1655C0
Couleur: Blanc
Font-weight: 700
Letter-spacing: 0.06em
Hover: Background #0d2a5e + translateY(-1px)
Transition: 0.2s
```

### `.btn-gold` (Orange)
```
Padding: 12px 34px
Background: #E87722
Couleur: Blanc
Font-weight: 700
Letter-spacing: 0.08em
Hover: Background #c5621a + translateY(-2px)
Transition: 0.22s ease
```

### `.btn-outline-white` (Contour blanc)
```
Padding: 12px 32px
Background: transparent
Couleur: Blanc
Border: 1px solid rgba(255,255,255,0.5)
Font-weight: 600
Letter-spacing: 0.1em
Hover: Background rgba(255,255,255,0.1) + border blanc
```

### `.btn-outline-blue` (Contour bleu)
```
Padding: 12px 32px
Background: transparent
Couleur: Bleu (#1655C0)
Border: 1px solid #1655C0
Font-weight: 700
Letter-spacing: 0.1em
Hover: Background bleu + texte blanc
```

---

## 4️⃣ Espacement & Conteneurs

### Conteneur Principal (`.container`)
- **Max-width** : 1280px
- **Padding horizontal** :
  - Desktop large (1500px+) : 56px
  - Desktop standard : 40px
  - Tablet (1024px-) : 28px
  - Mobile (768px-) : 20px
  - Mobile compact (480px-) : 16px
- **Margin** : 0 auto

### Breakpoints Responsifs
```
1800px+   : max-width 1680px, padding 80px
1500px+   : max-width 1440px, padding 56px
1024px-   : padding 28px
768px-    : padding 20px
480px-    : padding 16px
```

### Espacement Vertical
- **Section padding** : 80px 40px (top/bottom / left/right)
- **Écart titre-description** : 14-18px
- **Écart section** : 64px entre sections
- **Écart élément** : 16-24px

---

## 5️⃣ Ombres (Shadows)

```
--shadow-sm: 0 2px 12px rgba(0,0,0,0.08)
--shadow-md: 0 8px 32px rgba(0,0,0,0.14)
--shadow-lg: 0 24px 64px rgba(0,0,0,0.18)
```

---

## 6️⃣ Animations & Transitions

### Easing Functions
- **Standard** : `cubic-bezier(0.25, 0.46, 0.45, 0.94)`
- **Sortie (Out)** : `cubic-bezier(0.0, 0.0, 0.2, 1)`

### Animations de Défilement (`.reveal`, `.reveal-left`, `.reveal-right`)
```
Durée: 0.75s
Easing: var(--ease-out)
État initial: opacity 0 + translateY/X
État visible: opacity 1 + translate 0
```

### Keyframes Disponibles
- `fadeInUp` : de opacity 0, translateY(30px) → 1, 0
- `fadeIn` : opacity 0 → 1
- `scaleIn` : opacity 0, scale(0.94) → 1, scale(1)

---

## 7️⃣ Scrollbar Personnalisée

### Apparence
- **Largeur** : 10px
- **Track** : Gris clair (#d6d6d6)
- **Thumb** : Gris moyen (#8e8e8e), arrondi 3px
- **Hover** : Gris foncé (#636363)
- **Boutons** : Avec flèches UP/DOWN SVG personnalisées

### Compatibilité
- WebKit (Chrome, Safari, Edge)
- Firefox (scrollbar-width: thin)

---

## 8️⃣ Scrolling & Autres

- **Smooth scroll** : `scroll-behavior: smooth`
- **Font smoothing** : `-webkit-font-smoothing: antialiased`
- **Box-sizing** : `border-box` sur tous les éléments
- **Images** : `max-width: 100%` + `object-fit: cover`

---

## 9️⃣ Composants & Sections

### A. Navbar (Navigation)

#### Structure
- **Position** : Fixed, top
- **Z-index** : 1000
- **Hauteur** : 66px
- **Padding horizontal** : 36px

#### États
- `.navTransparent` : Fond transparent (début page)
- `.navSolid` : Fond blanc #ffffff avec ombre

#### Éléments
1. **Logo/Brand** (gauche)
   - Contient icône + texte (nom + sous-titre)
   - Taille icône : 38x44px

2. **Navigation Links** (centré)
   - Position absolue centrée
   - Padding : 0 14px par lien
   - Lien actif/hover : couleur bleu
   - Text-transform: uppercase

3. **Boutons** (droite, si présent)
   - Espace flexible avec `gap: 8px`

### B. Hero Section

#### Structure
- **Hauteur** : 100vh, min 620px
- **Fond** : #071228 (bleu profond)
- **Display** : flex, centered

#### Éléments
1. **Background Image**
   - Position absolute full-screen
   - Background-size: cover
   - Animation d'entrée : `bgFromRight` ou `bgFromLeft` (0.75s)
   - Peut être caché/visible

2. **Overlay**
   - Gradient from top: rgba(0,0,0,0.35) → rgba(0,0,0,0.65)
   - Z-index: 1

3. **Contenu**
   - Position relative, z-index: 2
   - Animation : `contentFromRight` ou `contentFromLeft` (0.48s, délai 0.08s)
   - Alignement center

4. **Navigation Arrows**
   - Position absolute, left/right
   - Hauteur : 72px
   - Largeur : 42px
   - Fond : rgba(0,0,0,0.25)
   - Hover : rgba(22,85,192,0.55)

### C. Countdown Section

#### Structure
- **Padding** : 80px 40px 72px
- **Fond** : #071228
- **Position** : relative avec pseudo-éléments de gradient

#### Éléments
1. **Eyebrow**
   - Taille : 1.6rem (plus grand que standard)
   - Couleur : Orange (#E87722)
   - Letter-spacing : 0.18em
   - Margin-bottom : 36px

2. **Minuteur**
   - Display : flex
   - Chaque unité (jour, heure, minute, seconde) :
     - Nombre : `clamp(4rem, 10vw, 8rem)`, Oswald 700, blanc
     - Label : 0.82rem, Barlow Condensed 700, rgba(255,255,255,0.38)
     - Espacé verticalement de 10px
   - Séparateurs : ":" ou texte

3. **Fond Décoratif**
   - Radial gradients via `::before`
   - Bleu (#1655C0) à 20% opacité et Orange (#E87722) à 7% opacité
   - Pour effet dramatique sans gêner le texte

### D. PageHeader (En-tête de Page)

#### Structure
- **Padding** : 160px 40px 80px
- **Min-height** : 340px
- **Fond** : #0d2a5e (bleu foncé)
- **Display** : flex, align-items flex-end

#### Éléments
1. **Background Image**
   - Position absolute full-section
   - Overlay : rgba(7, 30, 61, 0.75)

2. **Breadcrumb**
   - Font : Barlow Condensed 0.8rem
   - Couleur : rgba(255,255,255,0.5)
   - Lien actif : Orange (#E87722)
   - Chevron séparateur

3. **Titre**
   - `clamp(2rem, 4.5vw, 3.6rem)`
   - Oswald 700, uppercase
   - Blanc
   - Letter-spacing : 0.04em

### E. Footer

#### Structure
- **Fond** : #071228
- **Texte** : rgba(255,255,255,0.72)

#### Sections
1. **Top Accent Bar**
   - Hauteur : 4px
   - Couleur : Orange (#E87722)

2. **Newsletter Strip** (optionnel)
   - Fond : Orange (#E87722)
   - Texte : #071228 (sombre)
   - Bouton bleu
   - Icônes sociales

3. **Main Grid** (4 colonnes desktop)
   - Brand (2fr)
   - Colonne 1 (1fr)
   - Colonne 2 (1fr)
   - Colonne 3 (1.4fr)
   - Gap : 56px

4. **Éléments Footer**
   - Logo : 46x54px
   - Texte marque : Oswald 1.15rem
   - Liens : Barlow Condensed 0.9rem
   - Icônes sociales : 36x36px, hover bleu

---

## 🔟 Sections de Pages (ngondo-web)

### Pages Principales
1. **HomePage** - Hero + Countdown + Sections multiples
2. **HistoirePage** - PageHeader + Contenu éditorial
3. **CommuniquesPage** - Liste articales + PageHeader
4. **ArchivePage** - Archive chronologique
5. **BlogPage** - Grid de blogs
6. **EvenementsPage** - Calendrier/Liste événements
7. **DiscoverPage** - Exploration interactive
8. **EncyclopediePage** - Base de données
9. **VillagesPage** - Carte + Détails villages
10. **VillageDetailPage** - Page village unique
11. **CulturePage** - Ressources culturelles
12. **LanguePage** - Section langue
13. **MuseeSawaPage** - Musée
14. **PartenairesPage** - Partenaires
15. **ContactPage** - Formulaire contact
16. **Auth** - Page connexion/inscription

### Composants Sections Majeurs (ngondo-web)
- `Navbar` - Navigation fixe
- `Hero` - Section héro rotative
- `Countdown` - Minuteur évenement
- `PageHeader` - En-tête de page
- `Footer` - Pied de page
- `Newsletter` - Subscription
- `Actualites` - Actualités feed
- `Evenements` - Événements
- `FAQ` - Questions/Réponses
- `StatsSection` - Statistiques
- `Citation` - Testimonials
- `MotDuChef` - Chef message
- `Partenaires` - Partners grid
- `CantonsSection` - Cantons/Regions
- `PilliersScroll` - Scroll horizontal
- `ChatBot` - Assistant IA

---

## 1️⃣1️⃣ Sections de Pages (ngondo-diaspora)

### Pages Principales
1. **HomePage** - Accueil diaspora
2. **AuthPage** - Authentification
3. **CommunautePage** - Communauté
4. **ContributionPage** - Contributions
5. **InscriptionPage** - Inscription
6. **MuseePage** - Musée diaspora
7. **PremiumPage** - Plan premium

### Composants Sections (ngondo-diaspora)
- `Navbar` - Navigation
- `Footer` - Pied de page
- `Newsletter` - Newsletter signup
- `PageHeader` - En-tête de page
- `Reveal.jsx` - Animation scroll

---

## 1️⃣2️⃣ Variantes de Style par Contexte

### Sur Fond Sombre (#071228)
- **Texte** : Blanc (#FFFFFF)
- **Eyebrow** : Orange (#E87722)
- **Boutons** : Outline-white, btn-primary (bleu)
- **Accent** : Orange, bleu ciel

### Sur Fond Clair (#FFFFFF ou #F5F7FA)
- **Texte** : Sombre (#0d1b2e)
- **Eyebrow** : Bleu (#1655C0)
- **Boutons** : btn-primary (bleu), btn-gold (orange)
- **Accent** : Bleu, orange

### Interactive
- **Hover** : Léger changement couleur + translateY(-1 ou -2px)
- **Active** : Couleur accentuée
- **Focus** : Visible pour a11y

---

## 1️⃣3️⃣ Responsive Design

### Mobile First Approach
- Base mobile en premier (480px max)
- Progressive enhancement pour plus grands écrans

### Points de Rupture Clés
```
480px   : Compact mobile
768px   : Mobile standard
1024px  : Tablet
1280px  : Desktop standard
1500px  : Desktop large
1800px  : Desktop XL
```

### Adaptations Mobiles
- **Padding** : Réduit à 16px
- **Typo titres** : `font-size: 1.9rem` (au lieu de clamp)
- **Grille footer** : Single column au lieu de 4 colonnes
- **Espacement** : Réduit de 20-30%
- **Images** : Full-width avec max-height

---

## 1️⃣4️⃣ Accessibilité

- **Font smoothing** : Antialiased
- **Contraste** : Rapport 4.5:1+ pour texte
- **Focus states** : Outline visible
- **Buttons** : Cursor pointer, tabulation possible
- **Images** : Alt text requis
- **Scroll behavior** : Smooth scroll pour UX fluide

---

## 1️⃣5️⃣ Fichiers de Reference

- **Global CSS** : `src/global.css` (définit CSS variables et resets)
- **App Module** : `src/App.module.css` (layout principal)
- **Component CSS** : Chaque composant a son `.module.css`

---

## 📝 Notes pour Claude Code

### À utiliser pour nouvelle plateforme :
1. ✅ Même système de couleurs (60% neutre, 30% bleu, 10% orange)
2. ✅ Même typographie (Oswald + Barlow Condensed)
3. ✅ Même hiérarchie: Navbar fixed, Hero/Header, contenu, Footer
4. ✅ Même containers et breakpoints
5. ✅ Mêmes button styles
6. ✅ Animations scroll similaires
7. ✅ Structure responsive identique

### Variations possibles pour plateforme présentation :
- Sections plus courtes, plus épurées
- Peut inclure galerie/portfolio
- Timeline ou roadmap
- Témoignages/cas d'usage
- CTA fort vers démo des plateformes
- Sections "Platforms" mettant en avant les trois produits
