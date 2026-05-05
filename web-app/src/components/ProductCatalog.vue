<script setup lang="ts">
import { ref, onMounted } from 'vue';
import ProductCard from './ProductCard.vue';
import { productService, type Product } from '../services/productService';

const products = ref<Product[]>([]);
const isLoading = ref(true);

onMounted(async () => {
  try {
    products.value = await productService.getAvailableProducts();
  } catch (error) {
    console.error("Erreur chargement produits:", error);
    // Fallback pour la démo si Firebase n'est pas encore configuré
    products.value = [
      { id: '1', name: 'Maïs Blanc Bio', price: 15000, quantity: '50 sacs', location: 'Bassar, Kara', category: 'Céréales', image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?q=80&w=400', sellerId: 'demo', createdAt: new Date() },
      { id: '2', name: 'Igname Pona', price: 5000, quantity: '200 tubercules', location: 'Atakpamé, Plateaux', category: 'Tubercules', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=400', sellerId: 'demo', createdAt: new Date() }
    ];
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <div class="catalog">
    <div class="catalog-header">
      <h2>Marché des récoltes</h2>
      <div class="filters">
        <select>
          <option>Toutes les régions</option>
          <option>Kara</option>
          <option>Savanes</option>
          <option>Centrale</option>
          <option>Plateaux</option>
          <option>Maritime</option>
        </select>
        <select>
          <option>Toutes les catégories</option>
          <option>Céréales</option>
          <option>Tubercules</option>
          <option>Légumineuses</option>
        </select>
      </div>
    </div>
    
    <div v-if="isLoading" class="loading-state">
      <div class="loader"></div>
      <p>Chargement des récoltes...</p>
    </div>

    <div v-else class="product-grid">
      <ProductCard 
        v-for="p in products" 
        :key="p.id" 
        v-bind="p"
      />
    </div>
  </div>
</template>

<style scoped>
.loading-state {
  text-align: center;
  padding: 4rem;
  color: var(--primary);
}

.loader {
  border: 4px solid rgba(45, 90, 39, 0.1);
  border-left-color: var(--primary);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.catalog {
  padding: 40px 0;
}

.catalog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 1rem;
}

.filters {
  display: flex;
  gap: 1rem;
}

select {
  padding: 0.6rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  font-family: var(--font-body);
  color: var(--text-muted);
}

select:focus-visible {
  border-color: var(--primary);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

@media (max-width: 600px) {
  .catalog-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
