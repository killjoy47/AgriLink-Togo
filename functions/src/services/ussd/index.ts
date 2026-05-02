import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

if (admin.apps.length === 0) admin.initializeApp();

/**
 * MICRO-SERVICE: USSD GATEWAY
 * Isolé pour la gestion des opérateurs Togocom/Moov
 */
export const ussdHandler = functions
  .region('europe-west1')
  .https.onRequest(async (req, res) => {
    const { sessionId, phoneNumber, text } = req.body;
    console.log(`[USSD-SERVICE] Requête reçue pour ${phoneNumber}`);
    
    let response = "";
    const steps = text ? text.split('*') : [];
    const level = steps.length;

    try {
        if (text === "" || !text) {
            response = `CON Bienvenue sur AgriLink Togo\n1. Vendre une récolte\n2. Acheter des produits\n3. Consulter mon solde\n4. Appeler un expert`;
        } else if (text === "1") {
            response = `CON Quel produit vendez-vous ?\n1. Maïs\n2. Igname\n3. Soja\n4. Autre`;
        } else if (text === "1*1") {
            response = `CON Quantité disponible (en sacs) :`;
        } else if (level === 3 && steps[0] === "1" && steps[1] === "1") {
            const quantity = steps[2];
            response = `END Votre offre de ${quantity} sacs de Maïs a été enregistrée.`;
            
            await admin.firestore().collection('offers').add({
                sellerId: phoneNumber,
                productName: 'Maïs',
                quantity: parseFloat(quantity),
                unit: 'sacs',
                status: 'available',
                location: 'Bassar', // Par défaut pour la démo USSD
                createdAt: admin.firestore.FieldValue.serverTimestamp()
            });
        } else {
            response = `END Option non encore implémentée ou invalide.`;
        }
    } catch (error) {
        console.error("USSD Error:", error);
        response = `END Erreur technique.`;
    }

    res.header('Content-Type', 'text/plain');
    res.status(200).send(response);
});
