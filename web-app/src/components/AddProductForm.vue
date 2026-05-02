<script setup lang="ts">
import { ref } from 'vue';
import { productService } from '../services/productService';

const emit = defineEmits(['close', 'added']);

const form = ref({
  name: '',
  category: 'Céréales',
  quantity: '',
  unit: 'sacs',
  price: 0,
  location: 'Kara'
});

const imageFile = ref<File | null>(null);
const isSubmitting = ref(false);
const previewUrl = ref('');

const onFileChange = (e: any) => {
  const file = e.target.files[0];
  if (file) {
    imageFile.value = file;
    previewUrl.value = URL.createObjectURL(file);
  }
};

const handleSubmit = async () => {
  if (isSubmitting.value) return;
  
  isSubmitting.value = true;
  console.log("Début de l'envoi du produit...", form.value);
  
  try {
    let imageUrl = 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=400';
    
    if (imageFile.value) {
      console.log("Upload de l'image en cours...");
      imageUrl = await productService.uploadImage(imageFile.value);
      console.log("Image uploadée avec succès:", imageUrl);
    }

    console.log("Ajout du document dans Firestore...");
    await productService.addProduct({
      ...form.value,
      quantity: `${form.value.quantity} ${form.value.unit}`,
      image: imageUrl,
      sellerId: 'demo-farmer-id'
    });

    console.log("Produit ajouté !");
    emit('added');
    emit('close');
  } catch (error: any) {
    console.error("Erreur détaillée:", error);
    alert(`Erreur : ${error.message || "Problème de connexion Firebase"}`);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content card glass">
      <div class="form-header">
        <h2>Ajouter une récolte</h2>
        <button class="btn-close" @click="$emit('close')">&times;</button>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="form-grid">
          <div class="form-group full">
            <label>Nom du produit</label>
            <input v-model="form.name" type="text" placeholder="ex: Maïs Blanc de Bassar" required />
          </div>

          <div class="form-group">
            <label>Catégorie</label>
            <select v-model="form.category">
              <option>Céréales</option>
              <option>Tubercules</option>
              <option>Légumineuses</option>
              <option>Fruits & Légumes</option>
            </select>
          </div>

          <div class="form-group">
            <label>Région</label>
            <select v-model="form.location">
              <option>Maritime</option>
              <option>Plateaux</option>
              <option>Centrale</option>
              <option>Kara</option>
              <option>Savanes</option>
            </select>
          </div>

          <div class="form-group">
            <label>Quantité</label>
            <input v-model="form.quantity" type="number" placeholder="ex: 50" required />
          </div>

          <div class="form-group">
            <label>Unité</label>
            <select v-model="form.unit">
              <option>sacs</option>
              <option>kg</option>
              <option>tonnes</option>
              <option>unités</option>
            </select>
          </div>

          <div class="form-group full">
            <label>Prix total (F CFA)</label>
            <input v-model="form.price" type="number" placeholder="ex: 75000" required />
          </div>

          <div class="form-group full">
            <label>Photo de la récolte</label>
            <div class="file-upload">
              <input type="file" @change="onFileChange" accept="image/*" id="file-input" />
              <label for="file-input" class="file-label">
                <span v-if="!previewUrl">📸 Sélectionner une photo</span>
                <img v-else :src="previewUrl" class="preview-img" />
              </label>
            </div>
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn-cancel" @click="$emit('close')">Annuler</button>
          <button type="submit" class="btn-primary" :disabled="isSubmitting">
            {{ isSubmitting ? 'Envoi en cours...' : 'Publier l\'offre' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  backdrop-filter: blur(4px);
}

.modal-content {
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 2.5rem;
}

.form-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.btn-close {
  background: none;
  font-size: 2rem;
  color: var(--text-muted);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.form-group.full {
  grid-column: span 2;
}

label {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--primary);
  margin-bottom: 0.5rem;
}

input, select {
  width: 100%;
  padding: 0.8rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  font-family: var(--font-body);
}

.file-upload {
  border: 2px dashed var(--border);
  border-radius: var(--radius-md);
  padding: 1rem;
  text-align: center;
}

#file-input {
  display: none;
}

.file-label {
  cursor: pointer;
  display: block;
}

.preview-img {
  max-width: 100%;
  max-height: 150px;
  border-radius: var(--radius-sm);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2.5rem;
}

.btn-cancel {
  background: transparent;
  color: var(--text-muted);
  font-weight: 600;
}

@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  .form-group.full {
    grid-column: span 1;
  }
}
</style>
