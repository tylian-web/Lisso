# Plan Google Ads : lisso

## Avant de lancer (obligatoire)

- [ ] Site en ligne sur un vrai nom de domaine (Vercel + domaine ~10 €/an), voir README.
- [ ] Stripe en mode **live** (clé `sk_live_...` dans les variables Vercel).
- [ ] Infos légales remplies dans `lib/site.ts` (nom, SIRET, adresse, e-mail, médiateur, hébergeur).
- [ ] Au moins une **vraie photo** du produit dans `public/images/produit.jpg`.
- [ ] Vous avez commandé et testé le produit vous-même.

## Créer le compte et le suivi des ventes

1. Créez un compte sur https://ads.google.com. **Passez en « mode Expert »** au lieu de la campagne guidée
   (le lien est discret, en bas de l'écran « Quel est votre objectif principal »).
2. **Objectifs > Conversions > Nouvelle action de conversion > Site web**.
   Catégorie : **Achat**. Valeur : **utiliser des valeurs différentes pour chaque conversion**.
   Méthode : **configurer manuellement avec du code**.
3. Google affiche un code contenant `send_to: 'AW-123456789/AbCdEfGh'`.
   - `AW-123456789` va dans `NEXT_PUBLIC_GOOGLE_ADS_ID`
   - `AbCdEfGh` va dans `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`
4. Ajoutez ces deux variables dans Vercel, puis redéployez. Le site gère déjà la balise,
   le bandeau cookies (Consent Mode v2) et l'envoi de la vente sur la page « merci ».

## Réglages de la campagne

| Réglage | Valeur |
|---|---|
| Type | **Réseau de Recherche** uniquement (pas de Performance Max, il mange le budget) |
| Réseaux | Décocher **Partenaires du Réseau de Recherche** et **Réseau Display** |
| Zone | France. Option « Présence : personnes situées dans la zone » |
| Langue | Français |
| Budget | **4 €/jour**, soit environ 100 € sur 3 semaines |
| Enchères | **CPC manuel**, 0,40 € maximum au départ |
| Calendrier | Tous les jours (ajuster après 1 semaine de données) |

## Mots-clés (groupe « Rouleau anti-poils »)

Tapez-les exactement comme ici, avec les guillemets et les crochets.
`"..."` = expression exacte, `[...]` = mot-clé exact.

```
[rouleau anti poils]
[rouleau anti poils réutilisable]
"rouleau anti poils animaux"
"rouleau poils chat"
"rouleau poils chien"
"enlever poils chien canapé"
"enlever poils chat canapé"
"enlever poils animaux voiture"
"brosse anti poils canapé"
"anti poils animaux canapé"
```

## Mots-clés négatifs (à exclure)

Ils évitent de payer pour des gens qui cherchent autre chose.

```
gratuit
tondeuse
aspirateur
épilation
épilateur
laser
cire
rasoir
visage
jambes
dyson
amazon
lidl
action
ikea
diy
fait maison
```

## Annonce (annonce responsive sur le Réseau de Recherche)

**Titres** (30 caractères max) :
```
Rouleau Anti-Poils Lisso
Fini les Poils sur le Canapé
Poils de Chien et de Chat
Sans Recharge, Sans Pile
Réutilisable à l'Infini
Livraison Offerte en France
Retour Possible 14 Jours
Dès 24,90 € · Lot de 2 -20 %
Canapé, Lit, Voiture, Tapis
```

**Descriptions** (90 caractères max) :
```
Il attrape les poils sur canapé, lit et sièges, puis les range dans son réservoir.
Pas de feuilles adhésives à racheter. Vous videz le réservoir et c'est reparti.
Livraison offerte en 7 à 15 jours ouvrés. 14 jours pour changer d'avis.
Sans pile ni batterie : rien à recharger, rien qui tombe en panne.
```

**URL finale** : `https://votre-domaine.fr/`

## Les chiffres à surveiller

Point de repère : vous gagnez environ 15 € par rouleau vendu, et environ 24 € par lot de 2.

| Après… | Si… | Alors… |
|---|---|---|
| 3 jours | aucune impression | élargir les mots-clés ou monter l'enchère à 0,60 € |
| 50 clics | taux de clic sous 2 % | réécrire les titres |
| 100 clics | 0 vente | le problème vient de la page ou du prix, pas de la pub : on la retravaille |
| chaque vente | coût par vente au-dessus de 15 € | baisser les enchères, couper les mots-clés qui ne vendent pas |
| chaque vente | coût par vente sous 10 € | augmenter le budget petit à petit (+20 % tous les 3 jours) |

Chaque semaine, ouvrez **Mots-clés > Termes de recherche** et ajoutez en négatif
tout ce qui n'a rien à voir avec le produit.

## Bonus gratuit : Google Shopping

Une fois le site en ligne avec de vraies photos, créez un compte **Google Merchant Center**
(https://merchants.google.com) et ajoutez le produit. Les **fiches gratuites** de l'onglet
Shopping ne coûtent rien. Le site contient déjà les données produit (prix, livraison, retours)
que Google sait lire.
