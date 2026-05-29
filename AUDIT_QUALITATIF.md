# AUDIT ÉDITORIAL ET ARTISTIQUE — NGONDO DIGITAL
## Présentation institutionnelle React 18 + Vite — 30 slides / 3 sections

**Commanditaire :** Ngondo Digital  
**Format :** Présentation React 18 + Vite, 30 slides, 3 sections (P1 · P2 · P3)  
**Date d'audit :** 29 mai 2026  
**Studio d'évaluation :** Direction artistique senior — niveau publication institutionnelle internationale

---

## MÉTHODOLOGIE ET 7 PRINCIPES D'ÉVALUATION

Cet audit applique la grille d'exigence d'une direction artistique de niveau publication culturelle internationale — celle que l'on attendrait d'un Louvre Abu Dhabi, d'un musée des Confluences ou d'une institution de l'UNESCO. Il ne s'agit pas de juger la compétence technique de l'exécution, mais d'évaluer si chaque slide atteint le niveau de cohérence, d'intention et d'autorité visuelle que mérite le sujet : la mémoire d'un peuple.

### Principe 1 — Cohérence de palettе
Le système de design définit quatre couleurs : `--blue-primary #1655C0`, `--blue-deep #071228`, `--orange #E87722`, `--off-white #F5F7FA`. Toute couleur extérieure à ce système (rouge sang, cyan React, vert sémaphore, rouge alarme) est une violation éditoriale, pas un choix. Un système de couleurs pour une institution culturelle est un acte de positionnement identitaire. Chaque entorse dilue ce positionnement.

### Principe 2 — Hiérarchie typographique intentionnelle
Oswald 700 est une décision forte. Son registre est monumental, presque lapidaire. Il porte naturellement l'autorité historique. Barlow Condensed est plus fonctionnel, informationnel. L'audit évalue si chaque slide tire parti de cette dualité ou si elle la neutralise en uniformisant les échelles. Les tailles définies par `clamp()` sont évaluées non seulement pour leur justesse responsive, mais pour leur rapport au sens du contenu.

### Principe 3 — Animation signifiante vs animation décorative
Une animation est signifiante quand elle révèle une information, souligne une tension, ou crée une expérience temporelle liée au contenu. Elle est décorative — ou pire, bruyante — quand elle remplit un vide, compense un manque de contenu ou imite les conventions SaaS. L'audit distingue systématiquement ces deux catégories.

### Principe 4 — Densité éditoriale vs silence visuel
Un slide pour une institution culturelle n'est pas une infographie LinkedIn. Le silence, le blanc, l'espace non utilisé sont des décisions éditorielles de la même importance que le contenu placé. Plusieurs slides de cette présentation remplissent chaque zone disponible. C'est un réflexe de designer insécure, pas d'éditeur confiant.

### Principe 5 — Voix éditoriale cohérente
La présentation oscille entre le registre poétique-mémoriel ("Le Wouri coule depuis des siècles"), le registre corporate-SaaS ("6 sources de revenus. 0 compromis sur le sacré"), et le registre technique-développeur (stack AWS, React vs Next.js). Ces trois registres sont incompatibles dans une seule présentation institutionnelle. L'audit identifie chaque rupture de voix.

### Principe 6 — Respect de la charge symbolique du sujet
Le Ngondo est une institution sacrée pluriséculaire. Certains choix visuels ou lexicaux (la comparaison Kickstarter, les shimmer cards génériques, les silhouettes Flaticon) traitent ce sujet avec la légèreté d'un pitch de startup. L'audit nomme ces moments de dissonance.

### Principe 7 — Intégrité structurelle de la composition
Chaque slide a une composition. L'audit évalue si cette composition est intentionnelle (tension, équilibre, direction du regard, point focal unique) ou accidentelle (addition d'éléments sans hiérarchie spatiale réfléchie).

---

## GRILLE DES VERDICTS

| Verdict | Définition |
|---|---|
| **Acceptable** | Le slide atteint le niveau requis. Seuls des ajustements de finition sont nécessaires. |
| **À retravailler** | Le slide est fonctionnel mais présente des faiblesses structurelles ou typographiques corrigeables sans tout reconstruire. |
| **À refondre** | La conception de base est inadéquate. Le slide doit être repensé depuis la composition. |

---

## SECTION P1 — PROBLÉMATIQUE / WHY (8 slides)

---

### P1/S1 — Ouverture "Le Wouri coule…"

**Verdict :** Acceptable

**Ce qui fonctionne :**
- Le texte en quatre lignes staggerées crée une temporalité poétique juste : on lit le fleuve avant de lire la menace. La structure narrative est irréprochable.
- L'opacité choisie pour les WouriWaves (0.6) et le logo (0.4) établit une hiérarchie de profondeur qui fonctionne : le fond respire sans écraser le texte.
- L'absence de sous-titre, de date et de citation est une décision éditoriale courageuse et correcte. Le silence est ici du contenu.

**Ce qui trahit le niveau "template" :**
- Les quatre animations staggerées simultanées sont trop mécaniques dans leur séquencement. Un fade-up cadencé à intervalles identiques produit un effet de défilement PowerPoint plutôt qu'une révélation organique. La quatrième ligne — "elles, peuvent s'effacer" — devrait arriver avec un temps de latence supplémentaire, pour que la menace atterrisse dans le silence.
- L'eyebrow "NGONDO DIGITAL — OUVERTURE" est redondant avec la nature même du slide. Il nomme ce que le slide doit faire ressentir, pas dire.
- La taille `clamp(2.8rem, 5vw, 5rem)` est généreuse mais les quatre lignes de texte sont-elles traitées typographiquement comme une strophe ou comme quatre titres autonomes ? Si les interlignes ne sont pas différenciés entre les deux premières lignes (description) et les deux dernières (rupture), la tension poétique s'aplatit.

**Manque critique :**
- Aucune respiration sonore ou tactile entre "depuis des siècles" et "mais les mémoires". La virgule syntaxique ne suffit pas visuellement. Un traitement différencié — variation d'opacité, de graisse, ou d'interligne — entre les deux hémistiches transformerait ce slide de belle introduction en ouverture monumentale.

**Stratégie d'élévation :**
La quatrième ligne "elles, peuvent s'effacer" mérite un traitement typographique distinct — soit une légère réduction de taille (4.2rem vs 5rem), soit une opacité de départ plus faible (0 → 1 sur 800ms au lieu de 600ms), de façon à ce que la conclusion arrive comme une constatation grave, pas comme un titre de plus. Supprimer l'eyebrow "OUVERTURE" : le slide n'a pas besoin d'être annoncé. Si une marque de navigation est nécessaire, un discret indicateur de section en bas à droite suffit. L'animation stagger devrait avoir des intervalles croissants (200ms, 300ms, 400ms, 600ms) pour créer une accélération émotionnelle vers la chute.

---

### P1/S2 — 300 ANS / 0

**Verdict :** À retravailler

**Ce qui fonctionne :**
- L'opposition typographique 300/0 est une des décisions les plus fortes de toute la présentation. Le contraste numérique dit tout en deux caractères.
- L'utilisation de `clamp(4rem, 9vw, 9rem)` pour les deux chiffres crée une monumentalité appropriée. La grille 60/40 asymétrique est juste.
- La timeline SVG à 4 jalons est une bonne idée structurelle : elle ancre les 300 ans dans le réel historique sans surcharger.

**Ce qui trahit le niveau "template" :**
- Le rouge #8B0000 pour le "0" est une violation de palette. Ce n'est pas une couleur du système de design. La tension 300/0 n'a pas besoin d'une couleur d'alarme pour fonctionner — l'absence de couleur (blanc pur sur fond clair, ou une opacité réduite du bleu primaire) serait plus puissante et plus cohérente. Le rouge sang est un commentaire, pas une décision.
- Les deux eyebrows "HISTOIRE INSTITUTIONNELLE" et "PRÉSENCE NUMÉRIQUE OFFICIELLE" sont utiles pour identifier les colonnes, mais leur traitement symétrique est trop équilibré pour une slide qui dit précisément que ces deux réalités sont en déséquilibre radical.
- L'absence de "sous-titre conceptuel" est signalée comme un manque dans la description — c'est juste. La grille visuelle dit "300 ans vs 0" mais ne dit pas encore "et c'est inacceptable". La dimension prescriptive de la slide est absente.
- Les deux paragraphes descriptifs sous chaque chiffre ont probablement la même longueur et la même taille de corps. Ce parallélisme formel contredit la violence du déséquilibre qu'on veut montrer.

**Manque critique :**
- La timeline SVG en bas de slide est une bonne idée mal placée. Elle appartient visuellement à la colonne gauche (les 300 ans) mais s'étend sur la totalité de la largeur, ce qui crée une fausse symétrie. La repositionner strictement sous les 300 ans — en laissant la colonne droite du "0" vide sous le chiffre — dirait visuellement ce qu'aucun texte ne pourrait dire aussi efficacement.

**Stratégie d'élévation :**
Remplacer le rouge #8B0000 par le blanc pur (fond dark) ou par une version désaturée de `--off-white` à 40% d'opacité : le "0" doit être creux, absent, pas alarmiste. Traiter les deux paragraphes de description avec des longueurs intentionnellement asymétriques — le paragraphe sous "0" devrait être plus court, presque elliptique. Restreindre la timeline au tiers gauche de la slide. Ajouter en bas de la colonne droite, en Barlow Condensed italique 0.9rem, une seule ligne : "Aucun." — pour répondre à la question implicite "combien de présences officielles numériques ?".

---

### P1/S3 — Érosion Silencieuse

**Verdict :** À retravailler

**Ce qui fonctionne :**
- Le titre "Érosion Silencieuse" est éditorialement fort. L'idée d'un processus invisible et continu est juste pour décrire la perte mémorielle.
- La timeline verticale orange sur le bord gauche est une bonne décision structurelle — elle introduit la temporalité sans ajouter de texte.
- Les trois concepts (mémoire orale / canal / récit non validé) couvrent les trois dimensions du problème de façon cohérente et complémentaire.

