<script setup lang="ts">
import { ref, onMounted } from 'vue';
import AddProductForm from './AddProductForm.vue';
import { productService, type Product } from '../services/productService';

const showAddModal = ref(false);
const myOffers = ref<Product[]>([]);
const isLoading = ref(true);

const loadOffers = async () => {
  isLoading.value = true;
  try {
    // Pour la démo, on récupère tout, mais normalement on filtrerait par sellerId
    myOffers.value = await productService.getSellerProducts('demo-farmer-id');
  } catch (error) {
    console.error("Erreur chargement offres:", error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(loadOffers);

const stats = [
  { label: 'Ventes totales', value: '12 000 F', icon: '💰' },
  { label: 'Offres actives', value: '1', icon: '📦' },
  { label: 'Messages Expert', value: '1', icon: '💬' }
];
</script>

<template>
  <div class="dashboard">
    <div class="welcome">
      <h2>Bonjour, Koffi 👋</h2>
      <p>Voici l'état de votre exploitation aujourd'hui.</p>
    </div>

    <div class="stats-grid">
      <div v-for="s in stats" :key="s.label" class="card stat-card">
        <div class="stat-icon">{{ s.icon }}</div>
        <div class="stat-info">
          <span class="stat-label">{{ s.label }}</span>
          <span class="stat-value">{{ s.value }}</span>
        </div>
      </div>
    </div>

    <div class="dashboard-content">
      <div class="card offers-list">
        <div class="card-header">
          <h3>Mes offres en cours</h3>
          <button class="btn-add" @click="showAddModal = true">+ Nouvelle offre</button>
        </div>
        
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Produit</th>
                <th>Quantité</th>
                <th>Statut</th>
                <th>Vues</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="offer in myOffers" :key="offer.id">
                <td><strong>{{ offer.productName }}</strong></td>
                <td>{{ offer.quantity }}</td>
                <td>
                  <span class="status-pill" :class="offer.status === 'sold' ? 'sold' : 'active'">
                    {{ offer.status === 'available' ? 'En vente' : 'Vendu' }}
                  </span>
                </td>
                <td>{{ offer.views || 0 }}</td>
                <td><button class="btn-edit">Modifier</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card help-card glass">
        <h3>Besoin d'un conseil ?</h3>
        <p>Un expert agronome est disponible pour répondre à vos questions sur vos cultures.</p>
        <button class="btn-expert">Contacter un expert</button>
      </div>
    </div>

    <!-- Modals -->
    <AddProductForm 
      v-if="showAddModal" 
      @close="showAddModal = false" 
      @added="loadOffers" 
    />
  </div>
</template>

<style scoped>
.dashboard {
  padding: 40px 0;
}

.welcome {
  margin-bottom: 40px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 40px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem;
}

.stat-icon {
  font-size: 2.5rem;
}

.stat-label {
  display: block;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.stat-value {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
}

.dashboard-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.btn-add {
  background: var(--primary);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
}

.table-container {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  text-align: left;
  padding: 1rem;
  border-bottom: 2px solid var(--border);
  color: var(--text-muted);
  font-size: 0.9rem;
}

td {
  padding: 1rem;
  border-bottom: 1px solid var(--border);
}

.status-pill {
  padding: 0.2rem 0.6rem;
  border-radius: 100px;
  font-size: 0.75rem;
  font-weight: 600;
}

.status-pill.active {
  background: rgba(45, 90, 39, 0.1);
  color: var(--primary);
}

.status-pill.sold {
  background: #f1f1f1;
  color: #666;
}

.btn-edit {
  background: transparent;
  border: 1px solid var(--border);
  padding: 0.3rem 0.8rem;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
}

.help-card {
  height: fit-content;
  text-align: center;
}

.help-card h3 {
  margin-bottom: 1rem;
}

.help-card p {
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
}

.btn-expert {
  width: 100%;
  background: var(--secondary);
  color: white;
  padding: 0.8rem;
  border-radius: var(--radius-md);
  font-weight: 600;
}

@media (max-width: 900px) {
  .dashboard-content {
    grid-template-columns: 1fr;
  }
}
</style>
