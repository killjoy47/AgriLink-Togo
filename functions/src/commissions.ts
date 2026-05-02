import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const COMMISSION_RATE = 0.05; // 5% de commission pour AgriLink

/**
 * Calcul de la commission et répartition du paiement
 * @param totalAmount Montant total payé par l'acheteur
 * @returns { commission: number, producerAmount: number }
 */
export const calculateSplit = (totalAmount: number) => {
    const commission = totalAmount * COMMISSION_RATE;
    const producerAmount = totalAmount - commission;
    return { commission, producerAmount };
};

/**
 * Déclenché lorsqu'une vente est confirmée
 * Gère le split de l'argent entre le producteur et la plateforme
 */
export const onSaleConfirmed = functions.firestore
    .document('sales/{saleId}')
    .onUpdate(async (change, context) => {
        const newData = change.after.data();
        const previousData = change.before.data();

        // Si le statut passe à 'confirmed'
        if (newData.status === 'confirmed' && previousData.status !== 'confirmed') {
            const { totalAmount, producerId } = newData;
            const { commission, producerAmount } = calculateSplit(totalAmount);

            // Mise à jour de la transaction avec les montants splittés
            await admin.firestore().collection('payments').add({
                saleId: context.params.saleId,
                totalAmount,
                commission,
                producerAmount,
                producerId,
                status: 'pending_transfer',
                createdAt: admin.firestore.FieldValue.serverTimestamp()
            });

            console.log(`Vente ${context.params.saleId} confirmée. Split: Plateforme ${commission} F CFA, Producteur ${producerAmount} F CFA`);
        }
    });
