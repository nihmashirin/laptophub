import { collection, getDocs, doc, setDoc, deleteDoc, writeBatch } from 'firebase/firestore';
import { db, CATEGORIES_COLLECTION } from './firebase';
import { Category } from '../types';
import { CATEGORY_METADATA } from '../data/defaultProducts';

/**
 * Fetches all categories from Firestore.
 * If Firestore is empty, seeds it with CATEGORY_METADATA and returns them.
 */
export async function getCloudCategories(): Promise<Category[]> {
  try {
    const querySnapshot = await getDocs(collection(db, CATEGORIES_COLLECTION));
    const categories: Category[] = [];
    
    querySnapshot.forEach((docSnap) => {
      categories.push(docSnap.data() as Category);
    });

    if (categories.length === 0) {
      // Seed default categories to Firestore
      console.log('Firestore is empty. Seeding with default categories...');
      await seedCloudCategories(CATEGORY_METADATA);
      return CATEGORY_METADATA;
    }

    return categories;
  } catch (error) {
    console.error('Error fetching categories from Firestore:', error);
    // Fallback to local storage or defaults
    const stored = localStorage.getItem('laptophub_categories_list');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return CATEGORY_METADATA;
      }
    }
    return CATEGORY_METADATA;
  }
}

/**
 * Seeds a list of categories to Firestore using a batch operation.
 */
export async function seedCloudCategories(categories: Category[]): Promise<void> {
  try {
    const batch = writeBatch(db);
    categories.forEach((category) => {
      const docRef = doc(db, CATEGORIES_COLLECTION, category.id);
      batch.set(docRef, category);
    });
    await batch.commit();
    localStorage.setItem('laptophub_categories_list', JSON.stringify(categories));
    console.log('Seeded categories successfully to Firestore.');
  } catch (error) {
    console.error('Failed to seed categories to Firestore:', error);
  }
}

/**
 * Saves a single category (add or update) to Firestore.
 */
export async function saveCloudCategory(category: Category): Promise<void> {
  try {
    const docRef = doc(db, CATEGORIES_COLLECTION, category.id);
    await setDoc(docRef, category);
    // Also update local storage fallback
    const current = await getCloudCategories();
    const updated = current.some(c => c.id === category.id) 
      ? current.map(c => c.id === category.id ? category : c)
      : [...current, category];
    localStorage.setItem('laptophub_categories_list', JSON.stringify(updated));
  } catch (error) {
    console.error(`Failed to save category ${category.id} to Firestore:`, error);
  }
}

/**
 * Deletes a single category from Firestore.
 */
export async function deleteCloudCategory(categoryId: string): Promise<void> {
  try {
    const docRef = doc(db, CATEGORIES_COLLECTION, categoryId);
    await deleteDoc(docRef);
    // Update local storage fallback
    const current = await getCloudCategories();
    const updated = current.filter(c => c.id !== categoryId);
    localStorage.setItem('laptophub_categories_list', JSON.stringify(updated));
  } catch (error) {
    console.error(`Failed to delete category ${categoryId} from Firestore:`, error);
  }
}

/**
 * Replaces the entire categories set in Firestore.
 */
export async function overwriteCloudCategories(newCategories: Category[]): Promise<void> {
  try {
    const querySnapshot = await getDocs(collection(db, CATEGORIES_COLLECTION));
    const deleteBatch = writeBatch(db);
    querySnapshot.forEach((docSnap) => {
      deleteBatch.delete(docSnap.ref);
    });
    await deleteBatch.commit();

    // Now seed the new list
    await seedCloudCategories(newCategories);
  } catch (error) {
    console.error('Failed to overwrite categories in Firestore:', error);
  }
}
