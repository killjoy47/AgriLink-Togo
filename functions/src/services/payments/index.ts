import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

if (admin.apps.length === 0) admin.initializeApp();

/**
 * MICRO-SERVICE: PAYMENT GATEWAY
 * Gestion des transactions mobiles (TMoney, Flooz)
 */

export const processPaymentTrigger = functions
  .region('europe-west1')
  .firestore.document('transactions/{transactionId}')
  .onCreate(async (snap, context) => {
    const data = snap.data();
    const { phoneNumber, amount, method, type } = data;

    if (type !== 'payment_in') return null;

    console.log(`[PAYMENT-SERVICE] Traitement paiement ${method} pour ${phoneNumber} (${amount} F)`);

    try {
      // Simulation d'appel API Opérateur
      // Dans un cas réel, on appellerait l'API de Togocom ou Moov ici
      const isSuccess = true; // Simulation de succès

      if (isSuccess) {
        await snap.ref.update({
          status: 'success',
          providerReference: 'SIM-' + Math.random().toString(36).substr(2, 9),
          completedAt: admin.firestore.FieldValue.serverTimestamp()
        });
        
        // Optionnel: Déclencher une mise à jour de la vente associée
        if (data.saleId) {
            await admin.firestore().collection('sales').doc(data.saleId).update({
                status: 'paid'
            });
        }
        
        console.log(`[PAYMENT-SERVICE] Paiement réussi pour ${context.params.transactionId}`);
      } else {
        await snap.ref.update({
          status: 'failed',
          error: 'SIMULATED_FAILURE'
        });
      }
    } catch (error) {
      console.error("[PAYMENT-SERVICE] Error:", error);
    }
    
    return null;
});
