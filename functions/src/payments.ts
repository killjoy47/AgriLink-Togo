import * as functions from 'firebase-functions';
import axios from 'axios';

/**
 * Logique pour initier un paiement via TMoney (Togocom)
 */
export const initiateTMoneyPayment = async (phoneNumber: string, amount: number, reference: string) => {
    // Note: Ceci est une structure d'exemple, les URLs et headers dépendent de l'API Togocom
    try {
        console.log(`Initiation TMoney pour ${phoneNumber} d'un montant de ${amount}`);
        
        // Appel API fictif
        // const response = await axios.post('https://api.togocom.tg/tmoney/v1/payment', {
        //     amount,
        //     msisdn: phoneNumber,
        //     externalId: reference
        // }, { headers: { 'Authorization': 'Bearer ...' } });
        
        return { success: true, transactionId: 'TM-' + Math.random().toString(36).substr(2, 9) };
    } catch (error) {
        console.error("TMoney Error:", error);
        throw new functions.https.HttpsError('internal', 'Échec du paiement TMoney');
    }
};

/**
 * Logique pour initier un paiement via Flooz (Moov Togo)
 */
export const initiateFloozPayment = async (phoneNumber: string, amount: number, reference: string) => {
    try {
        console.log(`Initiation Flooz pour ${phoneNumber} d'un montant de ${amount}`);
        
        // Appel API fictif
        // const response = await axios.post('https://api.moov.tg/flooz/v1/push', { ... });
        
        return { success: true, transactionId: 'FL-' + Math.random().toString(36).substr(2, 9) };
    } catch (error) {
        console.error("Flooz Error:", error);
        throw new functions.https.HttpsError('internal', 'Échec du paiement Flooz');
    }
};

/**
 * Function déclenchée par une nouvelle transaction dans Firestore
 */
export const processPaymentTrigger = functions.firestore
    .document('transactions/{transactionId}')
    .onCreate(async (snap, context) => {
        const data = snap.data();
        const { phoneNumber, amount, method, type } = data;

        if (type === 'payment') {
            if (method === 'tmoney') {
                return initiateTMoneyPayment(phoneNumber, amount, context.params.transactionId);
            } else if (method === 'flooz') {
                return initiateFloozPayment(phoneNumber, amount, context.params.transactionId);
            }
        }
        return null;
    });
