# Polis moi la glotte — Apprendre l'espagnol pour le BTS SIO

Application gratuite pour apprendre l'espagnol du niveau **A1 au C2**, pensée pour préparer
l'**épreuve facultative de LV2 du BTS SIO** (oral de 20 min, niveau B1). Elle fonctionne sur
téléphone et sur ordinateur, et peut s'installer comme une application.

## Ce que fait l'appli

- **Test de niveau CECRL** : questions de plus en plus difficiles, avec de l'écoute, pour te situer de A1 à C2.
- **Parcours** façon Duolingo : 37 leçons (grammaire, conjugaison, expression, culture) et 12 thèmes de vocabulaire d'entreprise.
- **Cours écrits** avec des couleurs : rouge pour les terminaisons, jaune pour les pièges, vert pour les exemples, violet pour les exceptions, bleu pour les règles.
- **Fiches de révision** courtes et colorées.
- **Exercices** : QCM, phrases à compléter, traduction, mots à remettre dans l'ordre, paires, écoute, prononciation. Les erreurs reviennent en fin de série.
- **Révision espacée** du vocabulaire : les mots reviennent juste avant que tu les oublies.
- **Conjugueur** de plus de 80 verbes, à tous les temps.
- **Les 4 compétences** : compréhension écrite et orale, expression écrite (corrigée par l'IA) et orale.
- **Prof IA** : il parle espagnol, et passe au français seulement si tu le demandes.
- **Appel en direct** (Gemini Live) : une vraie conversation à la voix avec un personnage ou avec le prof, puis une note et des conseils.
- **Simulation de l'épreuve** selon le déroulé officiel : titre, 2 écoutes espacées de 2 minutes, préparation, compte rendu oral, questions du jury, puis note sur 20.
- **Motivation** : points d'expérience, série de jours, badges et objectif quotidien.
- **Mode « Sans oral »** : un bouton en haut remplace les exercices où il faut parler par de l'écrit.

## Utilisation

1. Ouvre l'adresse du site sur ton téléphone ou ton PC.
2. **Pour l'installer sur iPhone** : dans Safari, touche *Partager* puis *Sur l'écran d'accueil*.
   **Sur Android ou PC** (Chrome, Edge) : menu, puis *Installer l'application*.
3. Commence par le **test de niveau** depuis l'accueil.

### Activer l'IA (gratuit)

1. Va sur [aistudio.google.com](https://aistudio.google.com/apikey) avec ton compte Google, puis clique sur **Create API key**.
2. Dans l'appli, va dans **Profil › Clé Gemini**, colle la clé et touche **Enregistrer**.
3. La clé reste **uniquement sur ton appareil**. Ne la partage avec personne. Recommence sur chaque appareil.

Limites de l'offre gratuite de Google : un nombre de demandes par jour (l'appli bascule toute seule
entre deux modèles quand l'un est épuisé). Google peut utiliser les échanges gratuits pour améliorer
ses services : ne donne pas d'informations personnelles à l'IA.

### Synchroniser téléphone et PC

Dans **Profil › Sauvegarde**, entre ton e-mail et ouvre le lien reçu sur l'appareil. Fais de même sur
l'autre appareil, avec la même adresse : ta progression est alors partagée.

### Parler sur iPhone

Le micro de l'appli utilise la reconnaissance vocale de Safari. Si elle ne marche pas, l'appli enregistre
ta voix et la fait transcrire par Gemini. Tu peux aussi utiliser la touche 🎤 du clavier
(ajoute le clavier *Español* dans Réglages › Général › Clavier).

## Côté technique (pour les curieux)

- Site statique en HTML, CSS et JavaScript, sans outil de compilation, hébergé sur **GitHub Pages**.
- `data/` : tout le contenu pédagogique (leçons, vocabulaire, textes, test, scénarios, documents d'examen).
- `js/conjugator.js` : moteur de conjugaison à base de règles.
- `js/services.js` : sauvegarde (appareil et Supabase), IA (Gemini), voix (synthèse et reconnaissance du navigateur).
- `js/live.js` : appel vocal en direct avec l'API Gemini Live (WebSocket, audio PCM).
- `js/config.js` : adresse et clé **publique** Supabase. La clé Gemini n'est jamais dans le code.
- `supabase.sql` : la table et les règles de sécurité à créer dans Supabase.
- La même appli fonctionne aussi comme artefact dans Claude : elle utilise alors l'IA, la voix et la sauvegarde de Claude.

## Sécurité

- **Ta clé Gemini** reste uniquement dans ton navigateur (stockage local de l'appareil). Elle n'est jamais
  envoyée ailleurs que chez Google, et n'apparaît ni dans le code ni sur GitHub.
- **Politique de sécurité du contenu** (dans `index.html`) : la page ne peut charger du code que depuis ce site,
  et ne peut contacter que Google (Gemini, polices) et Supabase. Un script piégé venu d'ailleurs est bloqué.
- **Sauvegardes collées et synchro** : toute progression qui arrive de l'extérieur est nettoyée avant d'être affichée.
- **Micro** : il est coupé dès que tu quittes un écran (appel en direct, dictée), même si tu raccroches pendant que le navigateur demande l'autorisation.
- **Aucun service tiers pour l'affichage** : les polices Sora et Inter sont hébergées avec l'appli (`fonts/`, licence OFL),
  donc l'ouverture de l'appli ne contacte plus Google. Seules l'IA (quand tu l'utilises) et Supabase passent par internet.
- **Sauvegardes** : une sauvegarde collée est vérifiée champ par champ, limitée en taille, et les noms piégés (`__proto__`…) sont ignorés.
- **Connexion Supabase** : lien magique en mode PKCE (le lien ne marche que dans le navigateur qui l'a demandé).
- **Anti-piège** : l'appli refuse de s'afficher cachée dans la page d'un autre site.
- **Bibliothèque Supabase** (`vendor/supabase.js`, version 2.119.2) : identique à la version officielle, aucune faille connue.
- **Supabase** : chaque compte ne peut lire et modifier que sa propre progression (règles « RLS » dans `supabase.sql`).
- **Conseils** : crée ta clé Gemini dans un projet Google **sans moyen de paiement** (ainsi, même volée, elle ne peut rien
  te coûter) ; ne publie jamais d'autre appli expérimentale sur `swiidoc.github.io`, car toutes les applis de cette adresse
  partagent le même stockage local que celle-ci.
