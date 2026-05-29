# 🎬 Guide des Animations — Ngondo Présentation

## Vue d'ensemble

Votre présentation intègre un système d'animations cinématographiques réparties en **5 catégories principales**. Ces animations créent une expérience immersive et mémorable avec une progression naturelle des éléments.

---

## 1️⃣ Animations SVG Fluidiques — Les Vagues du Wouri

### **WouriWaves** — Fond Animé Ondulant

**Description :** Le fleuve Wouri s'anime en arrière-plan avec plusieurs couches de vagues qui se déplacent continuellement, créant une profondeur et un mouvement réaliste.

**Couches animées :**

- **Couche 1 (Fond profond)** — Très lente (14 secondes)
  - Opacité très basse (0.12)
  - Teinte bleue sombre (#0d2a5e)
  - Amplitude modérée
  - Crée l'impression de profondeur lointaine

- **Couche 2 (Midground)** — Vitesse moyenne (11 secondes)
  - Opacité légèrement plus haute (0.18)
  - Bleu primaire (#1655C0)
  - Amplitude large
  - Plus visible que le fond profond

- **Couche 3 (Surface)** — Rapide (8 secondes)
  - Teinte bleu foncé (#0d2a5e)
  - Opacité plus élevée
  - Amplitude grande
  - Mouvement les plus perceptibles

- **Filtre brume appliqué** — Flou Gaussien (stdDeviation: 3)
  - Adoucit les transitions entre couches
  - Crée une continuité visuelle fluide
  - Donne l'impression de profondeur atmosphérique

**Effet global :** Le parallaxe créé par les vitesses différentes donne l'impression que les vagues s'écoulent naturellement, comme le Wouri qui "coule depuis des siècles".

---

### **TriangleNetwork** — Réseau Géométrique des 3 Plateformes

**Description :** SVG animé montrant les trois plateformes (Web, Diaspora, API) connectées en triangle dynamique.

**Comportements animés attendus :**
- Les sommets du triangle pulsent légèrement
- Les lignes de connexion peuvent s'illuminer progressivement
- Les nœuds peuvent scintiller ou "respirer"

---

### **WorldMap** — Carte Mondiale avec Connexions Diaspora

**Description :** SVG de la carte mondiale avec des lignes diaspora animées reliant le Cameroun aux zones diaspora.

**Comportements animés attendus :**
- Les lignes de connexion s'animent du centre (Cameroun) vers l'extérieur
- Points de concentration géographique qui pulsent
- Effet de "flux migratoire" avec mouvement des particules le long des lignes

---

## 2️⃣ Animations Texte — Apparition Progressive (Fade-Up)

### **fadeInUp** (Fade Up)

**Timing :** 1.0 seconde

**Easing :** Cinématique `cubic-bezier(0.25, 0.46, 0.45, 0.94)`

**Mouvement :**
```
- Point de départ : Position normale + 24px vers le bas (translateY(24px)) + transparent (opacity: 0)
- Point final : Position normale + opaque (opacity: 1)
```

**Classe CSS :** `.fade-up`

**Usage :** Tous les titres principaux, textes corps, eyebrows

**Exemple — Slide P1_S1_Ouverture :**
```
1. Eyebrow "NGONDO DIGITAL — PRÉSENTATION I" (delay: 0.1s)
   → Apparaît depuis le bas en 1s

2. "Le Wouri coule" (ligne 1, delay: 0.3s)
   → Apparaît 0.2s après l'eyebrow

3. "depuis des siècles." (ligne 2, delay: 0.6s)
   → Apparaît 0.3s après la ligne 1

4. Texte grisé supplémentaire (delay: 1.1s)
   → Apparaît en dernier
```

**Sensation créée :** Progression narrative douce et lisible, le lecteur absorbe chaque ligne au fur et à mesure.

---

### **fadeInDown** (Fade Down)

**Timing :** 1.0 seconde

**Easing :** Cinématique (identique à fade-up)

**Mouvement :**
```
- Point de départ : Position normale - 24px vers le haut (translateY(-24px)) + transparent
- Point final : Position normale + opaque
```

**Classe CSS :** `.fade-down`

**Usage :** Éléments qui descendent du haut (en-têtes secondaires, accents visuels)

---

### **fadeIn** (Fondu Simple)

**Timing :** 1.0 seconde

**Mouvement :** Pur fondu sans mouvement vertical

**Classe CSS :** `.fade-in`

**Usage :** Estampilles, annotations, éléments qui ne bougent pas spatialement

**Exemple — Slide P1_S1_Ouverture :**
```
Estampille éditoriale en haut-droit:
"Présentation I
NGONDO DIGITAL — 2026"
→ Apparaît en fondu simple (delay: 2s)
```

---

## 3️⃣ Animations Conteneurs — Transition Entre Slides

### **slideFadeIn** (Entrée du Slide)

**Timing :** 0.7 secondes

**Easing :** Cinématique `cubic-bezier(0.16, 1, 0.3, 1)`

**Mouvement :**
```
- Point de départ : Transparent (opacity: 0) + légèrement bas (translateY(8px))
- Point final : Opaque (opacity: 1) + position normale
```

**Classe CSS :** `.slide-container`

**Context :** Appliquée à chaque slide au moment de son affichage

**Sensation créée :** Le slide "flotte" vers le haut de manière douce lors de l'apparition

---

## 4️⃣ Animations de Statut — Pulsations & Glows

### **pulseGlow** (Pulsation d'Illumination)

**Timing :** Continu (indefinite)

**Mouvement :**
```
- 0% : Opacité 0.6 (légère)
- 50% : Opacité 1.0 (brillant)
- 100% : Opacité 0.6 (retour)
```

**Classe CSS :** `.pulse-glow`

**Usage :** Éléments à mettre en avant (badges, indicateurs actifs)

**Sensation créée :** Effet de "respiration" qui attire l'attention naturellement

---

### **scaleInX** (Expansion Horizontale)

**Timing :** Variable (généralement 0.8s)

**Mouvement :**
```
- Point de départ : Réduit horizontalement (scaleX(0))
- Point final : Taille normale (scaleX(1))
```

**Classe CSS :** `.scale-in-x`

**Usage :** Lignes horizontales, séparateurs, barres d'accentuation

**Sensation créée :** Effet de "révélation" progressive d'une ligne qui grandit

---

### **slideLeft** (Glissement Latéral)

**Timing :** Easing cinématique

**Mouvement :**
```
- Point de départ : Transparent + décalé à gauche (translateX(-32px))
- Point final : Opaque + position normale
```

**Classe CSS :** `.slide-left`

**Usage :** Éléments entrant du côté gauche

---

## 5️⃣ Animations Décoratives — Patterns Animés

### **sawaDrift** (Dérive du Pattern Sawa)

**Timing :** 30 secondes (très lent)

**Mouvement :** Continu et linéaire

```
- Point de départ : Position (0, 0)
- Point final : Décalage de (56px, 56px) en diagonal
- Puis recommence (boucle infinie)
```

**Classe CSS :** Appliquée via pseudo-éléments `::before` sur tous les slides

**Pattern :** Losanges géométriques Sawa (losange principal + losange intérieur + point central)

**Opacités :**
- Sur fonds sombres : Très transparent (opacity: 0.035 à 0.055)
- Sur fonds clairs : Très transparent (opacity: 0.025 à 0.05)

**Sensation créée :** Texture culturelle subtile qui se déplace imperceptiblement, rappelant le mouvement du fleuve

---

## 6️⃣ Synergies & Coordination Temporelle

### Orchestration Multi-Couches

Chaque slide combine plusieurs animations :

**Exemple — Slide P1_S1_Ouverture :**

```
t=0s ─ Slide apparaît
       ├─ slideFadeIn (0-0.7s)
       └─ Background Sawa commence à déraper

t=0.1s ─ Eyebrow commence à monter
         └─ .fade-up avec delay 0.1s

t=0.3s ─ Ligne 1 du titre commence à monter
         └─ .fade-up avec delay 0.3s

t=0.6s ─ Ligne 2 du titre commence à monter
         └─ .fade-up avec delay 0.6s

t=1.1s ─ Texte grisé commence à monter
         └─ .fade-up avec delay 1.1s

t=2.0s ─ Estampille éditoriale apparaît en fondu
         └─ .fade-in avec delay 2s

(Parallèlement) ─ WouriWaves ondule continuellement
                  ├─ Couche profonde (14s cycle)
                  ├─ Midground (11s cycle)
                  └─ Surface (8s cycle)

(Parallèlement) ─ Pattern Sawa dérive
                  └─ sawaDrift (30s cycle)
```

### Easing Cinématique Unifié

Toutes les animations de mouvement utilisent l'easing `cubic-bezier(0.16, 1, 0.3, 1)` qui crée :
- Accélération progressive au début
- Légère "rebondissement" à la fin
- Sensation naturelle et cinématographique

---

## 7️⃣ Chaînes Animées par Slide

### P1_Problematique — Le Fleuve Coule

**Thématique :** Profondeur historique et révélation progressive

- Vagues WouriWaves dominent
- Textes en fade-up créent une révélation narrative
- Pattern Sawa dérive lentement en arrière-plan

### P2_Plateforme — La Solution Numérique

**Thématique :** Clarté architecturale

- TriangleNetwork s'illumine/pulse
- Textes en fade-up présentent les 3 composantes
- Iconographie SVG des features peut animer à l'arrivée

### P3_Diaspora — Le Monde Connecté

**Thématique :** Flux mondial

- WorldMap s'anime avec lignes diaspora
- Textes en fade-up montrent les connexions
- Points de concentration pulsent (pulseGlow)

---

## 8️⃣ Règles de Timing

### Délais d'Animation Recommandés

```
Eyebrow/Caption      : delay 0.1s
Titre ligne 1        : delay 0.3s à 0.5s
Titre ligne 2        : delay 0.6s à 0.8s
Subtitle/Body        : delay 1.0s à 1.3s
Annotations/Accents  : delay 1.5s à 2.0s
```

### Durées Standard

```
Fade-up/Fade-down    : 1.0s
Fade-in              : 1.0s
Slide entrée         : 0.7s
Pattern dérive       : 30s (infini)
SVG vagues           : 8-14s par couche (infini)
```

---

## 9️⃣ Performance & Optimisations

### GPU-Accelerated

- `will-change: transform` sur `.slide-dark::before` (pattern dérive)
- Utilisation de `transform` et `opacity` (performants)
- Pas d'animation sur `left`, `top` (coûteux)

### Considérations Browser

- Animations suffisamment lentes pour rester fluides
- Pas de flashing ou clignotement
- Accessibilité : Les animations sont décoratives et ne bloquent pas la lecture

---

## 🔟 Résumé Visuel

```
┌─────────────────────────────────────────────────────────┐
│ SLIDE APPARITION (slideFadeIn)                          │
│ ↓ 0.7s avec easing cinématique                         │
├─────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────┐ │
│ │ Pattern Sawa dérive continuellement (sawaDrift)    │ │
│ │ ↘ 30s linéaire, très transparent                  │ │
│ └─────────────────────────────────────────────────────┘ │
│                                                         │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ CONTENU TEXTE                                       │ │
│ │                                                     │ │
│ │ ↑ EYEBROW (fade-up, delay 0.1s, 1.0s)            │ │
│ │ ↑ TITRE LIGNE 1 (fade-up, delay 0.3s, 1.0s)      │ │
│ │ ↑ TITRE LIGNE 2 (fade-up, delay 0.6s, 1.0s)      │ │
│ │ ↑ SUBTITLE (fade-up, delay 1.0s, 1.0s)           │ │
│ │                                                     │ │
│ └─────────────────────────────────────────────────────┘ │
│                                                         │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ SVG ARRIÈRE-PLAN                                    │ │
│ │ (WouriWaves / TriangleNetwork / WorldMap)          │ │
│ │                                                     │ │
│ │ ≈ Vagues/Pulse/Flux — Continuellement              │ │
│ │ ≈ Parallaxe multi-couches                          │ │
│ │ ≈ Cycles : 8s, 11s, 14s, 30s (non-synchronisés)   │ │
│ │                                                     │ │
│ └─────────────────────────────────────────────────────┘ │
│                                                         │
│ ESTAMPILLE ÉDITORIAL (fade-in, delay 2.0s, 1.0s)     │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 🎯 Objectif Global

Ces animations créent **une progression narrative cinématographique** où :

1. **Le slide arrive d'en bas** (slideFadeIn) — Sensation d'entrée
2. **Les textes montent progressivement** (fade-up en cascade) — Sensation de révélation  
3. **Les SVG s'animent en parallèle** (WouriWaves, patterns) — Sensation de vivacité
4. **Le pattern Sawa dérive lentement** (sawaDrift) — Sensation de continuité culturelle
5. **Toutes les animations dialoguent** — Harmonie cinématographique

Le résultat est une **présentation immersive et fluide** qui maintient l'attention sans surcharger l'écran.
