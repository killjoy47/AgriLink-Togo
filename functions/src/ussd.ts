import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

// Initialisation admin si pas déjà faite
if (admin.apps.length === 0) {
    admin.initializeApp();
}

/**
 * Webhook pour les requêtes USSD entrantes
 * Adapté pour les opérateurs au Togo (Moov/Togocom)
 */
export const ussdWebhook = functions.https.onRequest(async (req, res) => {
    const { sessionId, phoneNumber, text, serviceCode } = req.body;

    let response = "";

    // Analyse du texte envoyé (format: "1*2*3")
    const steps = text ? text.split('*') : [];
    const level = steps.length;

    try {
        if (text === "") {
            // Menu Principal
            response = `CON Bienvenue sur AgriLink Togo
1. Vendre une récolte
2. Acheter des produits
3. Consulter mon solde
4. Appeler un expert`;
        } else if (text === "1") {
            // Sous-menu Vendre
            response = `CON Quel produit vendez-vous ?
1. Maïs
2. Igname
3. Soja
4. Autre`;
        } else if (text === "1*1") {
            // Prix du Maïs
            response = `CON Quantité disponible (en sacs) :`;
        } else if (level === 3 && steps[0] === "1" && steps[1] === "1") {
            // Confirmation vente Maïs
            const quantity = steps[2];
            response = `END Votre offre de ${quantity} sacs de Maïs a été enregistrée. Un transporteur vous contactera bientôt.`;
            
            // Enregistrement dans Firestore
            await admin.firestore().collection('offers').add({
                phoneNumber,
                product: 'Maïs',
                quantity: parseFloat(quantity),
                status: 'pending',
                createdAt: admin.firestore.FieldValue.serverTimestamp()
            });
        } else {
            response = `END Option invalide. Veuillez réessayer.`;
        }
    } catch (error) {
        console.error("USSD Error:", error);
        response = `END Une erreur est survenue. Réessayez plus tard.`;
    }

    res.header('Content-Type', 'text/plain');
    res.status(200).send(response);
});