**Ce qui trahit le niveau "template" :**
- La grille 3 colonnes égales avec icône en haut de chaque colonne est le pattern le plus générique qui existe dans la présentation SaaS/corporate. Ce layout existe textuellement dans 90% des pitch decks de startups technologiques. Il dit "slide de features", pas "glissement mémoriel".
- Les icônes à 56px en tête de colonne transforment des concepts civilisationnels en rubriques de landing page. Une icône de "mémoire orale" n'existe pas — ce qu'on utilise à la place (une oreille ? un micro ?) est une métonymie pauvre qui réduit le concept.
- La métrique en 2rem orange au bas de chaque colonne ressemble à un KPI de tableau de bord. Quel est le sens de mettre un chiffre sur l'érosion d'une tradition orale ?
- L'absence de "chapeau éditorial" est signalée — c'est un vrai manque. Le titre h2 en `clamp(1.8rem, 3vw, 3rem)` n'est pas assez fort pour porter seul la charge du contenu.

**Manque critique :**
- Le layout en trois colonnes égales impose une lecture synchrone et parallèle, alors que les trois phénomènes décrits sont séquentiels et cumulatifs : l'absence de canal aggrave l'absence de mémoire orale, qui aggrave l'invalidation du récit. La composition doit dire cette progression, pas cette équivalence.

**Stratégie d'élévation :**
Abandonner la grille 3 colonnes égales au profit d'une composition en cascade ou en progression. Les trois blocs pourraient avoir des hauteurs croissantes (ou décroissantes) pour signifier l'accumulation. Supprimer les icônes ou les remplacer par des éléments typographiques — un chiffre d'ordre en très grand, en opacité 0.06, derrière chaque bloc, serait infiniment plus fort. Remplacer les métriques-KPI par des phrases laconiques, de type constatation : une ligne en Barlow Condensed à 0.95rem, style "carton de fin de documentaire". Ajouter un chapeau éditorial de deux lignes en Barlow italique avant le titre h2.

---

### P1/S4 — La Problématique Centrale

**Verdict :** À retravailler

**Ce qui fonctionne :**
- La question centrale est excellente : "Comment une institution pluriséculaire prend-elle le contrôle de son propre récit numérique — sans trahir ce qui la rend sacrée ?" C'est précis, tendu, et légitime.
- La mise en gras de "contrôle" via le soulignement orange est une intention juste — ce mot est le pivot sémantique.
- Les trois piliers SAUVEGARDER / VALORISER / TRANSMETTRE en bas de slide fonctionnent comme une réponse structurelle à la question.

**Ce qui trahit le niveau "template" :**
- Le soulignement animé en SVG sous "contrôle" ressemble à un effet de tutoriel YouTube ou de landing page "explicative". Pour une institution culturelle, cette animation pédagogique est condescendante : elle explique ce qu'il faut retenir, comme si l'auditoire ne pouvait pas le déduire.
- La mise en `#1655C0` du mot "sacrée" est trop littérale. La sacralité n'est pas bleue. Ce traitement rappelle la hiérarchie des mots-clés dans les slides de consulting.
- "Aucun silence visuel — chaque zone remplie" : la description dit elle-même le problème. La question posée est d'une densité conceptuelle qui demande du respir autour d'elle. L'entourage de piliers en bas presse la question contre le bord supérieur.
- Le fond blanc avec texte centré est le layout par défaut quand on n'a pas de décision de composition. Ce contenu mérite un traitement plus intentionnel.

**Manque critique :**
- La question ne doit pas être accompagnée. Elle doit occuper le slide presque seule, avec suffisamment de silence autour pour qu'elle ait du poids. Les trois piliers appartiennent à la slide suivante ou à un slide de transition. Leur présence ici dilue la charge de la question.

**Stratégie d'élévation :**
Retirer les trois piliers du bas, ou les réduire à un élément discret (un simple séparateur orange avec trois mots en 0.75rem, presque invisibles). Laisser la question en plein centre de slide, avec une marge verticale de 25% au-dessus et en dessous. Supprimer l'animation de soulignement — ou la remplacer par une apparition différée du tiret cadratin "—" après une pause de 1.2 secondes, ce qui crée une tension narrative sans être didactique. La mise en couleur de "sacrée" peut rester mais devrait être `--orange` plutôt que `--blue-primary` : le sacré est la chaleur, pas l'institution.

---

### P1/S5 — Triangle Écosystème

**Verdict :** Acceptable

**Ce qui fonctionne :**
- La métaphore du triangle comme écosystème est visuellement efficace et mémorisable. Elle structure la réalité en une forme géométrique simple.
- La grille 40/60 en faveur du visuel est un bon équilibre. Le texte n'étouffe pas le SVG.
- Le logo central à 0.2 d'opacité dans le SVG est une belle décision : il est présent comme une signature, pas comme une imposition.

**Ce qui trahit le niveau "template" :**
- Le titre "Trois plateformes. Une identité. Un écosystème." suit le pattern exact du "X choses. Y résultat." omniprésent dans les pitchs tech. Le rythme ternaire en phrases courtes est efficace mais prévisible.
- L'adjectif "unique en Afrique centrale" dans le paragraphe de description est une claim de marketing qui demande à être substantiée ou supprimée. Dans une présentation institutionnelle, les superlatifs non sourcés affaiblissent la crédibilité.
- Les "particules et glow" mentionnés comme améliorations du SVG risquent d'esthétiser la technicité plutôt que de symboliser la connexion culturelle. Un glow sur un SVG institutionnel est rarement la bonne décision.

**Manque critique :**
- Le contenu textuel de gauche (eyebrow + titre + paragraphe) est trop générique pour ce slide. Le paragraphe décrit l'architecture numérique, pas ce que cette architecture permet culturellement. Il manque une ligne d'ancrage : qu'est-ce que ces trois plateformes font ensemble que chacune ne peut pas faire seule ?

**Stratégie d'élévation :**
Réécrire le titre en sortant du pattern "X. Y. Z." : trouver une formulation qui nomme la relation entre les trois entités plutôt que leur liste. Supprimer ou fortement réduire les effets de particule/glow — les remplacer par des lignes de connexion qui s'animent en séquence pour montrer les flux de donnée ou de mémoire entre les plateformes. Reformuler la claim "unique en Afrique centrale" en une constatation factuelle ou la supprimer. Ajouter sous le triangle une seule ligne en Barlow Condensed 0.9rem : les noms des trois plateformes (ngondo.cm / app.ngondo.cm / diaspora.ngondo.cm) pour ancrer le visuel dans le réel.

---

### P1/S6 — Pont Culturel (diagonal)

**Verdict :** À retravailler

**Ce qui fonctionne :**
- La composition split-background (sombre/clair) avec diagonal est une décision visuelle courageuse qui dit formellement ce que le texte dit sémantiquement : deux mondes, une ligne de passage.
- La ligne orange diagonale avec glow est l'un des éléments graphiques les plus distinctifs et les plus justes de toute la présentation.
- L'énumération géographique "Douala — Paris. Wouri — Seine." fonctionne bien : le parallélisme toponymique est à la fois poétique et géopolitique.

**Ce qui trahit le niveau "template" :**
- Les trois métriques en bas (10+ PAYS / 500 MEMBRES AN 1 / 15M FCFA AN 2) transforment la fin d'un slide poétique en slide de traction de pitch de startup. Ce passage abrupt du registre lyrique au registre financier est une rupture éditoriale majeure.
- "Même peuple, même mémoire, même plateforme." — la troisième clause "même plateforme" dégrade les deux premières. La plateforme n'est pas au même niveau symbolique que le peuple et la mémoire. Ce zeugma est involontaire et inexact.
- L'absence de traitement "GPS toponymique" mentionné dans la description est un vrai manque : Paris, Bruxelles, la Seine ne sont que des mots ici. Un traitement subtil — coordonnées géographiques en Barlow 0.7rem, très discrètes — créerait une épaisseur documentaire.
- Les métriques 500/15M sont répétées ailleurs dans la présentation (P3/S2, P3/S11). Cette répétition systématique sans évolution du chiffre fragilise la crédibilité des projections.

**Manque critique :**
- La métrique financière (15M FCFA AN 2) n'a pas sa place sur ce slide. Elle appartient au slide de modèle économique. Sa présence ici contamine le registre poétique et crée une dissonance qui nuit à la mémorabilité des deux premiers chiffres (10+ pays, 500 membres) qui, eux, sont à leur place.

**Stratégie d'élévation :**
Supprimer la métrique 15M FCFA de ce slide. Reformuler la troisième clause : "Même peuple, même mémoire, même espace." ou simplement finir sur "même mémoire." en laissant la plateforme implicite. Traiter les noms de villes avec une légère différence : Douala en Oswald blanc (côté sombre), Paris en Oswald noir (côté clair) — pour que la composition formelle épouse la sémantique. Ajouter des coordonnées géographiques en micro-typographie sous chaque nom de ville.

---

### P1/S7 — Pérennisation

**Verdict :** Acceptable

**Ce qui fonctionne :**
- Le mandala SVG avec 4 anneaux rotatifs est l'élément graphique le plus profondément juste de la présentation. Il dit la cyclicité, la continuité, l'astronomie culturelle. L'animation SMIL est le bon choix technique pour ce type de composition.
- La phrase en dessous — "dans 200 ans, un enfant Sawa pourra encore entendre la voix de ses ancêtres" — est probablement la meilleure phrase de toute la présentation. Elle est concrète, émotionnelle et temporellement exacte.
- Le layout symétrique (phrase au-dessus / mandala / phrase en dessous) crée une structure d'autel ou de fronton d'inscription. C'est juste pour ce sujet.

**Ce qui trahit le niveau "template" :**
- "Numériser n'est pas moderniser pour l'image." — cette phrase du dessus est une thèse défensive, pas une ouverture. Elle répond à une objection avant qu'on l'ait formulée. Dans une présentation de conviction, on n'anticipe pas l'objection sur le slide même.
- Le fond blanc pour ce slide — alors que le mandala est un symbole de profondeur et de nuit astronomique — est un choix de fond par défaut. Ce slide mérite le fond sombre ou un fond --blue-deep.
- L'eyebrow "PÉRENNISATION" est trop administratif pour l'objet du slide. Le concept de pérennisation appartient à un rapport de gestion, pas à une évocation de l'ancestralité.

**Manque critique :**
- Le mandala tourne, mais il tourne de façon continue et uniforme. Une modulation de vitesse — une légère pulsation, un ralentissement périodique — créerait une respiration qui renforcerait l'analogie avec un rythme vivant, organique, mémoriel.

