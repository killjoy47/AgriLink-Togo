<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { authService } from '../services/authService';
import type { ConfirmationResult } from 'firebase/auth';

const emit = defineEmits(['close', 'success']);

const phoneNumber = ref('');
const verificationCode = ref('');
const step = ref<'phone' | 'code'>('phone');
const isLoading = ref(false);
const error = ref('');
const confirmationResult = ref<ConfirmationResult | null>(null);

onMounted(() => {
  authService.setupRecaptcha('recaptcha-container');
});

const handleSendOtp = async () => {
  if (!phoneNumber.value) return;
  
  isLoading.value = true;
  error.value = '';
  
  try {
    // Formatage pour le Togo si l'utilisateur ne l'a pas mis
    let finalPhone = phoneNumber.value;
    if (!finalPhone.startsWith('+')) {
      finalPhone = '+228' + finalPhone.replace(/\s/g, '');
    }
    
    confirmationResult.value = await authService.sendOtp(finalPhone);
    step.value = 'code';
  } catch (err: any) {
    error.value = "Impossible d'envoyer le SMS. Vérifiez le numéro.";
    console.error(err);
  } finally {
    isLoading.value = false;
  }
};

const handleVerifyOtp = async () => {
  if (!verificationCode.value || !confirmationResult.value) return;
  
  isLoading.value = true;
  error.value = '';
  
  try {
    await authService.verifyOtp(confirmationResult.value, verificationCode.value);
    emit('success');
    emit('close');
  } catch (err: any) {
    error.value = "Code invalide. Réessayez.";
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="modal-overlay" @click.self="emit('close')">
    <div class="auth-card">
      <button class="close-btn" @click="emit('close')">&times;</button>
      
      <div class="auth-header">
        <div class="logo-circle">🌱</div>
        <h2>{{ step === 'phone' ? 'Bienvenue sur AgriLink' : 'Vérification' }}</h2>
        <p>{{ step === 'phone' ? 'Connectez-vous avec votre numéro pour continuer.' : 'Entrez le code reçu par SMS.' }}</p>
      </div>

      <div class="auth-body">
        <!-- Étape 1 : Numéro de téléphone -->
        <div v-if="step === 'phone'" class="form-group">
          <label>Numéro de téléphone</label>
          <div class="phone-input-wrapper">
            <span class="prefix">+228</span>
            <input 
              v-model="phoneNumber" 
              type="tel" 
              placeholder="90 00 00 00"
              @keyup.enter="handleSendOtp"
            />
          </div>
        </div>

        <!-- Étape 2 : Code de vérification -->
        <div v-if="step === 'code'" class="form-group">
          <label>Code reçu par SMS</label>
          <input 
            v-model="verificationCode" 
            type="text" 
            maxlength="6" 
            placeholder="123456"
            class="otp-input"
            @keyup.enter="handleVerifyOtp"
          />
        </div>

        <p v-if="error" class="error-msg">{{ error }}</p>

        <div id="recaptcha-container"></div>

        <button 
          class="btn-primary" 
          :disabled="isLoading" 
          @click="step === 'phone' ? handleSendOtp() : handleVerifyOtp()"
        >
          <span v-if="isLoading" class="loader"></span>
          <span v-else>{{ step === 'phone' ? 'Envoyer le code' : 'Confirmer' }}</span>
        </button>
      </div>

      <div class="auth-footer">
        <p v-if="step === 'code'" @click="step = 'phone'">Modifier le numéro</p>
        <p v-else>AgriLink Togo : Modernisons l'agriculture ensemble.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(45, 90, 39, 0.4);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  animation: fadeIn 0.3s ease;
}

.auth-card {
  background: white;
  width: 100%;
  max-width: 400px;
  border-radius: 24px;
  padding: 40px;
  position: relative;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1);
  animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  font-size: 24px;
  color: var(--text-light);
  cursor: pointer;
}

.auth-header {
  text-align: center;
  margin-bottom: 30px;
}

.logo-circle {
  font-size: 40px;
  background: var(--bg-soft);
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin: 0 auto 15px;
}

.auth-header h2 {
  color: var(--forest);
  margin-bottom: 8px;
}

.auth-header p {
  color: var(--text-light);
  font-size: 0.9rem;
}

.form-group {
  margin-bottom: 25px;
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--forest);
  font-size: 0.9rem;
}

.phone-input-wrapper {
  display: flex;
  align-items: center;
  border: 2px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.phone-input-wrapper:focus-within {
  border-color: var(--sage);
  box-shadow: 0 0 0 4px rgba(140, 179, 105, 0.1);
}

.prefix {
  background: var(--bg-soft);
  padding: 12px 15px;
  color: var(--forest);
  font-weight: 700;
  border-right: 1px solid var(--border);
}

input {
  flex: 1;
  padding: 12px 15px;
  border: none;
  outline: none;
  font-size: 1rem;
  width: 100%;
}

.otp-input {
  text-align: center;
  letter-spacing: 8px;
  font-size: 1.5rem;
  font-weight: 700;
  border: 2px solid var(--border);
  border-radius: 12px;
}

.btn-primary {
  width: 100%;
  padding: 15px;
  border-radius: 12px;
  background: var(--forest);
  color: white;
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
}

.btn-primary:hover:not(:disabled) {
  background: #1e3d1a;
  transform: translateY(-2px);
}

.btn-primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.error-msg {
  color: #e74c3c;
  font-size: 0.85rem;
  margin-bottom: 15px;
  text-align: center;
}

.auth-footer {
  margin-top: 25px;
  text-align: center;
  color: var(--text-light);
  font-size: 0.8rem;
}

.auth-footer p {
  cursor: pointer;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.loader {
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
