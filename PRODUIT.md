# Choisir le fournisseur : housse de siège arrière pour chien

Recherche du 1er décembre 2026. AliExpress bloque la lecture automatique de ses pages (captcha),
donc les prix ci-dessous viennent des **résultats de recherche** et ne sont **pas vérifiés** :
ouvrez chaque lien et contrôlez vous-même avant de commander.

## Annonces AliExpress trouvées (à tester en priorité)

| Annonce | Ce que dit le titre | Lien |
|---|---|---|
| Housse 100 % imperméable avec fenêtre en filet et fermeture éclair latérale | Hamac, protection des portières | https://www.aliexpress.us/item/3256806663250580.html |
| Benepaw : housse imperméable, anti-rayures, antidérapante, en hamac | Tissu Oxford + coton PP, poche de rangement | https://www.aliexpress.us/item/3256803014048073.html |
| PETRAVEL : housse imperméable, hamac, protection banquette arrière | Lavable en machine, sangles réglables | https://www.aliexpress.com/i/2251832778488884.html |
| Recherche « dog car seat cover hammock » | Pour comparer | https://www.aliexpress.com/w/wholesale-dog-car-seat-cover-hammock.html |

Les liens `aliexpress.us` peuvent s'ouvrir en version française : remplacez `aliexpress.us` par `fr.aliexpress.com`.

## Alibaba (pour plus tard, si ça vend)

Achat en gros directement à l'usine. Fourchettes relevées dans les résultats, non vérifiées :
- petites quantités (dès 2 pièces) : environ **3,50 à 9 $** la pièce, hors livraison ;
- en gros (100 à 350 pièces) : environ **2 à 5 $** la pièce ;
- modèle renforcé ou simili-cuir : environ **10 à 19 $** la pièce.

Exemples : https://www.alibaba.com/showroom/dog-seat-cover.html et
https://www.alibaba.com/product-detail/100-Waterproof-PU-Leather-Dog-Car_1601292977697.html

Commencez par AliExpress (à l'unité, sans stock). Passez à Alibaba seulement quand vous vendez
régulièrement : il faudra alors payer le stock d'avance et gérer l'envoi vers la France.

## La grille pour choisir (cochez tout)

- [ ] **Plus de 1 000 ventes** et une **note de 4,7 ou plus**
- [ ] **Photos d'acheteurs** dans les avis : la housse a l'air solide, les coutures tiennent
- [ ] **Imperméable** écrit dans la fiche, avec des avis qui le confirment
- [ ] **Forme hamac** (accroche aux appuie-têtes avant et arrière) + **fentes de ceinture**
- [ ] **Deux tailles** disponibles (standard et XL/SUV), sinon modifiez `lib/site.ts`
- [ ] **Livraison vers la France** affichée en **15 jours maximum**. « Choice » ou entrepôt en Europe, c'est l'idéal
- [ ] **Prix tout compris (produit + port) sous 20 €**
- [ ] **Aucune marque connue** sur le produit ou dans le titre

## Le calcul de marge (à refaire avec le vrai prix)

| | Montant |
|---|---|
| Prix de vente | 49,90 € |
| Produit + port AliExpress | −15 € (à remplacer par le vrai prix) |
| Frais Stripe (~1,5 % + 0,25 €) | −1 € |
| Cotisations URSSAF (~12,3 % en vente de marchandises) | −6 € |
| **Il vous reste** | **≈ 28 €**, c'est le maximum à dépenser en pub par vente |

## Après avoir choisi

1. Commandez **un exemplaire pour vous**, dans la taille de votre voiture.
2. Vérifiez que les **dimensions** et la **matière** correspondent à `lib/site.ts`. Corrigez-les sinon :
   le site ne doit annoncer que ce que le produit fait vraiment.
3. Prenez vos photos (voir ci-dessous).

## Les photos

Google Shopping et vos clients ont besoin de **vraies photos du vrai produit**. Une image générée
par IA qui ne correspond pas exactement à ce que le client reçoit est une pratique commerciale
trompeuse, et Google peut suspendre votre compte marchand pour ça.

Avec votre téléphone, en lumière du jour :
1. **Photo principale** : la housse installée, vue depuis la portière ouverte, sur fond simple.
2. **Avant / après** : la banquette pleine de poils ou de boue, puis la housse.
3. **Avec un chien** dessus. C'est la photo qui vend.
4. **Détails** : fente de ceinture, sangle d'appuie-tête, eau qui perle sur le tissu.
5. **Pliée**, pour montrer qu'elle prend peu de place.

Mettez-les dans `public/images/` (`produit.jpg`, `avant-apres.jpg`, etc.) et je les intègre au site.