**Stratégie d'élévation :**
Passer le fond en `--blue-deep #071228`. Reformuler la phrase du haut en positif et en mystère plutôt qu'en défense : "Certaines choses ne changent pas en étant nommées. Elles s'ancrent." Supprimer l'eyebrow ou le remplacer par une date symbolique en Barlow Condensed ultra-light : "2226" — dans deux cents ans. Ajouter une variation de vitesse à l'animation SMIL (ease-in-out avec période de 8s plutôt que linéaire) pour donner au mandala un souffle plutôt qu'un moteur.

---

### P1/S8 — Clôture P1

**Verdict :** Acceptable

**Ce qui fonctionne :**
- "L'urgence est culturelle." en orange pulsant est le moment le plus fort de la section P1. Le mot "urgence" + la couleur + l'animation créent une injonction qui fonctionne sans être agressive.
- La hiérarchie des deux lignes (blanc / orange) est parfaitement lisible et mémorable.
- Le paragraphe en setup "Nous avons les outils. Nous avons la vision. Nous avons l'équipe. Il nous faut la décision." est la meilleure construction rhétorique de toute la présentation — l'anaphore mène exactement là où il faut.

**Ce qui trahit le niveau "template" :**
- Le pill-badge "PRÉSENTATION SUIVANTE : NGONDO.CM" en bas de slide est une intrusion d'interface dans un espace d'émotion. Ce badge ressemble à un bouton "Suivant" de navigation UX. Dans une présentation orale devant une audience, cette signalétique de navigation est déplacée.
- Les WouriWaves à 0.15 d'opacité sont très retenues — peut-être trop. Sur un slide de clôture à fort impact, une opacité légèrement plus haute (0.22-0.25) créerait une présence de fond plus solennelle.
- L'animation de pulsation orange sur "L'urgence est culturelle." doit être choisie avec soin : une pulsation trop rapide (< 2s) est nerveuse, une pulsation lente (3-4s) est solennelle. Le registre doit être celui du tambour, pas du clignotant.

**Manque critique :**
- Le paragraphe "Il nous faut la décision." est suivi immédiatement du pill-badge. Ce badge détruit le silence qui devrait suivre cette phrase. Après "Il nous faut la décision.", il doit y avoir du vide. La slide devrait se terminer là, sans appel à l'action de navigation.

**Stratégie d'élévation :**
Supprimer le pill-badge ou le déplacer dans un espace discret (coin inférieur gauche, en Barlow 0.75rem, opacité 0.5) pour ne pas interférer avec la charge émotionnelle du texte central. Régler l'animation de pulsation orange sur une durée de 3.5s avec `ease-in-out` — l'effet doit ressembler à une respiration, pas à un clignotant d'urgence. Augmenter légèrement l'opacité des WouriWaves à 0.22.

---

## SECTION P2 — PLATEFORME NGONDO.CM (10 slides)

---

### P2/S1 — Ouverture P2

**Verdict :** À retravailler

**Ce qui fonctionne :**
- Le logo centré sur fond sombre avec "NGONDO.CM" en orange display est une ouverture de section nette et lisible. L'identité du projet est immédiatement posée.
- Le pattern losange en arrière-plan (aria-hidden, href corrigé) est une décision texturale pertinente — il apporte une densité visuelle sans concurrencer le texte.
- L'eyebrow "PROJET 2 — SITE INSTITUTIONNEL" remplit son rôle de signalétique de section.

**Ce qui trahit le niveau "template" :**
- La composition centrée unique est la composition par défaut quand on n'a pas de décision éditoriale. Après une P1 qui a su créer des tensions formelles (diagonal, split, colonnes asymétriques), une ouverture de section entièrement centrée est une régression.
- L'absence de table des matières ou de structure éditoriale signalée dans la description est un vrai problème pour une section de 10 slides. Le public ne sait pas ce qui l'attend.
- Le paragraphe de description placé sous le logo sur un slide d'ouverture est trop chargé. Un slide d'ouverture de section devrait créer de l'appétit, pas de l'information.

**Manque critique :**
- Il n'y a pas de "promesse" de section. Ce slide dit "voici le projet 2" mais ne dit pas "voici ce que vous allez comprendre que vous ne savez pas encore". Une ligne de promesse éditoriale transformerait l'ouverture en invitation.

**Stratégie d'élévation :**
Déplacer le paragraphe de description vers le slide P2/S2 ou le supprimer entièrement. Ajouter une seule phrase de promesse en Barlow Condensed italique, 1.1rem, en blanc à 70% d'opacité, sous "NGONDO.CM" : une phrase qui crée l'attente plutôt que de la satisfaire immédiatement. Envisager une composition asymétrique : le logo et le nom de plateforme à gauche-centre, le pattern losange animé à droite, créant un mouvement directionnel vers la suite.

---

### P2/S2 — Design System

**Verdict :** À retravailler

**Ce qui fonctionne :**
- Le titre "L'interface parle avant même qu'on la lise." est l'un des meilleurs titres de la présentation. Il est précis, méta, et justifie l'existence du slide.
- Les explications des significations culturelles du bleu et de l'orange sont une bonne décision éditoriale : elles ancrent le design system dans la culture, pas dans la convention.
- La grille 55/45 est un bon équilibre pour ce contenu mixte.

**Ce qui trahit le niveau "template" :**
- Les swatches de 80px hauteur en grille 2x2 sont la présentation la plus générique d'un système de couleurs. Dans n'importe quel styleguide SaaS, on trouve exactement ce format. Pour une institution culturelle, les couleurs méritent un traitement plus narratif — leur origine, leur symbolique, leur usage.
- "60% NEUTRE. 30% BLEU. 10% ORANGE." sous forme de blocs de texte plutôt que de diagramme proportionnel est un problème de communication visuelle. Si les proportions sont importantes (et elles le sont), elles doivent être montrées, pas listées. Un simple ratio visuel — trois bandes de largeur proportionnelle — dirait immédiatement ce que le texte dit laborieusement.
- Le spécimen Oswald "NGONDO" à 3.4rem est bien dimensionné, mais l'absence de contexte d'usage (que dit Oswald sur ce mot ? quelle connotation monumentale porte-t-il ?) le rend purement décoratif.

**Manque critique :**
- La démonstration des proportions 60/30/10 doit être visuelle. Un texte qui dit "30% bleu" sans le montrer est une promesse non tenue sur un slide de design system — c'est précisément le slide où "l'interface parle avant même qu'on la lise" devrait être démontré, pas seulement affirmé.

**Stratégie d'élévation :**
Remplacer les blocs de texte 60/30/10 par une bande horizontale proportionnelle en trois sections colorées (avec les proportions exactes), annotée en Barlow 0.8rem. Traiter les swatches avec plus d'information : sous chaque couleur, deux lignes — le hex et un mot symbolique (ex. `#1655C0 / Profondeur`, `#E87722 / Feu sacré`). Envisager d'intégrer un court exemple de composition dans le coin du slide qui illustre le système en action plutôt qu'en liste.

---

### P2/S3 — Vitrine Institutionnelle

**Verdict :** Acceptable

**Ce qui fonctionne :**
- Le QR code mockup SVG avec finder patterns, breadcrumb, SHA-256 et mini-timeline est un des éléments les plus riches et les plus distinctifs de la présentation. Il dit l'infalsifiabilité par la forme même, pas seulement par le texte.
- "Chaque communiqué officiel est désormais infalsifiable." est un titre performatif fort. Il ne décrit pas une fonctionnalité, il fait une promesse légale et institutionnelle.
- L'IconShield card en fin de colonne droite est cohérente avec la sémantique du slide.

**Ce qui trahit le niveau "template" :**
- Les 4 feature rows avec icônes animées (flèches) sur la colonne droite sont un retour au pattern "liste de fonctionnalités" que ce slide avait réussi à éviter sur sa partie gauche. La richesse sémiotique du QR code mockup n'est pas prolongée dans la liste de droite.
- Le SHA-256 visible dans le mockup est un détail d'intégrité technique pertinent, mais s'il n'est pas expliqué oralement, il crée de la complexité sans valeur ajoutée pour un public non technique.
- Les flèches animées dans les feature rows créent un mouvement de direction horizontal qui entre en concurrence avec la lecture de gauche à droite.

**Manque critique :**
- Il manque un usage contextuel. Le slide explique le système de validation mais ne montre pas un exemple concret : "Le communiqué du 15 mars 2025 / Assemblée Ngondo de Douala / Validé et signé par [titre]". Un exemple fictif mais réaliste créerait une crédibilité immédiate que la description technique ne peut pas atteindre.

**Stratégie d'élévation :**
Intégrer dans le QR code mockup un exemple de communiqué fictif avec titre, date et signataire — même en texte très petit, la présence d'un contenu réaliste transforme un schéma en démonstration. Remplacer les feature rows animées par un format plus institutionnel : quatre déclarations courtes en Oswald 1rem, précédées d'un tiret long, sans icône. Conserver l'IconShield card mais la dimensionner pour qu'elle soit le point focal de fermeture de la colonne droite.

---

### P2/S4 — Villages

**Verdict :** À retravailler

**Ce qui fonctionne :**
- La carte côtière SVG avec 8 pins animés est visuellement immédiate : elle ancre la plateforme dans une géographie réelle et spécifique.
- "30 villages documentés au lancement" est un chiffre précis et crédible (pas "30+" ou "des dizaines de").
- Les 3 feature bullet cards avec bordure orange à gauche créent une hiérarchie lisible.

**Ce qui trahit le niveau "template" :**
- La grille 50/50 symétrique traite le contenu et la carte comme des équivalents. La carte devrait dominer (60-65% de largeur) : c'est l'argument visuel principal, pas l'accompagnement du texte.
- Les 8 pins qui pulsent simultanément créent un bruit visuel. Une animation séquentielle — les pins s'allument l'un après l'autre, de sud en nord — raconterait une géographie plutôt que d'afficher une liste.
- L'eyebrow "HISTOIRE DES VILLAGES" n'est pas ce que le slide montre. Il montre la documentation et la numérisation des villages, pas leur histoire. Le titre est inexact.
- Les feature cards de gauche restent dans l'abstraction ("documentation", "contenu") sans ancrage géographique ou narratif.

