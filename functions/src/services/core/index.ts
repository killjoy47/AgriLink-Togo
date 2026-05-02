import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

if (admin.apps.length === 0) admin.initializeApp();

/**
 * MICRO-SERVICE: CORE BUSINESS
 * Commissions, égrenage, gestion des ventes
 */
export const onSaleCreated = functions
  .firestore.document('sales/{saleId}')
  .onCreate(async (snap) => {
    const saleData = snap.data();
    const { totalAmount, sellerId } = saleData;

    console.log(`[CORE-SERVICE] Traitement de la vente ${snap.id} pour le vendeur ${sellerId}`);
    
    // Calcul de la commission (5%)
    const commissionAmount = totalAmount * 0.05;
    const producerAmount = totalAmount - commissionAmount;

    // Mise à jour du document de vente avec les montants calculés
    await snap.ref.update({
      commissionAmount,
      producerAmount,
      status: 'confirmed',
      processedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    console.log(`[CORE-SERVICE] Commission: ${commissionAmount} F, Net Producteur: ${producerAmount} F`);
});
