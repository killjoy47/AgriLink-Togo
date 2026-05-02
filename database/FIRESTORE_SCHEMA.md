# Schéma de Données Firestore - AgriLink Togo

Ce document définit la structure NoSQL pour la plateforme Firebase.

## 1. Collection `users`
Stocke les profils de tous les acteurs de la plateforme.
```typescript
{
  uid: string;
  phoneNumber: string; // Clé primaire pour USSD
  fullName: string;
  role: 'agriculteur' | 'expert' | 'vétérinaire' | 'transporteur' | 'consommateur';
  location: {
    region: string; // ex: Kara, Centrale, Plateaux
    city: string;   // ex: Bassar, Atakpamé
    coordinates?: GeoPoint;
  };
  createdAt: Timestamp;
  isVerified: boolean; // Validation par AgriLink
}
```

## 2. Collection `offers`
Les récoltes mises en vente (via Web ou USSD).
```typescript
{
  offerId: string;
  sellerId: string; // Référence vers users
  productName: string; // ex: Maïs, Igname, Soja
  category: 'céréales' | 'tubercules' | 'légumineuses';
  quantity: number; // en kg ou sacs
  unit: string;
  pricePerUnit: number; // en F CFA
  status: 'available' | 'sold' | 'expired';
  images?: string[]; // URLs Storage
  createdAt: Timestamp;
}
```

## 3. Collection `sales`
Les transactions de vente conclues.
```typescript
{
  saleId: string;
  offerId: string;
  buyerId: string;
  sellerId: string;
  totalAmount: number;
  commissionAmount: number; // Part AgriLink (5%)
  producerAmount: number;   // Part nette Agriculteur
  status: 'pending' | 'paid' | 'confirmed' | 'delivered';
  paymentMethod: 'tmoney' | 'flooz' | 'cash';
  createdAt: Timestamp;
}
```

## 4. Collection `transactions`
Journal technique des flux financiers.
```typescript
{
  transactionId: string;
  type: 'payment_in' | 'payout_out';
  method: 'tmoney' | 'flooz';
  amount: number;
  phoneNumber: string;
  status: 'initiated' | 'success' | 'failed';
  providerReference?: string; // ID reçu de Togocom/Moov
  saleId?: string;
  createdAt: Timestamp;
}
```

## 5. Collection `expert_advice`
Mise en relation avec les agronomes et vétérinaires.
```typescript
{
  adviceId: string;
  farmerId: string;
  expertId?: string; // Null si pas encore assigné
  category: 'culture' | 'élevage' | 'maladie';
  question: string;
  photoUrl?: string;
  answer?: string;
  status: 'open' | 'answered';
  createdAt: Timestamp;
}
```