**Manque critique :**
- Aucun village n'est nommé. La carte a 8 pins mais aucun nom de village n'est visible. Dans une présentation sur la mémoire et l'identité d'un peuple, ne pas nommer les villages sur une carte de leurs territoires est une occasion manquée considérable. Les noms sont du contenu, pas de la décoration.

**Stratégie d'élévation :**
Redimensionner la carte à 60% de la largeur du slide. Ajouter les noms de villages sous ou à côté des pins (en Barlow Condensed 0.75rem, blanc sur fond sombre). Remplacer l'animation de pulsation simultanée par une animation séquentielle (délai progressif de 150ms entre chaque pin). Corriger l'eyebrow en "DOCUMENTATION DES VILLAGES" ou "LES VILLAGES SAWA". Ajouter dans la colonne gauche le nom d'un village avec une ligne de description pour démontrer ce que "documenter un village" signifie concrètement.

---

### P2/S5 — Encyclopédie

**Verdict :** À refondre

**Ce qui fonctionne :**
- L'idée d'une encyclopédie validée avec statuts de contenu (VALIDÉ / EN RÉVISION / RESTREINT) est conceptuellement forte et différenciante. Elle dit que la plateforme a une politique éditoriale, pas juste un CMS.
- Le badge de statut sur le mockup SVG est une bonne décision de communication produit.

