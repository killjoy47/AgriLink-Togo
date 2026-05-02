# Simulation du Flux Complet - AgriLink Togo

Ce document simule le parcours d'une donnée à travers nos micro-services, du champ à l'assiette.

## 1. Dépôt d'offre par USSD (Agriculteur - Bassar)
**Action :** Koffi compose le `*123#` sur son téléphone basique.
- **Requête USSD Gateway** : `POST /ussdWebhook { phoneNumber: "+22890...12", text: "1*1*50" }`
- **Log [USSD-SERVICE]** : `Nouvelle offre reçue : 50 sacs de Maïs par +22890...12`
- **Firestore** : Un document est créé dans `offers` :
  ```json
  { "productName": "Maïs", "quantity": "50 sacs", "location": "Bassar", "status": "available" }
  ```

## 2. Visualisation sur la Web App (Consommateur - Lomé)
**Action :** Mawuli ouvre `agrilink-togo.web.app` sur son smartphone.
- **Frontend** : Le `ProductCatalog.vue` appelle `productService.getAvailableProducts()`.
- **UI** : Mawuli voit apparaître une carte premium : **"Maïs Blanc Bio - 50 sacs - Bassar, Kara"**.

## 3. Achat et Paiement Mobile (TMoney)
**Action :** Mawuli clique sur "Acheter" et choisit TMoney.
- **Firestore** : Un document est créé dans `transactions` :
  ```json
  { "type": "payment_in", "method": "tmoney", "amount": 75000, "status": "initiated" }
  ```
- **Log [PAYMENT-SERVICE]** : `Appel API Togocom pour transaction Mawuli (+22891...34) - Montant: 75000 F`
- **Confirmation** : Mawuli reçoit un push TMoney sur son téléphone et valide son code PIN.

## 4. Égrainage et Commission (Core Business)
**Action :** Une fois le paiement validé, le statut de la vente passe à `confirmed`.
- **Log [CORE-SERVICE]** : `Vente #abc-123 confirmée. Lancement du calcul de commission.`
- **Calcul** : 
    - Total : 75 000 F CFA
    - Commission (5%) : 3 750 F CFA (Revenu AgriLink)
    - Net Producteur : 71 250 F CFA (Envoyé à Koffi)
- **Firestore** : Mise à jour des soldes dans `users/koffi` et `users/agrilink-admin`.

## 5. Notification
- **Koffi (SMS/USSD)** : "Votre Maïs a été vendu ! 71 250 F ont été versés sur votre compte TMoney."
- **Mawuli (Web)** : "Paiement réussi ! Le transporteur récupère votre commande à Bassar."
