import * as admin from 'firebase-admin';

if (admin.apps.length === 0) {
    admin.initializeApp();
}

/**
 * Point d'entrée principal structuré en Micro-Services
 * Chaque export représente un domaine métier isolé.
 */

// 1. Service USSD (Passerelle Opérateurs)
export * from './services/ussd';

// 2. Service Paiements (TMoney / Flooz)
export * from './services/payments';

// 3. Service Core (Logique métier, Commissions)
export * from './services/core';
