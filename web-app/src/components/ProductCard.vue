<script setup lang="ts">
import { ref } from 'vue';
import { paymentService } from '../services/paymentService';
import BaseButton from './ui/BaseButton.vue';
import BaseModal from './ui/BaseModal.vue';
import BaseInput from './ui/BaseInput.vue';
import FormMessage from './ui/FormMessage.vue';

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
const showBuyModal = ref(false);
const isProcessing = ref(false);
const phone = ref('');
const feedback = ref('');
const feedbackType = ref<'error' | 'success' | 'info'>('info');

const openBuyModal = () => {
  feedback.value = '';
  phone.value = '';
  showBuyModal.value = true;
}

const handleBuy = async () => {
  if (!phone.value.trim()) {
    feedbackType.value = 'error';
    feedback.value = 'Entrez un numero valide pour continuer.';
    return;
  }

  isProcessing.value = true;
  feedback.value = '';

  try {
    const cleanPhone = phone.value.replace(/\s/g, '');
    const method = cleanPhone.startsWith('90') || cleanPhone.startsWith('91') || cleanPhone.startsWith('92') || cleanPhone.startsWith('93') ? 'tmoney' : 'flooz';
    
    await paymentService.initiatePurchase(
      'id-produit', // Id à passer via props idéalement
      'id-vendeur', 
      props.price, 
      cleanPhone, 
      method
    );

    feedbackType.value = 'success';
    feedback.value = 'Demande envoyee. Verifiez votre telephone pour confirmer le paiement.';
  } catch (error) {
    console.error("Erreur achat:", error);
    feedbackType.value = 'error';
    feedback.value = 'Une erreur est survenue lors de l achat.';
  } finally {
    isProcessing.value = false;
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
        <BaseButton size="sm" class="btn-buy" @click="openBuyModal">Acheter</BaseButton>
      </div>
    </div>
  </div>

  <BaseModal v-if="showBuyModal" max-width="460px" @close="showBuyModal = false">
    <div class="buy-modal">
      <h3>Payer {{ displayName }}</h3>
      <p class="buy-subtitle">Entrez votre numero TMoney/Flooz pour lancer le paiement de {{ price }} F CFA.</p>
      <div class="form-group">
        <label>Numero mobile</label>
        <BaseInput v-model="phone" type="tel" placeholder="90 00 00 00" />
      </div>
      <FormMessage v-if="feedback" :variant="feedbackType">{{ feedback }}</FormMessage>
      <div class="buy-actions">
        <BaseButton variant="ghost" @click="showBuyModal = false">Annuler</BaseButton>
        <BaseButton :disabled="isProcessing" @click="handleBuy">
          {{ isProcessing ? 'Traitement...' : 'Confirmer' }}
        </BaseButton>
      </div>
    </div>
  </BaseModal>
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

.buy-modal {
  padding: 1.5rem;
}

.buy-subtitle {
  color: var(--text-muted);
  margin: 0.5rem 0 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.45rem;
  font-weight: 600;
  color: var(--primary);
}

.buy-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1rem;
}
</style>