**Ce qui trahit le niveau "template" :**
- Les trois couleurs de statut (vert #2E7D32, orange, rouge #8B0000) sont TOUTES les trois hors palette pour deux d'entre elles. Vert et rouge sang n'appartiennent pas au système de design. Un slide qui parle de la cohérence éditoriale de la plateforme ne peut pas utiliser des couleurs de feux de signalisation sur ses propres indicateurs.
- Les trois cercles de statut qui pulsent tous simultanément créent un triple clignotant qui ressemble à un tableau de bord d'alerte système, pas à un système éditorial culturel.
- Le pull-quote banner en haut (14px padding, 1rem) est traité comme une interface — une bandeau d'information — plutôt que comme une citation à part entière. Si le contenu de ce pull-quote est fort, il mérite un traitement typographique qui lui donne du poids, pas une bande de navigation.
- "50 entrées validées au lancement" : le chiffre est précis mais sa présentation comme headline est trop commerciale. C'est un chiffre de lancement produit, pas un acte éditorial.

**Manque critique :**
- Aucun exemple d'entrée encyclopédique n'est présent. Comme pour le slide des villages, l'absence de contenu réel (même fictif mais réaliste) dans le mockup transforme une démonstration en description. Montrer une entrée — avec titre, auteur, date de validation, 2 lignes de texte — dirait ce que le texte ne peut pas dire.

**Stratégie d'élévation :**
Remplacer le vert et le rouge par des variations du système existant : le statut VALIDÉ pourrait être `--blue-primary` (la confiance institutionnelle), EN RÉVISION en `--orange` à 60% d'opacité, RESTREINT en blanc à 30% d'opacité (l'invisible, le sacré non divulgué). Supprimer l'animation de pulsation sur les trois cercles — seul VALIDÉ pourrait avoir une légère lueur statique. Reformuler le pull-quote comme une vraie citation attribuée à une voix d'autorité. Intégrer une entrée exemple dans le mockup SVG.

---

### P2/S6 — Musée Digital

**Verdict :** À retravailler

**Ce qui fonctionne :**
- Le texte principal — "Un musée accessible depuis n'importe quel navigateur. Pas d'installation. Pas de visa. Juste le patrimoine Sawa." — est excellent. Le "Pas de visa." est une ligne forte qui nomme une réalité diasporique sans la dramatiser.
- Les 3 icônes mécaniques en bas (Museum, Globe, Mobile) sont fonctionnelles comme points de fermeture du slide.

**Ce qui trahit le niveau "template" :**
- Les 3 gallery cards de 220px avec shimmer animation simultané sont le pattern de skeleton loading de n'importe quelle app React. La shimmer animation dit "contenu en cours de chargement" — ce n'est pas le message qu'on veut passer pour un musée numérique. Elle représente l'absence de contenu, pas son abondance.
- Les trois cards identiques sans différenciation de contenu (même hauteur, même animation) sont une grille générique. Un musée numérique mérite une composition plus irrégulière — des formats différents, des dimensions variées — pour évoquer la richesse d'une collection.
- L'animation de shimmer sur trois cards simultanément crée un mouvement latéral de gauche à droite qui se répète trois fois en synchrone. C'est visuellement agité sans être signifiant.

**Manque critique :**
- Le slide ne montre aucun objet. Un musée sans objets est une salle vide. Même un seul objet fictif — une pirogue, un masque, un instrument — en image haute résolution dans l'une des cards remplacerait trois shimmer animations et dirait immédiatement ce qu'est ce musée.

**Stratégie d'élévation :**
Remplacer les shimmer cards par une composition asymétrique de cards avec des ratios différents (une grande, deux petites) contenant des images représentatives du patrimoine Sawa (photos d'archive ou visuels illustratifs). Supprimer la shimmer animation ou la remplacer par un fade-in progressif des images. Ajouter une ligne de capacité sous le titre : "Aujourd'hui : X objets numérisés. Objectif an 2 : Y." pour ancrer l'ambition dans une réalité mesurable.

---

### P2/S7 — Média Culturel

**Verdict :** À refondre

**Ce qui fonctionne :**
- Le diagramme orbital (LE NGONDO au centre, 4 formats à 90°) est une bonne idée de composition. Il dit visuellement que le Ngondo est le soleil et les formats sont ses planètes.
- L'idée de "profondeurs" pour les formats éditoriaux est une approche éditoriale sophistiquée.

**Ce qui trahit le niveau "template" :**
- Les `@keyframes` dans le scope global (inline dans `<style>`) constituent une pollution d'espace de noms et une dette technique. Mais au-delà de la technique, la présence de balises `<style>` inline dans un composant React signale une architecture fragmentée.
- L'absence d'exemples de titres pour n'importe lequel des 4 formats (Article, Podcast, Galerie, Vidéo) est un problème éditorial grave. Un média culturel sans exemples de contenus n'est pas un média, c'est un schéma fonctionnel.
- Les "3 profondeurs" dans la colonne droite avec progress rings inline sont un dispositif d'interface (barre de progression) appliqué à un concept éditorial (profondeur d'un article). C'est une métaphore quantitative pour un phénomène qualitatif.
- Le diagramme orbital traite les 4 formats comme des équivalents à 90° fixes. Mais Article, Podcast, Galerie et Vidéo n'ont pas la même importance, le même coût de production, ni la même audience. La composition devrait refléter cette différenciation.

**Manque critique :**
- Sans un seul exemple de titre pour l'un quelconque des formats, ce slide ne démontre rien sur le niveau éditorial visé. "Podcast" n'est pas un programme. "Article" n'est pas un angle. Il manque une ligne comme "Exemple : 'La cérémonie du Ngondo 1987 — archives inédites' · Durée : 42 min · Format Podcast."

**Stratégie d'élévation :**
Reconcevoir le slide autour d'un seul exemple de contenu mis en scène : une "une" fictive du média avec titre, visuel, format et auteur. Le diagramme orbital peut rester mais en arrière-plan, à 30% d'opacité, comme schéma de structure secondaire. Supprimer les progress rings (l'idée de "profondeur" est mieux exprimée par une métaphore textuelle que par une barre). Corriger les `@keyframes` inline en les déplaçant dans le module CSS du composant. Différencier les 4 nodes du diagramme en taille selon la priorité éditoriale.

---

### P2/S8 — Architecture Technique

**Verdict :** À retravailler

**Ce qui fonctionne :**
- Les 4 couches BACKEND / FRONTEND / BDD / INFRA avec label, technologie et justification est un format clair et efficient pour ce type de contenu technique.
- "Une stack choisie pour durer." est un bon titre — il dit l'ambition de pérennité technique en une phrase.
- Le green dot indicator en bas pour signaler l'open-source est une décision éditoriale propre.

**Ce qui trahit le niveau "template" :**
- Le `@keyframes slideLeft` injecté en inline dans une balise `<style>` — identique au problème de P2/S7 — est une faute d'architecture qui se répète. Dans une codebase React 18, ce pattern ne devrait pas exister.
- "Une stack choisie pour durer." est un titre de slide corporate. Dans le contexte de cette présentation culturelle, la durabilité technique mérite d'être liée à la durabilité mémorielle. Le titre ne crée pas ce pont.
- Le contenu de ce slide (BACKEND, BDD, INFRA) parle à un profil technique qui n'est probablement pas la cible principale de cette présentation institutionnelle. La technicité n'est pas justifiée ici si l'audience est des décideurs culturels ou institutionnels.

**Manque critique :**
- Il n'y a pas de lien entre l'architecture technique et la mission culturelle. Chaque justification de choix technologique ("pour durer", "scalable", "open-source") est technique. Aucune ne dit : "Ce choix garantit que les archives de 2025 seront encore lisibles en 2075." Le manque est éditorial, pas technique.

**Stratégie d'élévation :**
Reformuler le titre : "Une architecture qui dure autant que la mémoire qu'elle protège." Ajouter pour chaque couche une deuxième justification non-technique : à côté de la justification tech, une ligne de traduction éditoriale (ex. "PostgreSQL → Les données rituelles survivent aux migrations de version."). Corriger la pollution de scope global (@keyframes) en module CSS. Envisager de condenser ce slide et le suivant (Modèle Économique) en réservant l'architecture à un appendice technique.

---

### P2/S9 — Modèle Économique

**Verdict :** À retravailler

**Ce qui fonctionne :**
- "6 sources de revenus. 0 compromis sur le sacré." est un titre fort dans sa construction — l'opposition numérique/absolu dit quelque chose d'important sur la philosophie économique du projet.
- La bannière orange en bas "PUBLICITÉ MAÎTRISÉE : ANNONCEURS VALIDÉS — JAMAIS DE BANNIÈRES SUR LE CONTENU SACRÉ" est une déclaration d'intégrité bienvenue et nécessaire.
- 6 sources de revenus est un nombre crédible et structuré pour un modèle économique numérique.

**Ce qui trahit le niveau "template" :**
- Les 6 cartes en grille 3x2 identiques sont le layout de fonctionnalités d'une landing page SaaS. BOUTIQUE / LICENCES / API / BILLETTERIE / ADOPTION / PUBLICITÉ sont 6 mots isolés sans hiérarchie de priorité, sans volumétrie prévisionnelle, sans différenciation visuelle. On ne sait pas ce qui est la source principale ou la source la plus innovante.
- L'API comme source de revenus sur la liste d'une institution culturelle (aux côtés de BILLETTERIE et ADOPTION) mérite une note explicative. Dans ce contexte, "API" peut sembler incongru sans précision.
- La proximité du mot "PUBLICITÉ" avec "SACRÉ" — même dans une bannière de restriction — crée une association de termes qu'il vaut mieux éviter. Il serait plus fort de ne pas mettre le mot "publicité" dans la même phrase que "contenu sacré".

**Manque critique :**
- Il n'y a aucune information sur les ordres de grandeur par source. La grille 6 cartes identiques implique que les 6 sources contribuent également. Si la boutique représente 40% et l'API 5%, cette information transforme complètement la lecture du modèle économique. Sans volumétrie, le slide reste au niveau de la déclaration d'intention.

**Stratégie d'élévation :**
Différencier visuellement les 6 sources par rang de contribution (taille de carte, ou une simple indication de priorité en Barlow 0.8rem : "Source principale / Source secondaire / Source complémentaire"). Ajouter pour les 2-3 sources principales une ligne de projection : "Boutique · Objectif an 1 : X€ · Marge estimée : Y%". Reformuler la bannière en bas pour éviter la juxtaposition "publicité/sacré" : "Zone annonceurs : partenaires culturels validés seulement. Aucun emplacement commercial sur le contenu rituel."

---

### P2/S10 — Clôture P2

**Verdict :** Acceptable

**Ce qui fonctionne :**
- "ngondo.cm n'est pas un site web. C'est la mémoire d'un peuple, enfin en sécurité." est une formulation de clôture efficace. L'adverbe "enfin" porte une temporalité longue et un soulagement collectif.
- Le logo à 0.85 d'opacité (plus présent que dans les autres slides de clôture) est une décision cohérente pour une clôture de section : la présence de la marque doit être plus forte à la conclusion.
- Les WouriWaves à 0.2 sont bien dosées — présentes sans écraser.

**Ce qui trahit le niveau "template" :**
- Le pill-badge "PROCHAINE ÉTAPE : DIASPORA.NGONDO.CM" reproduit le même problème que P1/S8 : une interface de navigation dans un espace d'émotion. C'est un bouton "Suivant" habillé en pastille de design.
- Le slide de clôture P2 est structurellement identique au slide de clôture P1 (et identique à ce que sera P3/S12). Trois slides de clôture avec la même formule (dark + WouriWaves + logo + phrase forte + pill-badge) créent un effet de template répété qui affaiblit chacun individuellement.

**Manque critique :**
- Chaque clôture de section devrait avoir un élément distinctif qui la relie au contenu de sa section. La clôture P2 devrait porter une trace visuelle de ngondo.cm — peut-être l'URL avec un QR code discret, ou un fragment du design system de la plateforme. La distinguer formellement de P1/S8 et P3/S12 est nécessaire pour que chaque clôture soit mémorable dans sa propre section.

**Stratégie d'élévation :**
Supprimer le pill-badge ou en changer radicalement le format (pas un badge interactif, mais simplement l'URL en Barlow 0.9rem, avec une couleur orange à 70% d'opacité, en bas de slide). Introduire un élément visuel qui distingue cette clôture des autres : un fragment du QR code du slide P2/S3, ou l'URL ngondo.cm en grand (5rem) en arrière-plan à 0.05 d'opacité — présent comme une signature.

---

## SECTION P3 — DIASPORA (12 slides)

---

### P3/S1 — Ouverture Mondiale

**Verdict :** Acceptable

**Ce qui fonctionne :**
- Le WorldMap SVG avec arcs de Bézier est visuellement l'un des éléments les plus impressionnants de toute la présentation. La cartographie en courbes sur fond sombre dit immédiatement "réseau mondial" sans être générique.
- Les 50 étoiles déterministes dans la bande supérieure créent une profondeur astronomique qui est cohérente avec l'idée de navigation et de diaspora — les étoiles comme repères de l'éloignement.
- "LE NGONDO / SANS FRONTIÈRES" en `clamp(2.4rem, 4.5vw, 4.5rem)` est un titre de section fort.

**Ce qui trahit le niveau "template" :**
- La liste de villes en sous-titre ("Paris. Bruxelles. New York. Montréal. Londres.") est correcte mais prévisible. Ce sont les capitales diasporiques standard. La présence de "Partout où un cœur Sawa bat." redéploie le registre émotionnel de façon efficace, mais le déploiement séquentiel de capitales ressemble à un listing marketing.
- L'absence de données de population diasporique, notée dans la description, est un vrai manque de crédibilité. Le WorldMap est impressionnant visuellement mais il n'est pas ancré dans des données réelles.
- L'absence de légende cartographique est une décision éditoriale : les arcs de Bézier représentent des flux, mais des flux de quoi ? Personnes ? Connexions ? Solidarités ?

**Manque critique :**
- La carte dit "partout" mais elle ne dit pas "combien". Sans un seul chiffre ancré géographiquement — même approximatif — la carte reste une affirmation esthétique plutôt qu'un argument démonstratif.

**Stratégie d'élévation :**
Ajouter sur la carte 3 à 5 points de données : les villes citées en sous-titre avec un indicateur de taille de communauté (un cercle proportionnel en orange à 60% d'opacité). Ces chiffres n'ont pas besoin d'être précis — "~500 membres estimés" suffit. Supprimer la liste de capitales du sous-titre et les déplacer directement sur la carte. Ajouter une légende minimaliste (1 ligne en Barlow 0.75rem) pour nommer ce que les arcs représentent.

---

### P3/S2 — Qui est la diaspora

**Verdict :** À retravailler

**Ce qui fonctionne :**
- Le titre "Une ressource intellectuelle et financière considérable. Sans canal structuré aujourd'hui." est direct et juste. Il qualifie la diaspora sans la réduire à une seule dimension.
- La grille de 6 professions est une bonne idée de représentation de la diversité.

**Ce qui trahit le niveau "template" :**
- Les 6 silhouettes SVG identiques (sauf "every third has an accent") sont exactement les pictogrammes Flaticon ou Material Icons qu'on trouve dans 95% des slides de présentation. INGÉNIEUR représenté par une silhouette humaine n'est pas différent visuellement d'AVOCAT représenté par la même silhouette. Ces pictogrammes ne disent rien sur chaque profil.
- Le séparateur SVG orange en CSS `transform: scaleX` inline est le même problème d'animation inline que dans P2/S7 et P2/S8. C'est une récurrence systémique dans la codebase.
- Les 3 grandes stats (10+ PAYS / 500+ MEMBRES / 15M FCFA) répètent exactement les chiffres de P1/S6 et anticipent ceux de P3/S11. La répétition sans évolution de ces trois chiffres à travers la présentation les vide progressivement de leur impact.
- L'eyebrow "QUI EST LA DIASPORA SAWA ?" est une question rhétorique comme eyebrow — une convention de slide de présentation commercial.

**Manque critique :**
- Les silhouettes ne font rien. Elles illustrent "des profils professionnels" de façon aussi anonyme que des cases cochées. Il manque soit un vrai exemple — une personne, une ville, une compétence concrète — soit une données chiffrée associée à chaque profil (ex. "MÉDECINS · 34 professionnels de santé identifiés en Europe").

**Stratégie d'élévation :**
Remplacer les silhouettes par des données : pour chaque profil, une icône typographique (la première lettre du titre de profession en Oswald 3rem, en `--blue-primary` à 30% d'opacité) et, dessous, un chiffre indicatif. Supprimer le séparateur CSS inline ou le recoder en module CSS. Choisir l'un des trois chiffres de stat (10+, 500+, 15M) pour ce slide et réserver les deux autres aux slides où ils sont le plus pertinents — éviter la répétition systématique.

---

### P3/S3 — Trois Besoins Fondamentaux

**Verdict :** À retravailler

**Ce qui fonctionne :**
- Le titre "Se reconnecter. Contribuer. Transmettre. Trois mots. Un seul défi." est une des meilleures constructions de titre de la présentation — rythme ternaire + résolution binaire.
- Les grands chiffres de fond 1/2/3 en opacité 0.08 sont un excellent dispositif structurel. Ils organisent l'espace sans alourdir le design.
- Les 3 concepts (SE RECONNECTER / CONTRIBUER / TRANSMETTRE) sont les bons concepts, dans le bon ordre logique.

**Ce qui trahit le niveau "template" :**
- La grille 3 colonnes égales avec icône SVG en tête de chaque colonne reproduce à l'identique le même pattern de P1/S3. Deux slides avec le même layout dans la même présentation, pour des contenus différents, signalent une absence de décision de composition.
- Les icônes SVG personnalisées sont meilleures que des pictogrammes Flaticon, mais restent dans un registre fonctionnel qui ne dit rien de la dimension émotionnelle du contenu (la douleur de la déconnexion, la fierté de contribuer).
- L'absence de témoignages de membres de la diaspora est un vrai manque. Ce slide parle des besoins diasporiques sans aucune voix diasporique. Une seule citation anonyme transformerait ce slide d'abstraction en réalité.

**Manque critique :**
- Le fond sombre + 3 colonnes d'icônes + texte est visuellement interchangeable avec P1/S3. Si un membre de l'audience ferme les yeux entre P1/S3 et P3/S3, il ne saura pas qu'il a changé de section. Il y a une crise d'identité visuelle entre ces deux slides.

**Stratégie d'élévation :**
Différencier la composition de P3/S3 de P1/S3 : envisager un layout en Z ou en L plutôt qu'une grille ternaire. Les nombres de fond 1/2/3 sont un atout — les exploiter pleinement en les rendant plus grands (16-18rem) et en construisant le contenu des blocs autour d'eux plutôt que sur une grille. Ajouter une citation en italique dans l'un des trois blocs — attribuée anonymement à "Un membre de la diaspora, Paris." pour ancrer dans le réel.

---

### P3/S4 — Onboarding Émotionnel

**Verdict :** À refondre

**Ce qui fonctionne :**
- L'idée d'un onboarding émotionnel en 4 étapes (IDENTITÉ / VILLAGE / MUSIQUE / HISTOIRE) est conceptuellement forte. Elle dit que la plateforme ne commence pas par un formulaire d'inscription mais par une question d'appartenance.
- La barre de progression SVG (aria-hidden) avec 4 nœuds orange est une bonne décision de communication : elle montre le parcours d'un coup d'œil.

**Ce qui trahit le niveau "template" :**
- Les 4 cartes entièrement orange avec texte blanc et bordure blanche gauche sont visuellement agressives. L'orange à 100% d'opacité sur 4 cartes côte à côte est un assaut chromatique qui dit "alerte" ou "promotion" — exactement l'inverse de l'"émotionnel" annoncé dans le titre du slide.
- "Mbolo !" marqué TODO_LINGUISTIQUE signale qu'un contenu important est manquant. Un TODO visible dans une présentation — même dans un fichier de code — est une dette éditoriale qui doit être résolue avant toute présentation réelle. On ne peut pas présenter des "textes incluant 'Mbolo !'" avec un commentaire de code.
- La composition en 4 cartes identiques est trop symétrique pour un "parcours émotionnel". Un parcours a une direction, une progression, peut-être une résolution. Quatre cartes côte à côte n'ont pas de direction.
- Le fond blanc général du slide entre en conflit violent avec les cartes entièrement orange.

**Manque critique :**
- Le TODO_LINGUISTIQUE doit être résolu immédiatement. "Mbolo !" est un mot de la langue duala — sa présence dans un contexte de plateforme diasporique est exactement le bon geste éditorial, mais il doit être accompagné d'une traduction et d'un contexte minimal pour les non-locuteurs dans l'audience.

**Stratégie d'élévation :**
Refondre la palette des cartes : utiliser `--blue-deep` pour les cartes, avec l'orange uniquement comme accent (bordure gauche, icône, numéro d'étape). Le fond blanc général peut rester mais doit contraster proprement avec des cartes sobres. Résoudre le TODO_LINGUISTIQUE avec une vraie traduction et un contexte : "'Mbolo !' — Salutation traditionnelle Sawa · 'Je te vois, je suis là.'" Retravailler la composition en cascade légère (décalage vertical progressif de 8px par carte) pour suggérer le mouvement du parcours.

---

### P3/S5 — Carte Mondiale Clusters

**Verdict :** Acceptable

**Ce qui fonctionne :**
- Le WorldMap en mode wireframe + avatars de clusters en cercles orange est une composition visuellement distincte de P3/S1 — les deux slides utilisent la carte différemment, ce qui est une bonne décision de gradation.
- Le composant CountUp en useRef (sans re-renders) est la bonne correction technique et éditoriale. Un compteur en temps réel qui ne fait pas re-rendre le slide parent est propre.
- Les 4 clusters repositionnés pour éviter les superpositions témoignent d'un soin de lisibilité.

**Ce qui trahit le niveau "template" :**
- La grille 65/35 avec la carte à gauche et le "COMPTEUR LIVE" à droite est fonctionnelle mais mécanique. La juxtaposition carte + compteur ressemble à un dashboard analytics, pas à une présentation culturelle.
- Le "COMPTEUR LIVE" avec 486 membres donne une instantanéité qui peut être perçue comme artificielle dans une présentation en mode statique. Si le chiffre est fictif (ce qu'il est dans une présentation), le label "LIVE" est une promesse que la présentation ne peut pas tenir.
- L'explication textuelle à droite de ce que signifie le compteur est superflue : si le compteur et la carte disent clairement "486 membres sur 4 clusters dans le monde", le texte en dessous ne devrait pas répéter cette information.

**Manque critique :**
- Les 4 clusters ont des compteurs (les "counts" dans les cercles orange) mais ni les cercles ni la légende ne nomment les villes ou régions correspondantes. Une carte de communautés sans noms géographiques est une carte anonyme.

**Stratégie d'élévation :**
Ajouter des étiquettes géographiques sous ou au-dessus de chaque cluster (nom de ville en Barlow 0.75rem, blanc). Remplacer "COMPTEUR LIVE" par "COMMUNAUTÉ ACTUELLE" ou "MEMBRES CONFIRMÉS" pour éliminer la promesse de temps réel non tenue. Réduire le panel de droite à la seule information chiffrée et sa mise en contexte (une ligne), en libérant de l'espace pour la carte.

---

### P3/S6 — Membership à Paliers

**Verdict :** À retravailler

**Ce qui fonctionne :**
- L'escalier SVG avec 5 marches est une métaphore visuelle juste et immédiate pour des niveaux d'engagement progressifs.
- La mise en valeur de la marche PARTENAIRE CORPORATE en orange est une décision de hiérarchie correcte.
- Le titre "De Sympathisant à Partenaire Corporate — 5 niveaux d'engagement." est informationnellement complet.

**Ce qui trahit le niveau "template" :**
- Les noms des 5 niveaux ne sont pas décrits dans la description du slide. On sait que la marche haute est PARTENAIRE CORPORATE mais les 4 niveaux inférieurs restent inconnus. Si ces noms sont génériques (Membre, Premium, Pro...), ils appartiennent au registre SaaS et non au vocabulaire culturel du Ngondo.
- La bannière sombre en bas avec "OBJECTIF AN 1" et "500" CountUp est le même dispositif que dans d'autres slides. La répétition du chiffre 500 (présent dans P1/S6, P3/S2, P3/S5, et maintenant P3/S6) fragilise sa portée.
- Le fond blanc général pour un slide qui parle d'engagement communautaire et d'appartenance culturelle est trop neutre. L'escalier seul, sur fond blanc, ressemble à un slide de pricing SaaS.

**Manque critique :**
- L'escalier SVG montre 5 niveaux mais ne dit pas ce que chaque niveau donne ou demande. Sans droits ni obligations associés à chaque marche, l'escalier est un dispositif graphique sans substance économique ou culturelle.

**Stratégie d'élévation :**
Nommer les 5 niveaux en vocabulaire culturel Sawa si possible, ou en vocabulaire institutionnel (Sympathisant, Contributeur, Membre Actif, Ambassadeur, Partenaire). Associer à chaque marche une courte ligne de valeur ajoutée (ce que le membre reçoit ou donne à ce niveau). Remplacer le fond blanc par un fond légèrement teinté `--off-white #F5F7FA` et ajouter une texture subtile au fond de l'escalier. Limiter le CountUp à un seul slide dans la section — choisir celui où il a le plus d'impact.

---

### P3/S7 — Financement Patrimonial

**Verdict :** À retravailler

**Ce qui fonctionne :**
- La barre de progression à 73% est une représentation claire d'un objectif de financement participatif.
- Les 3 blocs d'information (CHIFFRE CLÉ / DONS TRACÉS / IMPACT VISIBLE) couvrent les 3 dimensions d'un financement transparent.
- Le principe de financement participatif pour la préservation culturelle est une idée forte.

**Ce qui trahit le niveau "template" :**
- "Style Kickstarter — pour préserver la culture d'un peuple." — la comparaison Kickstarter est une faute éditoriale majeure. Kickstarter est une plateforme de produits commerciaux, de gadgets et de jeux vidéo. L'associer à la préservation d'une institution sacrée pluriséculaire dégrade le sujet. Cette comparaison essaie de rendre "familier" ce qui doit rester "particulier".
- Le ton du slide oscille entre modèle économique (barre de progression, chiffre clé) et appel au don (IMPACT VISIBLE). Ces deux registres sont incompatibles dans une même composition.
- La description ne mentionne pas les marqueurs de la barre de progression (quels sont les paliers intermédiaires ?). Une barre à 73% sans jalons ne dit pas d'où on vient ni combien il reste.

**Manque critique :**
- Il n'y a pas de mécanisme de confiance. "DONS TRACÉS" est un label mais il ne dit pas par qui, comment et sur quelle blockchain ou registre. Pour un financement participatif institutionnel, la traçabilité doit être expliquée en une ligne concrète.

**Stratégie d'élévation :**
Supprimer entièrement la référence Kickstarter et la remplacer par un ancrage dans la tradition de solidarité Sawa : "Le tontine numérique. Chaque contribution, tracée et visible." Ajouter des jalons à la barre de progression (0% / 25% / 50% / 75% / 100% avec labels d'impact). Préciser le mécanisme de traçabilité en une ligne sous "DONS TRACÉS" : "Chaque don est enregistré sur registre public — historique accessible depuis le profil membre." Rehausser le registre du titre : "La mémoire d'un peuple se finance aussi comme elle se vit — collectivement."

---

### P3/S8 — Live Immersif Premium

**Verdict :** Acceptable

**Ce qui fonctionne :**
- L'interface de streaming SVG détaillée (4 caméras, badge LIVE, compteur de spectateurs, barre de progression vidéo, sélecteur de qualité, messages de chat) est l'un des éléments les plus ambitieux et les plus réussis de toute la présentation. Elle dit immédiatement "plateforme professionnelle".
- Les noms dans le chat (@Mukala, @Ekambi, @Njoh) sont des noms Sawa/Bassa — une décision éditoriale fine qui ancre le produit dans sa communauté réelle.
- "Latence sub-5s · Streaming HD · Replay 30 jours membres" est une promesse technique précise et crédible.

**Ce qui trahit le niveau "template" :**
- Les annotations left et right autour de l'interface créent une composition de type "diagram callout" qui rappelle les slides de présentation produit des conférences tech (Apple WWDC, Google I/O). C'est le bon format pour le produit mais le registre est clairement tech product launch plutôt qu'institution culturelle.
- Le fond sombre + interface de streaming rappelle n'importe quelle présentation de plateforme streaming (Twitch, YouTube Live). L'élément distinctif culturel — pourquoi ce live est-il différent d'un live Twitch du Ngondo ? — n'est pas visible dans la composition.
- "1 247" spectateurs en direct est un chiffre précis qui demande à être validé ou présenté comme une projection. Si c'est une simulation, il doit être traité comme tel.

**Manque critique :**
- Il n'y a pas de contenu visible dans les 4 caméras feeds. Les 4 feeds sont vraisemblablement des rectangles vides ou des placeholders. La puissance de l'interface serait démultipliée si au moins un feed montrait une image évocatrice du Ngondo (plan d'eau, pirogue, cérémonie en plan large).

**Stratégie d'élévation :**
Intégrer dans au moins un des 4 feeds une image représentative du Ngondo (photo d'archive, illustration en silhouette). Ajouter un titre de l'événement dans l'interface : "NGONDO 2025 — Cérémonie d'ouverture · En direct depuis Douala" pour contextualiser le live. Conserver les annotations latérales mais les reformuler en langage culturel plutôt que tech (ex. au lieu de "Multi-camera", écrire "Plusieurs regards sur la cérémonie").

---

### P3/S9 — Pourquoi React

**Verdict :** À refondre

**Ce qui fonctionne :**
- Le titre "React.js n'est pas un choix technologique. C'est le choix de l'expérience." est bien construit dans sa forme — le flip sémantique "pas X, c'est Y" fonctionne.
- La comparaison Next.js vs SPA en bas de slide est pertinente techniquement pour une audience de décideurs techniques.

**Ce qui trahit le niveau "template" :**
- Le `#61DAFB` — le cyan officiel de React — est une violation de palette parmi les plus graves de toute la présentation. Cette couleur appartient à la marque React Inc., pas à Ngondo Digital. Son utilisation à 280px de hauteur pour l'icône React, puis répétée en bordure gauche de 4 cartes d'arguments, installe visuellement une co-branding non voulu entre une institution culturelle africaine et un framework JavaScript américain.
- Ce slide n'a pas sa place dans cette présentation institutionnelle. Une présentation à des décideurs culturels, des bailleurs de fonds ou des partenaires institutionnels n'a pas à justifier le choix de React. Ce slide n'existe que pour un public technique, et sa présence dans la présentation principale indique un problème de ciblage d'audience.
- Le format (grande icône technologique + 4 cartes d'argument) est le format standard de n'importe quelle présentation de stack technologique sur DEV.to ou SlideShare.

**Manque critique :**
- Ce slide ne devrait pas exister dans une présentation institutionnelle. Il est dans le mauvais document. S'il doit exister pour une audience technique, il doit être recodé entièrement avec la palette Ngondo et sans l'icône React géante en cyan.

**Stratégie d'élévation :**
Si ce slide doit rester (pour une version technique de la présentation), remplacer `#61DAFB` par `--blue-primary #1655C0` dans tous ses usages. Réduire l'icône React à 80px maximum et la déplacer en arrière-plan à 15% d'opacité. Reformuler les 4 cartes d'arguments pour parler d'expérience utilisateur diasporique, pas de performance technique. Envisager sérieusement de supprimer ce slide de la présentation institutionnelle principale et de le réserver à une annexe technique.

---

### P3/S10 — Architecture AWS

**Verdict :** À retravailler

**Ce qui fonctionne :**
- Les 5 couches architecturales (UTILISATEUR / CDN / COMPUTE / BDD / SERVICES) avec flèches de connexion sont une représentation claire et lisible d'une architecture technique.
- La bannière orange en bas "LATENCE INFÉRIEURE À 5 SECONDES POUR LE STREAMING LIVE" est une promesse technique concrète et mémorable.
- L'utilisation des couleurs blanc/orange/bleu dans les couches est cohérente avec la palette.

**Ce qui trahit le niveau "template" :**
- Comme P2/S8, ce slide parle à une audience technique dans une présentation institutionnelle. Sa place dans la séquence narrative est discutable : entre le slide Live Immersif (émotionnel) et le slide Pourquoi React (technique), on a trois slides d'affilée sur la technique. C'est un tournant brusque dans le registre de la présentation.
- Les couches architecturales sont correctes mais elles ne disent pas pourquoi AWS en particulier (et pas Azure, ou une infrastructure africaine). Pour une institution qui prétend être "unique en Afrique centrale", le choix d'une infrastructure américaine mérite une justification.
- Les flèches de connexion entre couches sont probablement des flèches génériques. Elles ne disent pas la direction des flux (du client vers le serveur ? du serveur vers le CDN ?) ce qui réduit la lisibilité architecturale.

**Manque critique :**
- L'architecture AWS présentée est une architecture générique cloud. Il n'y a aucun élément spécifique à la problématique du Ngondo : pas de nœud "Archives mémorielles", pas de couche "Contenu sacré à accès restreint", pas de composant "Streaming live cérémonie". L'architecture est technique mais pas narrative.

**Stratégie d'élévation :**
Renommer au moins un des 5 blocs avec un nom spécifique au projet : au lieu de "SERVICES", écrire "SERVICES · Archives · Streaming · Encyclopédie". Ajouter une justification pour AWS en une ligne (latence, présence en Afrique subsaharienne, fiabilité pour streaming live). Reformuler le lien entre l'architecture et la mission : sous la bannière orange, ajouter "Chaque donnée rituelle répliquée en 3 zones géographiques." pour connecter la technicité à la pérennité mémorielle.

---

### P3/S11 — Économie Diaspora

**Verdict :** À retravailler

**Ce qui fonctionne :**
- La distinction entre REVENUS RÉCURRENTS et REVENUS ÉVÉNEMENTIELS est une structure de modèle économique correcte et plus sophistiquée que la grille plate de P2/S9.
- Le CountUp pour 80 000€ total (en useRef) est une décision éditoriale forte : montrer la valeur cumulée projetée est plus impactant qu'une liste de sources.
- "5 CANAUX. 0 DÉPENDANCE." en bannière finale est une bonne formule.

**Ce qui trahit le niveau "template" :**
- "500 membres an 1. 15 millions FCFA an 2." — ces chiffres sont présentés ici pour la 4ème ou 5ème fois dans la présentation. À chaque répétition, leur impact diminue. Un auditeur attentif s'est lassé de ces chiffres depuis P1/S6.
- Le CountUp de 80 000€ est en euros, alors que tous les autres chiffres financiers sont en FCFA (15M). Ce mélange de devises dans la même présentation est un problème de cohérence financière. Il suggère soit deux audiences différentes (africaine/diaspora européenne), soit un manque de rigueur dans la conversion.
- Le titre "5 sources de revenus récurrents. 500 membres an 1. 15 millions FCFA an 2." est composé de trois affirmations juxtaposées sans progression logique.

**Manque critique :**
- La "Total cumulé card" avec CountUp 80 000€ est présentée dans la description comme un élément important, mais elle doit être vérifiée : quelle est la formule de calcul ? Si 500 membres à X€ de cotisation + revenus événementiels donne 80 000€, ce calcul doit être visible ou disponible pour l'audience. Un total sans base de calcul visible est une assertion, pas une projection.

**Stratégie d'élévation :**
Choisir une seule devise pour l'ensemble du slide (FCFA ou EUR, en cohérence avec l'audience cible) et convertir l'ensemble. Supprimer la répétition des chiffres 500/15M : ce slide devrait avancer l'argumentation économique, pas la répéter. Ajouter une ligne de calcul discrète sous le CountUp (en Barlow 0.8rem : "Hypothèse : 500 membres × 120€/an + 3 événements × X€"). Reformuler le titre pour progresser vers la conclusion : "La diaspora peut financer la mémoire — voici comment."

---

### P3/S12 — Clôture Globale

**Verdict :** Acceptable

**Ce qui fonctionne :**
- "Mbamba na Ngondo e di na bele" avec `lang="dua"` est une décision linguistique et éditoriale irréprochable. La présence de la langue duala avec l'attribut HTML correct est un geste de souveraineté culturelle.
- "Trois plateformes. Un peuple. Une décision." est une formule de clôture globale cohérente avec l'arc narratif de la présentation entière.
- Les trois URLs (ngondo.cm / app.ngondo.cm / diaspora.ngondo.cm) avec séparateurs SVG terminent la présentation sur une note concrète et actionnable.

**Ce qui trahit le niveau "template" :**
- "La décision vous appartient." en orange pulsant reprend exactement le mécanisme de P1/S8 ("L'urgence est culturelle." en orange pulsant). Deux clôtures de section qui utilisent le même dispositif d'animation signifient que le dispositif n'est plus spécial — il est devenu le format de clôture standard.
- Les WouriWaves à 0.25 sont la variation la plus haute des trois clôtures (0.15 pour P1/S8, 0.2 pour P2/S10, 0.25 ici). La progression est fine mais elle doit être intentionnelle — si c'est une gradation, elle doit servir l'idée d'un crescendo.
- Le logo à 170px blanc est plus grand que dans les autres slides (130px pour les clôtures de section). Cette augmentation progressive du logo à travers les clôtures est une bonne décision de crescendo institutionnel — mais elle doit être documentée comme intentionnelle, pas accidentelle.

**Manque critique :**
- Le TODO_LINGUISTIQUE de P3/S4 n'est pas résolu ici, et ce slide est la clôture. Si la phrase "Mbamba na Ngondo e di na bele" est présente dans la clôture (et c'est la bonne décision), sa traduction doit être visible et soignée. Il ne doit pas y avoir d'ambiguïté sur sa signification pour l'auditoire non-locuteur.

**Stratégie d'élévation :**
Assurer que la traduction de "Mbamba na Ngondo e di na bele" est presente et traitée typographiquement comme une citation d'autorité — pas comme un sous-titre de traduction. La phrase en duala en Oswald 1.8rem, la traduction en Barlow Condensed italique 1.1rem en dessous, légèrement décalée à droite pour suggérer la filiation. Varier l'animation de clôture : au lieu de la pulsation orange (déjà utilisée en P1/S8), utiliser un lent fondu d'entrée de la phrase "La décision vous appartient." avec un délai de 2 secondes, sur fond de WouriWaves qui s'animent légèrement à l'apparition du texte.

---

## TABLEAU DE BORD — VUE SYNTHÉTIQUE

| Slide | Titre court | Verdict | Note /10 | Priorité |
|---|---|---|---|---|
| **P1/S1** | Ouverture "Le Wouri coule…" | Acceptable | 7/10 | Basse |
| **P1/S2** | 300 ANS / 0 | À retravailler | 6/10 | Haute |
| **P1/S3** | Érosion Silencieuse | À retravailler | 5/10 | Haute |
| **P1/S4** | La Problématique Centrale | À retravailler | 6/10 | Moyenne |
| **P1/S5** | Triangle Écosystème | Acceptable | 7/10 | Basse |
| **P1/S6** | Pont Culturel (diagonal) | À retravailler | 6/10 | Haute |
| **P1/S7** | Pérennisation | Acceptable | 7/10 | Basse |
| **P1/S8** | Clôture P1 | Acceptable | 8/10 | Basse |
| **P2/S1** | Ouverture P2 | À retravailler | 5/10 | Moyenne |
| **P2/S2** | Design System | À retravailler | 6/10 | Moyenne |
| **P2/S3** | Vitrine Institutionnelle | Acceptable | 7/10 | Basse |
| **P2/S4** | Villages | À retravailler | 6/10 | Haute |
| **P2/S5** | Encyclopédie | À refondre | 4/10 | Haute |
| **P2/S6** | Musée Digital | À retravailler | 5/10 | Haute |
| **P2/S7** | Média Culturel | À refondre | 4/10 | Haute |
| **P2/S8** | Architecture Technique | À retravailler | 5/10 | Moyenne |
| **P2/S9** | Modèle Économique | À retravailler | 6/10 | Moyenne |
| **P2/S10** | Clôture P2 | Acceptable | 7/10 | Basse |
| **P3/S1** | Ouverture Mondiale | Acceptable | 7/10 | Basse |
| **P3/S2** | Qui est la diaspora | À retravailler | 5/10 | Moyenne |
| **P3/S3** | Trois Besoins Fondamentaux | À retravailler | 6/10 | Moyenne |
| **P3/S4** | Onboarding Émotionnel | À refondre | 4/10 | Haute |
| **P3/S5** | Carte Mondiale Clusters | Acceptable | 7/10 | Basse |
| **P3/S6** | Membership à Paliers | À retravailler | 6/10 | Moyenne |
| **P3/S7** | Financement Patrimonial | À retravailler | 5/10 | Haute |
| **P3/S8** | Live Immersif Premium | Acceptable | 7/10 | Basse |
| **P3/S9** | Pourquoi React | À refondre | 3/10 | Haute |
| **P3/S10** | Architecture AWS | À retravailler | 5/10 | Moyenne |
| **P3/S11** | Économie Diaspora | À retravailler | 6/10 | Moyenne |
| **P3/S12** | Clôture Globale | Acceptable | 7/10 | Basse |

**Moyenne générale : 5.8/10**

| Répartition des verdicts | Nombre |
|---|---|
| Acceptable | 11 slides |
| À retravailler | 15 slides |
| À refondre | 4 slides |

**Slides à refondre en priorité absolue :**
- P2/S5 Encyclopédie (palette cassée, aucun contenu exemple)
- P2/S7 Média Culturel (scope pollution, absence de tout exemple éditorial)
- P3/S4 Onboarding Émotionnel (violence chromatique, TODO non résolu)
- P3/S9 Pourquoi React (violation de palette, slide hors cible)

---

## SYNTHÈSE DES 5 PROBLÈMES SYSTÉMIQUES

### Problème systémique n°1 — La violation de palette comme réflexe de communication

La présentation utilise 5 couleurs hors système à travers 6 slides identifiés :
- `#8B0000` (rouge sang) : P1/S2, P2/S5
- `#2E7D32` (vert sémaphore) : P2/S5
- `#61DAFB` (cyan React) : P3/S9 (icône géante 280px + 4 bordures de cartes)
- Les animations CSS inline `transform: scaleX` et `@keyframes` global : P2/S7, P2/S8, P3/S2

Chaque fois que le contenu devient émotionnellement ou sémantiquement complexe (statuts d'urgence, appartenance à un écosystème technique, progression), le réflexe est d'introduire une couleur sémaphore externe. Ce réflexe trahit une insécurité vis-à-vis du système de design : si le système doit être enrichi (par exemple avec un vert de validation), cet enrichissement doit être délibéré, documenté et cohérent avec le registre culturel du projet. Le cyan `#61DAFB` de React est la violation la plus grave : elle introduit une marque tierce dans la composition d'une présentation d'institution souveraine.

**Correction systémique :** Créer une palette étendue officielle pour les états fonctionnels (validation, restriction, alerte) en dérivant ces états des 4 couleurs existantes : validation = `--blue-primary` à 80%, restriction = blanc à 30% d'opacité sur fond sombre, alerte = `--orange` à 100%. Ne jamais introduire une nouvelle teinte sans décision validée au niveau du système de design.

---

### Problème systémique n°2 — La grille ternaire avec icônes en haut comme composition par défaut

Quatre slides utilisent un layout structurellement identique : 3 colonnes égales, icône ou chiffre en haut de chaque colonne, titre Oswald, corps de texte, métrique ou badge en bas. Ce sont P1/S3 (Érosion), P3/S3 (Trois Besoins), P2/S6 (Musée Digital — 3 gallery cards), et P2/S9 (Modèle Économique — 6 cartes en 3x2). 

Ce layout est le plus neutre qui existe dans le vocabulaire des présentations. Il dit "trois points importants" de façon absolument interchangeable avec n'importe quel autre contenu. Dans une présentation sur la mémoire, le sacré et l'identité culturelle, cette neutralité est une trahison. Les trois mots SE RECONNECTER / CONTRIBUER / TRANSMETTRE méritent une composition qui dit quelque chose sur leur relation — leur tension, leur progression, leur interdépendance — pas une grille qui les rend équivalents et isolés.

**Correction systémique :** Pour tout slide avec trois items de contenu, poser systématiquement la question : "Quelle est la relation entre ces trois items ?" Si la réponse est "progression", utiliser une composition en cascade. Si c'est "tension", utiliser une composition opposée. Si c'est "hiérarchie", utiliser des tailles différentes. La grille égale ne doit être utilisée que si la réponse est sincèrement "équivalence stricte".

---

### Problème systémique n°3 — La répétition des chiffres 500 / 15M FCFA comme affaiblissement par accumulation

Les chiffres "500 membres" et "15M FCFA" apparaissent dans au moins 5 slides différents de la présentation (P1/S6, P3/S2, P3/S5, P3/S6, P3/S11). À la première occurrence, ils sont des données de traction. À la cinquième, ils sont des mantras vidés de sens. Pire, leur répétition identique (jamais "500 membres en an 1 → 1200 membres en an 2") suggère une trajectoire plate plutôt qu'une croissance. Un modèle économique qui montre les mêmes chiffres à cinq endroits sans progression ne convainc pas — il mémorise.

De plus, P3/S11 mélange les devises (500 membres en FCFA sur certains slides, 80 000€ sur d'autres) sans conversion visible, ce qui crée une confusion pour un auditoire international mixte.

**Correction systémique :** Définir une seule slide "donnée économique principale" pour chaque chiffre clé. Dans toutes les autres slides, ces chiffres peuvent être présents mais doivent soit être mis à l'échelle dans le temps (an 1, an 2, an 5), soit être contextualisés différemment pour apporter une information nouvelle à chaque occurrence. Choisir une devise principale pour l'ensemble de la présentation et convertir toutes les projections dans cette devise.

---

### Problème systémique n°4 — La déconnexion entre le registre culturel et le registre SaaS/startup

La présentation porte simultanément trois voix incompatibles :

**Voix 1 — Poétique-mémorielle** (ce qui fonctionne) : "Le Wouri coule depuis des siècles", "dans 200 ans, un enfant Sawa", "Mbamba na Ngondo e di na bele", "L'urgence est culturelle."

**Voix 2 — Corporate-SaaS** (ce qui affaiblit) : "6 sources de revenus. 0 compromis sur le sacré", "5 niveaux d'engagement", "COMPTEUR LIVE", "Style Kickstarter", shimmer cards, pill-badges de navigation, @keyframes slideLeft.

**Voix 3 — Tech-dev** (ce qui déplace) : `#61DAFB`, React vs Next.js, AWS layers, SHA-256, stack BACKEND/FRONTEND/BDD/INFRA.

Le problème n'est pas que des éléments techniques apparaissent dans la présentation — ils sont nécessaires pour crédibiliser le projet. Le problème est qu'ils apparaissent dans le même registre visuel et éditorial que les éléments poétiques, sans transition, sans adaptation de voix. Un slide sur l'architecture AWS peut exister dans cette présentation s'il est formulé avec la voix 1 : "Une mémoire qui ne dorme jamais. Voici comment." L'architecture existe. Le vocabulaire culturel la traduit.

**Correction systémique :** Définir une voix éditoriale unique pour la présentation — la voix 1 — et appliquer cette voix à TOUS les slides, y compris les slides techniques. Chaque titre, chaque bannière, chaque eyebrow doit être relu avec la question : "Est-ce que cette phrase pourrait figurer dans un rapport annuel de l'UNESCO sur le patrimoine immatériel ?" Si la réponse est non, reformuler.

---

### Problème systémique n°5 — L'absence de contenu réel comme vide structurel

La description de 8 slides différents révèle l'absence de tout contenu réel, même fictif mais réaliste : pas de nom de village sur la carte des villages (P2/S4), pas d'entrée exemple dans l'encyclopédie (P2/S5), pas d'objet visible dans le musée (P2/S6), pas d'exemple de titre pour aucun format du média (P2/S7), pas de noms géographiques sur les clusters de la carte diaspora (P3/S5), shimmer cards vides à la place d'objets (P2/S6), onboarding avec TODO_LINGUISTIQUE non résolu (P3/S4), feeds vidéo vides dans l'interface live (P3/S8).

Cette absence de contenu réel crée une présentation qui parle de mémoire sans jamais la montrer. C'est une contradiction fondamentale. Une présentation sur la préservation d'un patrimoine qui ne contient aucun fragment de ce patrimoine est une présentation de promesse sans démonstration.

Un seul nom de village avec une ligne de description historique (P2/S4) vaut plus que trois feature bullets génériques. Un seul titre d'article de podcast — même inventé — (P2/S7) dit plus sur le niveau éditorial visé que le schéma orbital le plus sophistiqué. Une seule image d'un objet du patrimoine Sawa dans l'une des gallery cards (P2/S6) transforme un skeleton loader en musée réel.

**Correction systémique :** Identifier les 5 slides où l'introduction d'un exemple de contenu réel ou réaliste aurait le plus fort impact (P2/S4, P2/S5, P2/S6, P2/S7, P3/S8) et résoudre ces cinq vides en priorité avant toute présentation publique. Pour chaque slide de produit ou de fonctionnalité, formuler la règle : "Ce slide doit montrer au moins un exemple de ce qu'il promet."

---

*Audit rédigé selon les standards de direction artistique institutionnelle — niveau publication internationale.*  
*Ce document est un outil de travail pour l'équipe créative, non un document de communication externe.*
