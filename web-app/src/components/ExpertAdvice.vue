<script setup lang="ts">
import { ref } from 'vue';
import BaseModal from './ui/BaseModal.vue';
import BaseButton from './ui/BaseButton.vue';
import BaseInput from './ui/BaseInput.vue';

const advices = ref([
  {
    id: 1,
    subject: "Mildiou sur les tomates",
    expert: "Dr. KOFFI",
    status: "Répondu",
    date: "Aujourd'hui",
    preview: "Il s'agit probablement d'un excès d'humidité. Je vous conseille de..."
  },
  {
    id: 2,
    subject: "Engrais pour Maïs",
    expert: "Ing. AMÉVÉE",
    status: "En attente",
    date: "Hier",
    preview: "Votre demande est en cours d'analyse par nos experts."
  }
]);

const showQuestionForm = ref(false);
</script>

<template>
  <div class="expert-advice">
    <div class="header-section">
      <div class="title-stitched">
        <h1>Conseils d'Experts</h1>
        <p>Recevez des réponses personnalisées pour vos cultures en moins de 24h.</p>
      </div>
      <BaseButton variant="primary" @click="showQuestionForm = true">+ Poser une question</BaseButton>
    </div>

    <div class="content-grid">
      <!-- Zone des messages -->
      <div class="advice-list">
        <h3>Vos échanges récents</h3>
        <div v-for="advice in advices" :key="advice.id" class="stitched-card advice-item">
          <div class="item-header">
            <span class="date">{{ advice.date }}</span>
            <span class="status-badge" :class="advice.status === 'Répondu' ? 'success' : 'warning'">
              {{ advice.status }}
            </span>
          </div>
          <h4>{{ advice.subject }}</h4>
          <p class="expert-name">Expert : <strong>{{ advice.expert }}</strong></p>
          <p class="preview">{{ advice.preview }}</p>
          <button class="btn-text">Lire la suite →</button>
        </div>
      </div>

      <!-- Carte Expert en vedette -->
      <div class="expert-profile">
        <div class="stitched-card profile-card">
          <div class="avatar-stitched">
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200" alt="Expert" />
          </div>
          <h3>Dr. Koffi Agbegnou</h3>
          <p class="specialty">Spécialiste en maraîchage</p>
          <div class="stats-row">
            <div class="stat"><strong>4.9/5</strong><span>Note</span></div>
            <div class="stat"><strong>1.2k</strong><span>Conseils</span></div>
          </div>
          <p class="bio">Plus de 15 ans d'expérience dans l'accompagnement des producteurs de la région des Plateaux.</p>
        </div>
      </div>
    </div>

    <!-- Modal Question -->
    <BaseModal v-if="showQuestionForm" max-width="540px" @close="showQuestionForm = false">
      <div class="stitched-card modal-content">
        <h2>Quelle est votre question ?</h2>
        <div class="form-group">
          <label>Sujet</label>
          <BaseInput type="text" placeholder="Ex: Taches jaunes sur mes feuilles de maïs" />
        </div>
        <div class="form-group">
          <label>Description détaillée</label>
          <textarea rows="4" placeholder="Décrivez le problème le plus précisément possible..."></textarea>
        </div>
        <div class="form-group">
          <label>Photo (facultatif)</label>
          <div class="upload-area">📸 Cliquez pour ajouter une photo</div>
        </div>
        <div class="actions">
          <BaseButton variant="ghost" @click="showQuestionForm = false">Annuler</BaseButton>
          <BaseButton variant="primary">Envoyer la question</BaseButton>
        </div>
      </div>
    </BaseModal>
  </div>
</template>

<style scoped>
.expert-advice {
  padding: 40px 0;
  animation: fadeIn 0.5s ease;
}

.header-section {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 40px;
  border-bottom: 1px dashed var(--border);
  padding-bottom: 20px;
}

.title-stitched h1 {
  font-family: var(--font-heading);
  font-weight: 300;
  font-size: 2.8rem;
  color: var(--primary);
  margin-bottom: 10px;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 40px;
}

.advice-item {
  padding: 25px;
  margin-bottom: 25px;
  transition: transform 0.3s ease;
}

.advice-item:hover {
  transform: scale(1.02);
}

.item-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
}

.date {
  font-size: 0.85rem;
  color: var(--text-light);
}

.status-badge {
  font-size: 0.75rem;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 700;
}

.status-badge.success { background: #e8f5e9; color: #2e7d32; }
.status-badge.warning { background: #fff8e1; color: #f57f17; }

.advice-item h4 {
  font-family: var(--font-heading);
  font-weight: 600;
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: var(--primary);
}

.btn-text {
  background: none;
  border: none;
  color: var(--primary);
  font-weight: 600;
  padding: 0;
  cursor: pointer;
  border-bottom: 1px solid transparent;
  transition: all 0.3s ease;
}

.btn-text:hover {
  border-bottom-color: var(--primary);
}

.preview {
  font-size: 0.95rem;
  color: var(--text-light);
  line-height: 1.5;
  margin: 15px 0;
}

.profile-card {
  padding: 30px;
  text-align: center;
  border: 1px solid var(--border);
  background: white;
  box-shadow: var(--shadow-md);
}

.avatar-stitched {
  width: 120px;
  height: 120px;
  margin: 0 auto 20px;
  border: 1px solid var(--border);
  padding: 4px;
  border-radius: 50%;
}

.avatar-stitched img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.specialty {
  color: var(--secondary);
  font-weight: 600;
  margin-bottom: 20px;
}

.stats-row {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 20px;
  padding: 15px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat strong { font-size: 1.2rem; color: var(--primary); }
.stat span { font-size: 0.8rem; color: var(--text-light); }

.bio {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--text-light);
}

.modal-content {
  width: 100%;
  max-width: 500px;
  padding: 40px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: var(--primary);
}

textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: white;
  color: var(--text);
}

textarea:focus-visible {
  border-color: var(--primary);
}

.upload-area {
  border: 2px dashed var(--border);
  padding: 30px;
  text-align: center;
  border-radius: 12px;
  color: var(--text-muted);
  cursor: pointer;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 15px;
  margin-top: 30px;
}

.btn-secondary {
  padding: 12px 24px;
  background: rgba(45, 90, 39, 0.03);
  border: 1px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
  color: var(--primary);
  font-weight: 600;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 900px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
  .expert-profile {
    order: -1;
  }
}
</style>
