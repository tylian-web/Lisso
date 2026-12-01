# lisso : la boutique

Site e-commerce Next.js 16 + Tailwind CSS + paiement Stripe Checkout. Produit : housse de siège arrière pour chien (voir PRODUIT.md).

## 1. Installer (une seule fois)

1. Installez **Node.js** (version LTS) depuis https://nodejs.org
2. Dans le terminal, récupérez le projet et installez-le :

```
cd ~/code
git clone https://github.com/tylian-web/lisso.git
cd lisso
npm install
```

Pour récupérer les mises à jour plus tard :

```
cd ~/code/lisso
git pull
npm install
```

## 2. Lancer le site en local

```
npm run dev
```

Puis ouvrez **http://localhost:3000** dans votre navigateur.
Chaque modification d'un fichier s'affiche tout de suite.

## 3. Brancher le paiement Stripe

1. Créez un compte sur https://dashboard.stripe.com
2. Activez le **mode test** (interrupteur en haut à droite).
3. Allez dans **Développeurs > Clés API** et copiez la **clé secrète** (`sk_test_...`).
4. Dans le dossier du projet, copiez `.env.example` en `.env.local` et collez la clé :

```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

5. Relancez `npm run dev`, cliquez sur « Commander » et payez avec la carte de test
   `4242 4242 4242 4242`, n'importe quelle date future et n'importe quel code.

Les commandes, avec nom, e-mail, téléphone et adresse de livraison, apparaissent dans
**Stripe > Paiements**. C'est là que vous les récupérez pour les passer sur AliExpress.

Quand tout marche, remplacez la clé par la clé **live** (`sk_live_...`).
Ne partagez jamais cette clé et ne la mettez jamais dans le code.

## 4. Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Prix, offres, tailles, délais de livraison | `lib/site.ts` |
| Mes infos légales (nom, SIRET, e-mail…) | `lib/site.ts` (objet `legal`) |
| Les textes de la page d'accueil | `app/page.tsx` |
| Les couleurs de la charte | `app/globals.css` |
| Le logo | `components/Logo.tsx` |
| Les CGV, mentions légales, confidentialité | `app/cgv`, `app/mentions-legales`, `app/confidentialite` |
| Mettre mes photos produit | les placer dans `public/images/` |

## 5. Mettre en ligne (quand vous êtes prêt)

Le plus simple est **Vercel** (gratuit pour démarrer) :
1. Le projet est déjà sur GitHub (tylian-web/lisso).
2. Importez-le sur https://vercel.com
3. Ajoutez `STRIPE_SECRET_KEY` et `NEXT_PUBLIC_SITE_URL` (votre vraie adresse) dans les variables d'environnement Vercel.
4. Branchez votre nom de domaine.
5. Mettez à jour la ligne « hébergeur » dans `lib/site.ts`.
