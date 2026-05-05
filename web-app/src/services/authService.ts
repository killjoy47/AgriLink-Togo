import { 
  getAuth, 
  RecaptchaVerifier, 
  signInWithPhoneNumber,
  type ConfirmationResult,
  onAuthStateChanged,
  signOut,
  type User
} from 'firebase/auth';
import { app } from '../firebase';

const auth = getAuth(app);
auth.languageCode = 'fr';

export const authService = {
  // Configurer le reCAPTCHA invisible
  setupRecaptcha(containerId: string) {
    if ((window as any).recaptchaVerifier) {
      (window as any).recaptchaVerifier.clear();
    }
    
    (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
      size: 'invisible',
      callback: () => {
        console.log('reCAPTCHA résolu');
      }
    });
  },

  // Envoyer le code SMS
  async sendOtp(phoneNumber: string): Promise<ConfirmationResult> {
    const appVerifier = (window as any).recaptchaVerifier;
    try {
      return await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
    } catch (error) {
      console.error("Erreur lors de l'envoi du SMS:", error);
      throw error;
    }
  },

  // Vérifier le code reçu
  async verifyOtp(confirmationResult: ConfirmationResult, code: string) {
    try {
      const result = await confirmationResult.confirm(code);
      return result.user;
    } catch (error) {
      console.error("Code de vérification invalide:", error);
      throw error;
    }
  },

  // Écouter l'état de connexion
  onAuthChange(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
  },

  // Se déconnecter
  async logout() {
    return await signOut(auth);
  },

  // Récupérer l'utilisateur actuel
  getCurrentUser() {
    return auth.currentUser;
  }
};
