<script setup lang="ts">
import { useRegisterSW } from 'virtual:pwa-register/vue'

const {
  offlineReady,
  needRefresh,
  updateServiceWorker,
} = useRegisterSW()

const close = () => {
  offlineReady.value = false
  needRefresh.value = false
}
</script>

<template>
  <div v-if="offlineReady || needRefresh" class="pwa-toast glass" role="alert">
    <div class="message">
      <span v-if="offlineReady">Application prête pour le mode hors-ligne</span>
      <span v-else>Nouvelle mise à jour disponible</span>
    </div>
    <div class="actions">
      <button v-if="needRefresh" @click="updateServiceWorker()" class="btn-refresh">Mettre à jour</button>
      <button @click="close()" class="btn-close">Fermer</button>
    </div>
  </div>
</template>

<style scoped>
.pwa-toast {
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  padding: 1.5rem;
  border-radius: var(--radius-md);
  z-index: 2000;
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border: 1px solid var(--primary);
  max-width: 300px;
}

.message {
  font-weight: 600;
  color: var(--primary);
}

.actions {
  display: flex;
  gap: 0.5rem;
}

button {
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 0.85rem;
}

.btn-refresh {
  background: var(--primary);
  color: white;
}

.btn-close {
  background: transparent;
  border: 1px solid var(--border);
}
</style>
