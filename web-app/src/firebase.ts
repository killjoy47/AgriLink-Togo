import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Votre configuration Firebase réelle
const firebaseConfig = {
  apiKey: "AIzaSyARgMBSBo9V2ZRiamSBDCE8uxB3xOdBjVE",
  authDomain: "agrilink-togo.firebaseapp.com",
  projectId: "agrilink-togo",
  storageBucket: "agrilink-togo.firebasestorage.app",
  messagingSenderId: "929189420589",
  appId: "1:929189420589:web:cdf95424a653167b63a2a4",
  measurementId: "G-5EXFGYEQMY"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
