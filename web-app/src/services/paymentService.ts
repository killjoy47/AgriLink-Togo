import { 
  collection, 
  addDoc, 
  Timestamp 
} from 'firebase/firestore';
import { db } from '../firebase';

export const paymentService = {
  /**
   * Initialise un achat
   * 1. Crée un document 'sales'
   * 2. Crée un document 'transactions' pour déclencher le service de paiement
   */
  async initiatePurchase(productId: string, sellerId: string, amount: number, phoneNumber: string, method: 'tmoney' | 'flooz') {
    // 1. Création de la vente
    const saleRef = await addDoc(collection(db, 'sales'), {
      offerId: productId,
      buyerId: 'current-user-id', // À remplacer par l'ID réel de l'utilisateur connecté
      sellerId: sellerId,
      totalAmount: amount,
      status: 'pending',
      paymentMethod: method,
      createdAt: Timestamp.now()
    });

    // 2. Création de la transaction pour déclencher le backend
    const transactionRef = await addDoc(collection(db, 'transactions'), {
      saleId: saleRef.id,
      type: 'payment_in',
      method: method,
      amount: amount,
      phoneNumber: phoneNumber,
      status: 'initiated',
      createdAt: Timestamp.now()
    });

    return { saleId: saleRef.id, transactionId: transactionRef.id };
  }
};
