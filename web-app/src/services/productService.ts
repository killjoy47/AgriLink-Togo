import { 
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc, 
  Timestamp,
  orderBy
} from 'firebase/firestore';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase';

export interface Product {
  id?: string;
  name: string;
  price: number;
  quantity: string;
  location: string;
  category: string;
  image: string;
  sellerId: string;
  createdAt: any;
}

const COLLECTION_NAME = 'offers';

export const productService = {
  // Récupérer tous les produits disponibles
  async getAvailableProducts() {
    const q = query(
      collection(db, COLLECTION_NAME), 
      where('status', '==', 'available'),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Product[];
  },

  // Ajouter une nouvelle offre (vendeur)
  async addProduct(product: Omit<Product, 'id' | 'createdAt'>) {
    console.log("Tentative d'ajout Firestore...");
    const timeout = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("Timeout Firestore (15s)")), 15000)
    );

    try {
      const docPromise = addDoc(collection(db, COLLECTION_NAME), {
        ...product,
        status: 'available',
        createdAt: Timestamp.now()
      });

      return await Promise.race([docPromise, timeout]);
    } catch (error) {
      console.error("Erreur addProduct:", error);
      throw error;
    }
  },

  // Récupérer les offres d'un vendeur spécifique
  async getSellerProducts(sellerId: string) {
    const q = query(
      collection(db, COLLECTION_NAME), 
      where('sellerId', '==', sellerId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Product[];
  },

  // Uploader une image de produit
  async uploadImage(file: File) {
    console.log("Tentative d'upload Storage...");
    const timeout = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("Timeout Storage (20s)")), 20000)
    );

    try {
      const fileRef = storageRef(storage, `products/${Date.now()}_${file.name}`);
      const uploadPromise = (async () => {
        await uploadBytes(fileRef, file);
        return await getDownloadURL(fileRef);
      })();

      return await Promise.race([uploadPromise, timeout]);
    } catch (error) {
      console.error("Erreur uploadImage:", error);
      throw error;
    }
  }
};
