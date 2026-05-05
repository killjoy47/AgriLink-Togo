<script setup lang="ts">
import { paymentService } from '../services/paymentService';
import BaseButton from './ui/BaseButton.vue';

interface Props {
  id?: string;
  productName?: string;
  name?: string;
  price: number;
  quantity: string;
  location: string;
  image: string;
  category: string;
  sellerId?: string;
}

const props = defineProps<Props>();
const displayName = props.productName || props.name || 'Produit agricole';

const handleBuy = async () => {
  const phone = prompt("Entrez votre numéro TMoney/Flooz pour l'achat :");
  if (!phone) return;

  try {
    const method = phone.startsWith('90') || phone.startsWith('91') || phone.startsWith('92') || phone.startsWith('93') ? 'tmoney' : 'flooz';
    alert(`Initiation du paiement ${method.toUpperCase()} de ${props.price} F CFA...`);
    
    await paymentService.initiatePurchase(
      'id-produit', // Id à passer via props idéalement
      'id-vendeur', 
      props.price, 
      phone, 
      method
    );
    
    alert("Demande de paiement envoyée ! Vérifiez votre téléphone.");
  } catch (error) {
    console.error("Erreur achat:", error);
    alert("Une erreur est survenue lors de l'achat.");
  }
};
</script>

<template>
  <div class="product-card">
    <div class="product-image">
      <img :src="image" :alt="displayName" />
      <div class="category-badge">{{ category }}</div>
    </div>
    <div class="product-info">
      <div class="location">📍 {{ location }}</div>
      <h3>{{ displayName }}</h3>
      <div class="quantity">{{ quantity }} disponible</div>
      <div class="price-row">
        <span class="price">{{ price }} F CFA</span>
        <BaseButton size="sm" class="btn-buy" @click="handleBuy">Acheter</BaseButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-card {
  background: var(--surface);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
}

.product-image {
  position: relative;
  height: 200px;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.category-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: var(--primary);
  color: white;
  padding: 0.25rem 0.8rem;
  border-radius: 100px;
  font-size: 0.75rem;
  font-weight: 600;
}

.product-info {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  flex: 1;
}

.location {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 0.5rem;
}

h3 {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: var(--text);
}

.quantity {
  font-size: 0.9rem;
  color: var(--primary);
  font-weight: 500;
  margin-bottom: 1rem;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary);
}

.btn-buy {
  font-size: 0.9rem;
}
</style>
