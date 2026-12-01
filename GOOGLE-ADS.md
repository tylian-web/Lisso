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

## Mots-clés (groupe « Housse siège chien »)

Tapez-les exactement comme ici, avec les guillemets et les crochets.
`"..."` = expression exacte, `[...]` = mot-clé exact.

```
[housse siège voiture chien]
[housse voiture chien]
[protection siège voiture chien]
[hamac voiture chien]
"housse banquette arrière chien"
"housse siège arrière chien"
"protège siège voiture chien"
"housse voiture chien imperméable"
"hamac chien voiture"
"housse coffre chien"
```

Vérifiez ces mots-clés dans le **Planificateur de mots-clés** (Google Ads > Outils) avant de lancer :
gardez ceux qui ont au moins quelques centaines de recherches par mois et un prix par clic sous 1 €.

## Mots-clés négatifs (à exclure)

Ils évitent de payer pour des gens qui cherchent autre chose.

```
gratuit
occasion
leboncoin
bébé
enfant
moto
cuir sur mesure
tesla
amazon
decathlon
zooplus
lidl
action
diy
patron
couture
```

## Annonce (annonce responsive sur le Réseau de Recherche)

**Titres** (30 caractères max) :
```
Housse Siège Arrière Chien
Banquette Protégée des Poils
Imperméable, Boue et Griffes
Hamac pour Chien en Voiture
Installée en 2 Minutes
Livraison Offerte en France
Retour Possible 14 Jours
Taille Standard ou XL (SUV)
Housse Chien à 49,90 €
```

**Descriptions** (90 caractères max) :
```
Elle s'accroche aux appuie-têtes et protège banquette, dossiers avant et portières.
Imperméable et antidérapante : poils, boue et pattes mouillées restent sur la housse.
Livraison offerte en 7 à 15 jours ouvrés. 14 jours pour changer d'avis.
Ceintures accessibles grâce aux fentes prévues. Sans outil, s'enlève en un instant.
```

**URL finale** : `https://votre-domaine.fr/`

## Les chiffres à surveiller

Point de repère : à 49,90 €, il vous reste environ 25 à 28 € par housse vendue (à recalculer avec le prix exact du fournisseur).

| Après… | Si… | Alors… |
|---|---|---|
| 3 jours | aucune impression | élargir les mots-clés ou monter l'enchère à 0,60 € |
| 50 clics | taux de clic sous 2 % | réécrire les titres |
| 100 clics | 0 vente | le problème vient de la page ou du prix, pas de la pub : on la retravaille |
| chaque vente | coût par vente au-dessus de 25 € | baisser les enchères, couper les mots-clés qui ne vendent pas |
| chaque vente | coût par vente sous 15 € | augmenter le budget petit à petit (+20 % tous les 3 jours) |

Chaque semaine, ouvrez **Mots-clés > Termes de recherche** et ajoutez en négatif
tout ce qui n'a rien à voir avec le produit.

## Bonus gratuit : Google Shopping

Une fois le site en ligne avec de vraies photos, créez un compte **Google Merchant Center**
(https://merchants.google.com) et ajoutez le produit. Les **fiches gratuites** de l'onglet
Shopping ne coûtent rien. Le site contient déjà les données produit (prix, livraison, retours)
que Google sait lire.
