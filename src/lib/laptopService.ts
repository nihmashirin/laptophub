import { collection, getDocs, doc, setDoc, deleteDoc, writeBatch } from 'firebase/firestore';
import { db, LAPTOPS_COLLECTION } from './firebase';
import { Laptop } from '../types';
import { DEFAULT_LAPTOPS } from '../data/defaultProducts';

/**
 * Fetches all laptops from Firestore.
 * If Firestore is empty, seeds it with DEFAULT_LAPTOPS and returns them.
 */
export async function getCloudLaptops(): Promise<Laptop[]> {
  try {
    const querySnapshot = await getDocs(collection(db, LAPTOPS_COLLECTION));
    const laptops: Laptop[] = [];
    
    querySnapshot.forEach((docSnap) => {
      laptops.push(docSnap.data() as Laptop);
    });

    if (laptops.length === 0) {
      // Seed default laptops to Firestore
      console.log('Firestore is empty. Seeding with default laptops...');
      await seedCloudLaptops(DEFAULT_LAPTOPS);
      return DEFAULT_LAPTOPS;
    }

    // Sort to keep a predictable order (e.g., by ID or alphabetically by name)
    return laptops.sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error('Error fetching laptops from Firestore:', error);
    // Fallback to localStorage if any, or DEFAULT_LAPTOPS
    const stored = localStorage.getItem('laptophub_laptops_inventory');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return DEFAULT_LAPTOPS;
      }
    }
    return DEFAULT_LAPTOPS;
  }
}

/**
 * Seeds a list of laptops to Firestore using a batch operation.
 */
export async function seedCloudLaptops(laptops: Laptop[]): Promise<void> {
  try {
    const batch = writeBatch(db);
    laptops.forEach((laptop) => {
      const docRef = doc(db, LAPTOPS_COLLECTION, laptop.id);
      batch.set(docRef, laptop);
    });
    await batch.commit();
    console.log('Seeded successfully to Firestore.');
  } catch (error) {
    console.error('Failed to seed laptops to Firestore:', error);
  }
}

/**
 * Saves a single laptop (add or update) to Firestore.
 */
export async function saveCloudLaptop(laptop: Laptop): Promise<void> {
  try {
    const docRef = doc(db, LAPTOPS_COLLECTION, laptop.id);
    await setDoc(docRef, laptop);
  } catch (error) {
    console.error(`Failed to save laptop ${laptop.id} to Firestore:`, error);
  }
}

/**
 * Deletes a single laptop from Firestore.
 */
export async function deleteCloudLaptop(laptopId: string): Promise<void> {
  try {
    const docRef = doc(db, LAPTOPS_COLLECTION, laptopId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error(`Failed to delete laptop ${laptopId} from Firestore:`, error);
  }
}

/**
 * Replaces the entire active catalog with a new list of laptops.
 * First deletes all existing docs in collection, then writes new list.
 */
export async function overwriteCloudLaptops(newLaptops: Laptop[]): Promise<void> {
  try {
    const querySnapshot = await getDocs(collection(db, LAPTOPS_COLLECTION));
    const deleteBatch = writeBatch(db);
    querySnapshot.forEach((docSnap) => {
      deleteBatch.delete(docSnap.ref);
    });
    await deleteBatch.commit();

    // Now seed the new list
    await seedCloudLaptops(newLaptops);
  } catch (error) {
    console.error('Failed to overwrite catalog in Firestore:', error);
  }
}
